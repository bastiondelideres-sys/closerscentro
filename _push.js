/* Envío de avisos (Web Push). Claves VAPID en VAPID_PUBLICA / VAPID_PRIVADA. */
const webpush = require("web-push");
const L = require("./_lib");

const PUB = process.env.VAPID_PUBLICA || "";
const PRIV = process.env.VAPID_PRIVADA || "";
const listo = () => !!(PUB && PRIV);
if (listo()) webpush.setVapidDetails(process.env.VAPID_CONTACTO || "mailto:admin@example.com", PUB, PRIV);

/** Dueño de los avisos: el mail del closer, o "lideres" para los líderes. */
const dueno = (quien) => (quien.lider ? "lideres" : quien.email);

async function enviar(destino, aviso) {
  if (!listo() || !L.hayBase()) return 0;
  const subs = L.objetoDe(await L.redis("HGETALL", "c:subs:" + destino));
  let enviados = 0;
  for (const [endpoint, json] of Object.entries(subs)) {
    try {
      await webpush.sendNotification(JSON.parse(json), JSON.stringify(aviso), { TTL: 3600 });
      enviados++;
    } catch (e) {
      // 404/410 = el dispositivo ya no existe: se borra
      if (e.statusCode === 404 || e.statusCode === 410) await L.redis("HDEL", "c:subs:" + destino, endpoint);
    }
  }
  return enviados;
}

module.exports = { PUB, listo, dueno, enviar };
