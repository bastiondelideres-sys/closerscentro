/* /api/lead: "¿De quién es este lead?" (lo usan el Centro de Closers y el Centro de Asesores).
   POST { telefono } → { cargadas, resultados: [{ asesor, grupo }] } */
const L = require("./_lib");
const B = require("./_bases");

module.exports = async (req, res) => {
  L.cors(res);
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "metodo" });
  if (!L.hayBase()) return res.json({ cargadas: 0, resultados: [] });
  try {
    return res.json(await B.buscar(L.cuerpo(req).telefono));
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "interno" });
  }
};
