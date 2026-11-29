/* /api/agendas: "Mis agendas" del Centro de Closers.
   POST { clave, desde?, hasta?, rango?, porCreacion? }          → agendas del closer (o de todos si es líder)
   POST { clave, accion: "contacto" | "reasignar" | "ocultar" | "noaplica" | "aplica", id, ev?, para? } */
const L = require("./_lib");

const DIA = 86400000;
function inicioDeHoy() {
  const off = -3 * 3600000; // Argentina
  const ahora = Date.now() + off;
  return new Date(Math.floor(ahora / DIA) * DIA - off);
}
async function enParalelo(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]); }
  }));
  return out;
}

async function estado() {
  const [contactos, noAplica, ocultas, pasadas] = await L.pipeline([
    ["HGETALL", "c:contacto"], ["SMEMBERS", "c:noaplica"], ["SMEMBERS", "c:oculto"], ["HGETALL", "c:pasada"]
  ]);
  return {
    contactos: L.objetoDe(contactos), noAplica: new Set(noAplica || []), ocultas: new Set(ocultas || []), pasadas: L.objetoDe(pasadas)
  };
}

async function listar(quien, b) {
  const ahora = Date.now();
  let desde, hasta;
  if (b.porCreacion) {
    desde = new Date(b.desde || ahora - 7 * DIA); hasta = new Date(new Date(b.hasta || ahora).getTime() + 90 * DIA);
  } else if (b.rango === "pasadas") {
    desde = new Date(ahora - 30 * DIA); hasta = new Date(ahora);
  } else if (b.desde && b.hasta) {
    desde = new Date(b.desde); hasta = new Date(b.hasta);
  } else {
    desde = inicioDeHoy(); hasta = new Date(ahora + 60 * DIA);
  }
  const [activos, cancelados] = await Promise.all([
    L.eventos(desde.toISOString(), hasta.toISOString(), "active"),
    b.porCreacion ? L.eventos(desde.toISOString(), hasta.toISOString(), "canceled") : Promise.resolve([])
  ]);
  const st = L.hayBase() ? await estado() : { contactos: {}, noAplica: new Set(), ocultas: new Set(), pasadas: {} };
  const { closers } = L.equipo();
  const nombreDe = (email, alt) => (closers.find((c) => c.email === email) || {}).nombre || alt || email;

  const armar = async (ev) => {
    const a = L.armarAgenda(ev, await L.invitado(ev));
    const pasada = L.jsonDe(st.pasadas[a.id]);
    a.responsable = pasada ? pasada.para : a.anfitrionEmail;
    if (pasada) { a.pasada = { de: pasada.de, por: pasada.por, original: pasada.original }; a.anfitrion = nombreDe(pasada.para); }
    else a.anfitrion = nombreDe(a.anfitrionEmail, a.anfitrion);
    const c = L.jsonDe(st.contactos[a.id]);
    if (c) a.contacto = c;
    if (st.noAplica.has(a.id)) a.noAplica = true;
    delete a.anfitrionEmail;
    return a;
  };
  const visible = (a) => !st.ocultas.has(a.id) && (quien.lider || a.responsable === quien.email);
  const enRango = (a) => !b.porCreacion || (new Date(a.agendadoEn) >= new Date(b.desde) && new Date(a.agendadoEn) <= new Date(b.hasta));

  let agendas = (await enParalelo(activos, 8, armar)).filter(visible).filter(enRango);
  let canceladas = (await enParalelo(cancelados, 8, armar)).filter(visible).filter(enRango);
  if (b.rango === "pasadas") agendas = agendas.reverse();
  return {
    closer: quien.nombre,
    todos: quien.lider,
    yo: quien.email,
    closers: closers.map((c) => ({ id: c.email, nombre: c.nombre })),
    agendas, canceladas,
    actualizado: new Date().toISOString(),
    registroCentral: L.hayBase()
  };
}

async function accion(quien, b, res) {
  const id = String(b.id || "");
  if (!id) return res.status(400).json({ error: "falta_id" });
  if (!L.hayBase()) return res.status(503).json({ error: "sin_base" });
  if (b.accion === "contacto") {
    const nuevo = JSON.stringify({ en: new Date().toISOString(), closer: quien.nombre });
    await L.redis("HSETNX", "c:contacto", id, nuevo);
    return res.json({ ok: true, contacto: L.jsonDe(await L.redis("HGET", "c:contacto", id)) });
  }
  if (b.accion === "reasignar") {
    const { closers } = L.equipo();
    const destino = closers.find((c) => c.email === L.norm(b.para));
    if (!destino) return res.status(400).json({ error: "destino" });
    const ev = await L.cal(b.ev || "/scheduled_events/" + id);
    const a = L.armarAgenda(ev.resource, null);
    const previa = L.jsonDe(await L.redis("HGET", "c:pasada", id));
    const responsable = previa ? previa.para : a.anfitrionEmail;
    if (!quien.lider && responsable !== quien.email) return res.status(403).json({ error: "no_es_tuya" });
    const nombreDe = (email) => (closers.find((c) => c.email === email) || {}).nombre || email;
    await L.redis("HSET", "c:pasada", id, JSON.stringify({
      para: destino.email, de: nombreDe(responsable), por: quien.nombre, original: (previa && previa.original) || a.anfitrion
    }));
    await L.redis("SREM", "c:avisado", id); // que le llegue el aviso al nuevo
    return res.json({ ok: true });
  }
  if (!quien.lider) return res.status(403).json({ error: "solo_lider" });
  if (b.accion === "ocultar") await L.redis("SADD", "c:oculto", id);
  else if (b.accion === "noaplica") await L.redis("SADD", "c:noaplica", id);
  else if (b.accion === "aplica") await L.redis("SREM", "c:noaplica", id);
  else return res.status(400).json({ error: "accion" });
  return res.json({ ok: true });
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "metodo" });
  const b = L.cuerpo(req);
  const quien = L.quienEs(b.clave);
  if (!quien) return res.status(401).json({ error: "clave" });
  if (!L.TOKEN()) return res.status(500).json({ error: "sin_configurar" });
  try {
    if (b.accion) return await accion(quien, b, res);
    return res.json(await listar(quien, b));
  } catch (e) {
    if (e instanceof L.ErrorCalendly) return res.status(502).json({ error: e.tipo });
    console.error(e);
    return res.status(500).json({ error: "interno" });
  }
};
