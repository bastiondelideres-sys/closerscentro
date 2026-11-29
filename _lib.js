/* Utilidades compartidas por las funciones del Centro de Closers.
   Todo se configura con variables de entorno en Vercel (Settings → Environment Variables). */

// ---------- Base de datos (Upstash Redis por REST, plan gratis) ----------
const RURL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const RTOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const hayBase = () => !!(RURL && RTOK);

async function redis(...cmd) {
  if (!hayBase()) return null;
  const r = await fetch(RURL, { method: "POST", headers: { Authorization: "Bearer " + RTOK }, body: JSON.stringify(cmd) });
  const d = await r.json().catch(() => ({}));
  if (d.error) throw new Error("redis: " + d.error);
  return d.result;
}
async function pipeline(cmds) {
  if (!hayBase() || !cmds.length) return [];
  const r = await fetch(RURL.replace(/\/$/, "") + "/pipeline", { method: "POST", headers: { Authorization: "Bearer " + RTOK }, body: JSON.stringify(cmds) });
  const d = await r.json().catch(() => []);
  return Array.isArray(d) ? d.map((x) => x.result) : [];
}
const jsonDe = (s) => { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } };
/** HGETALL de Upstash devuelve [k1, v1, k2, v2…] → objeto */
const objetoDe = (arr) => { const o = {}; for (let i = 0; Array.isArray(arr) && i < arr.length; i += 2) o[arr[i]] = arr[i + 1]; return o; };

// ---------- Equipo (códigos de acceso) ----------
/* CLOSERS = [{"nombre":"Thomas Sotelo","email":"mail-de-calendly@...","clave":"CODIGO"}]
   LIDERES = [{"nombre":"Tiago","clave":"CODIGO"}]  → ven a todo el equipo */
const lista = (v) => { try { const x = JSON.parse(v || "[]"); return Array.isArray(x) ? x : []; } catch (e) { return []; } };
const norm = (s) => String(s || "").trim().toLowerCase();
function equipo() {
  const closers = lista(process.env.CLOSERS).filter((c) => c && c.email).map((c) => ({ nombre: c.nombre || c.email, email: norm(c.email), clave: String(c.clave || "").trim() }));
  const lideres = lista(process.env.LIDERES).map((l) => ({ nombre: l.nombre || "Líder", clave: String(l.clave || "").trim() }));
  return { closers, lideres };
}
/** Devuelve { nombre, email|null, lider } o null si el código no existe. */
function quienEs(clave) {
  const c = String(clave || "").trim().toUpperCase();
  if (!c) return null;
  const { closers, lideres } = equipo();
  const l = lideres.find((x) => x.clave.toUpperCase() === c);
  if (l) return { nombre: l.nombre, email: null, lider: true };
  const k = closers.find((x) => x.clave.toUpperCase() === c);
  if (k) return { nombre: k.nombre, email: k.email, lider: false };
  return null;
}

