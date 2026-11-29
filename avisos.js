/* /api/avisos: avisos en compu y celular para los closers.
   GET                                             → { publica } (clave pública para suscribirse)
   POST { clave, accion: "suscribir", suscripcion } · { clave, accion: "desuscribir" | "probar", endpoint } */
const L = require("./_lib");
const P = require("./_push");

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") return res.json({ publica: P.listo() ? P.PUB : "" });
  if (req.method !== "POST") return res.status(405).json({ error: "metodo" });
  const b = L.cuerpo(req);
  const quien = L.quienEs(b.clave);
  if (!quien) return res.status(401).json({ error: "clave" });
  if (!P.listo() || !L.hayBase()) return res.status(503).json({ error: "sin_configurar" });
  const clave = "c:subs:" + P.dueno(quien);
  try {
    if (b.accion === "suscribir") {
      const s = b.suscripcion;
      if (!s || !s.endpoint) return res.status(400).json({ error: "suscripcion" });
      await L.redis("HSET", clave, s.endpoint, JSON.stringify(s));
      return res.json({ ok: true });
    }
    if (b.accion === "desuscribir") {
      await L.redis("HDEL", clave, String(b.endpoint || ""));
      return res.json({ ok: true });
    }
    if (b.accion === "probar") {
      const n = await P.enviar(P.dueno(quien), { titulo: "Avisos activados ✅", cuerpo: "Así te vamos a avisar de cada agenda nueva, " + quien.nombre + ".", tag: "prueba" });
      return n ? res.json({ ok: true }) : res.status(500).json({ error: "no_enviado" });
    }
    return res.status(400).json({ error: "accion" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "interno" });
  }
};
