/* Bases de leads de los asesores, leídas desde Google Sheets publicadas como CSV.
   BASES_CSV = uno o más links (separados por coma o salto de línea).
   Columnas (el orden no importa): Teléfono · Asesor · Grupo (opcional). */
const L = require("./_lib");

/** Teléfono → clave de búsqueda: solo números, sin 54/9 de Argentina, últimos 10 dígitos. */
function claveTel(t) {
  let n = String(t || "").replace(/\D/g, "");
  if (n.startsWith("00")) n = n.slice(2);
  if (/^549\d{10}$/.test(n)) n = n.slice(3);
  else if (/^54\d{10}$/.test(n)) n = n.slice(2);
  if (n.length < 8) return "";
  return n.slice(-10);
}

function parsearCSV(texto) {
  const filas = []; let fila = [], campo = "", comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ",") { fila.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      fila.push(campo); filas.push(fila); fila = []; campo = "";
    } else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  return filas;
}
const sinTilde = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

async function sincronizar() {
  const links = String(process.env.BASES_CSV || "").split(/[\s,]+/).filter((x) => /^https?:/.test(x));
  if (!links.length || !L.hayBase()) return { cargadas: 0, motivo: "sin_configurar" };
  const mapa = {};
  let filasLeidas = 0;
  for (const url of links) {
    const r = await fetch(url, { redirect: "follow" });
    if (!r.ok) throw new Error("No se pudo leer la base: " + url);
    const filas = parsearCSV(await r.text());
    const cab = (filas.shift() || []).map(sinTilde);
    const col = (re) => cab.findIndex((h) => re.test(h));
    const iTel = col(/tel|cel|whats|movil|numero|phone/), iAse = col(/asesor|setter|vendedor|due/), iGru = col(/grupo|equipo|team/);
    if (iTel < 0 || iAse < 0) throw new Error("La base no tiene columnas Teléfono y Asesor: " + url);
    for (const f of filas) {
      const k = claveTel(f[iTel]);
      const asesor = String(f[iAse] || "").trim();
      if (!k || !asesor) continue;
      const x = { asesor, grupo: iGru >= 0 ? String(f[iGru] || "").trim() : "" };
      const lista = (mapa[k] ||= []);
      if (!lista.some((y) => y.asesor === x.asesor)) lista.push(x);
      filasLeidas++;
    }
  }
  // Se carga en una clave nueva y recién al final se cambia el puntero (nunca queda a medias)
  const nueva = "l:tel:" + Date.now();
  const pares = Object.entries(mapa);
  for (let i = 0; i < pares.length; i += 500) {
    const cmd = ["HSET", nueva];
    pares.slice(i, i + 500).forEach(([k, v]) => cmd.push(k, JSON.stringify(v)));
    await L.redis(...cmd);
  }
  const vieja = await L.redis("GET", "l:actual");
  await L.redis("SET", "l:actual", nueva);
  await L.redis("SET", "l:meta", JSON.stringify({ cargadas: pares.length, filas: filasLeidas, actualizado: new Date().toISOString() }));
  if (vieja && vieja !== nueva) await L.redis("DEL", vieja);
  return { cargadas: pares.length, filas: filasLeidas };
}

async function buscar(telefono) {
  const meta = L.jsonDe(await L.redis("GET", "l:meta"));
  const actual = await L.redis("GET", "l:actual");
  if (!meta || !actual || !meta.cargadas) return { cargadas: 0, resultados: [] };
  const k = claveTel(telefono);
  const v = k ? L.jsonDe(await L.redis("HGET", actual, k)) : null;
  return { cargadas: meta.cargadas, actualizado: meta.actualizado, resultados: v || [] };
}

module.exports = { claveTel, sincronizar, buscar };
