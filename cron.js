/* /api/cron: tareas automáticas. Llamar cada 5 minutos (cron-job.org, gratis):
   https://TU-SITIO.vercel.app/api/cron?secreto=CRON_SECRETO
   1) Avisa al closer cada agenda nueva (y a los líderes con avisos activos).
   2) Recordatorio a los 15, 30 y 60 min (en horario laboral) si sigue sin contactar.
   3) Recarga las bases de leads cada 15 min (o al toque con &bases=1). */
const L = require("./_lib");
const P = require("./_push");
const B = require("./_bases");

const DIA = 86400000;
const RECORDATORIOS = [15, 30, 60];

function cuando(iso) {
  const f = new Date(iso);
  const op = { timeZone: "America/Argentina/Buenos_Aires" };
  return f.toLocaleDateString("es-AR", Object.assign({ weekday: "long", day: "numeric", month: "numeric" }, op)) + " " +
    f.toLocaleTimeString("es-AR", Object.assign({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }, op));
}

async function avisos() {
  if (!P.listo() || !L.TOKEN()) return { avisos: "sin_configurar" };
  const ahora = Date.now();
  const eventos = await L.eventos(new Date(ahora - 2 * 3600000).toISOString(), new Date(ahora + 60 * DIA).toISOString(), "active");
  const [avisadas, ocultas, noAplica, contactos, pasadas, primera] = await L.pipeline([
    ["SMEMBERS", "c:avisado"], ["SMEMBERS", "c:oculto"], ["SMEMBERS", "c:noaplica"], ["HGETALL", "c:contacto"], ["HGETALL", "c:pasada"], ["GET", "c:iniciado"]
  ]);
  const yaAvisadas = new Set(avisadas || []), fuera = new Set([...(ocultas || []), ...(noAplica || [])]);
  const cont = L.objetoDe(contactos), pas = L.objetoDe(pasadas);
  let nuevas = 0, recordatorios = 0;
  for (const ev of eventos) {
    const id = L.uuidDe(ev.uri);
    if (fuera.has(id)) continue;
    const inv = await L.invitado(ev);
    const a = L.armarAgenda(ev, inv);
    const agendo = new Date(a.agendadoEn).getTime();
    if (ahora - agendo > 3 * DIA) { yaAvisadas.add(id); continue; }
    const pasada = L.jsonDe(pas[id]);
    const responsable = pasada ? pasada.para : a.anfitrionEmail;
    const url = "/#/mis-agendas";
    if (!yaAvisadas.has(id)) {
      // En la primera corrida solo se anotan las que ya existían (no se manda una lluvia de avisos)
      if (primera) {
        const aviso = { titulo: "📅 Nueva agenda: " + (a.nombre || "lead"), cuerpo: cuando(a.inicio) + (a.setter ? " · setter " + a.setter : "") + ". Escribile ya por WhatsApp.", tag: "agenda-" + id, url };
        await P.enviar(responsable, aviso);
        await P.enviar("lideres", Object.assign({}, aviso, { cuerpo: aviso.cuerpo.replace("Escribile ya por WhatsApp.", "Closer: " + a.anfitrion) }));
        nuevas++;
      }
      await L.redis("SADD", "c:avisado", id);
      yaAvisadas.add(id);
      continue;
    }
    if (cont[id]) continue;
    const demoraMin = L.demoraLaboral(agendo, ahora) / 60000;
    // Solo el recordatorio más alto alcanzado (si el cron se atrasó, no llegan tres juntos)
    const m = RECORDATORIOS.filter((x) => demoraMin >= x).pop();
    if (!m) continue;
    const yaEnviado = Number(await L.redis("GET", "c:rec:" + id)) || 0;
    if (m <= yaEnviado) continue;
    await L.redis("SET", "c:rec:" + id, String(m), "EX", 7 * 86400);
    await P.enviar(responsable, { titulo: "⏰ Sin contactar hace " + m + " min", cuerpo: (a.nombre || "Un lead") + " agendó para el " + cuando(a.inicio) + ". Escribile por WhatsApp.", tag: "agenda-" + id, url });
    recordatorios++;
  }
  if (!primera) await L.redis("SET", "c:iniciado", new Date().toISOString());
  return { revisadas: eventos.length, nuevas, recordatorios };
}

async function bases(forzar) {
  if (!process.env.BASES_CSV) return { bases: "sin_configurar" };
  const ultima = Number(await L.redis("GET", "l:ultima-sync")) || 0;
  if (!forzar && Date.now() - ultima < 15 * 60000) return { bases: "al_dia" };
  await L.redis("SET", "l:ultima-sync", String(Date.now()));
  return await B.sincronizar();
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const secreto = process.env.CRON_SECRETO || "";
  const dado = (req.query && req.query.secreto) || String(req.headers.authorization || "").replace(/^Bearer /, "");
  if (!secreto || dado !== secreto) return res.status(401).json({ error: "secreto" });
  if (!L.hayBase()) return res.status(503).json({ error: "sin_base" });
  const out = {};
  try { out.avisos = await avisos(); } catch (e) { out.avisos = { error: String(e.message || e) }; }
  try { out.bases = await bases(req.query && req.query.bases === "1"); } catch (e) { out.bases = { error: String(e.message || e) }; }
  return res.json(out);
};