// ---------- Calendly ----------
const CAL = "https://api.calendly.com";
const TOKEN = () => process.env.CALENDLY_TOKEN || "";
class ErrorCalendly extends Error { constructor(tipo) { super(tipo); this.tipo = tipo; } }
async function cal(path) {
  const url = path.startsWith("http") ? path : CAL + path;
  const r = await fetch(url, { headers: { Authorization: "Bearer " + TOKEN(), "Content-Type": "application/json" } });
  if (r.status === 401 || r.status === 403) throw new ErrorCalendly("token");
  if (!r.ok) throw new ErrorCalendly("calendly");
  return r.json();
}
async function organizacion() {
  const cache = await redis("GET", "cal:org").catch(() => null);
  if (cache) return cache;
  const me = await cal("/users/me");
  const org = me.resource.current_organization;
  await redis("SET", "cal:org", org, "EX", 86400).catch(() => {});
  return org;
}
/** Eventos programados (activos o cancelados) cuyo inicio cae entre desde y hasta. */
async function eventos(desde, hasta, status) {
  const org = await organizacion();
  const out = [];
  let url = "/scheduled_events?count=100&sort=start_time:asc&organization=" + encodeURIComponent(org) +
    "&min_start_time=" + encodeURIComponent(desde) + "&max_start_time=" + encodeURIComponent(hasta) + (status ? "&status=" + status : "");
  for (let i = 0; url && i < 20; i++) {
    const d = await cal(url);
    out.push(...(d.collection || []));
    url = d.pagination && d.pagination.next_page;
  }
  return out;
}
const uuidDe = (uri) => String(uri || "").split("/").pop();
/** Invitado principal del evento (con caché de 6 h en la base). */
async function invitado(ev) {
  const id = uuidDe(ev.uri);
  const guardado = jsonDe(await redis("GET", "cal:inv:" + id).catch(() => null));
  if (guardado) return guardado;
  const d = await cal(ev.uri + "/invitees?count=10");
  const i = (d.collection || [])[0] || null;
  if (i) await redis("SET", "cal:inv:" + id, JSON.stringify(i), "EX", 21600).catch(() => {});
  return i;
}
function telefonoDe(inv) {
  if (!inv) return "";
  if (inv.text_reminder_number) return inv.text_reminder_number;
  const qa = (inv.questions_and_answers || []).find((q) => /tel|whats|cel|m[oó]vil|n[uú]mero/i.test(q.question));
  return qa ? qa.answer : "";
}
/** Arma la agenda con la forma que espera el centro (app.js). */
function armarAgenda(ev, inv) {
  const host = (ev.event_memberships || [])[0] || {};
  const loc = ev.location || {};
  const cancel = ev.cancellation || (inv && inv.cancellation) || null;
  return {
    id: uuidDe(ev.uri),
    ev: ev.uri,
    nombre: (inv && inv.name) || "",
    email: (inv && inv.email) || "",
    telefono: telefonoDe(inv),
    inicio: ev.start_time,
    fin: ev.end_time,
    agendadoEn: (inv && inv.created_at) || ev.created_at,
    anfitrion: host.user_name || "",
    anfitrionEmail: norm(host.user_email),
    setter: (inv && inv.tracking && inv.tracking.utm_source) || "",
    reunion: loc.join_url || (/^https?:/.test(loc.location || "") ? loc.location : ""),
    reprogramado: !!(inv && inv.old_invitee),
    respuestas: ((inv && inv.questions_and_answers) || []).map((q) => ({ pregunta: q.question, respuesta: q.answer })),
    por: cancel ? (cancel.canceler_type === "host" ? "closer" : "lead") : undefined
  };
}

// ---------- Horario laboral (igual que en app.js) ----------
const HORARIO = Object.assign({ dias: [1, 2, 3, 4, 5, 6], desde: 9, hasta: 21, utc: -3 }, jsonDe(process.env.HORARIO) || {});
function demoraLaboral(inicioMs, finMs) {
  if (!(finMs > inicioMs)) return 0;
  const H = 3600000, D = 24 * H, off = (Number(HORARIO.utc) || 0) * H;
  const desde = Number(HORARIO.desde) * H, hasta = Number(HORARIO.hasta) * H, dias = HORARIO.dias;
  const a = inicioMs + off, b = finMs + off;
  let total = 0;
  for (let dia = Math.floor(a / D) * D; dia < b; dia += D) {
    if (!dias.includes(new Date(dia).getUTCDay())) continue;
    const ini = Math.max(a, dia + desde), fin = Math.min(b, dia + hasta);
    if (fin > ini) total += fin - ini;
  }
  return total;
}

// ---------- Respuestas HTTP ----------
function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}
const cuerpo = (req) => (typeof req.body === "string" ? jsonDe(req.body) || {} : req.body || {});

module.exports = { redis, pipeline, hayBase, jsonDe, objetoDe, equipo, quienEs, norm, cal, eventos, invitado, armarAgenda, uuidDe, ErrorCalendly, TOKEN, demoraLaboral, cors, cuerpo };
