const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(process.cwd(), "data", "parametric_info.json");

module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({
      status: "error",
      message: "Method Not Allowed. Use POST."
    });
  }

  try {
    // Vercel parses application/json automatically. An empty object is valid.
    const body = req.body;
    if (body !== undefined && body !== null &&
        (typeof body !== "object" || Array.isArray(body))) {
      return res.status(400).json({
        status: "error",
        message: "El body debe ser un objeto JSON; se acepta {}."
      });
    }

    const raw = fs.readFileSync(DATA_PATH, "utf8");
    const data = JSON.parse(raw);

    return res.status(200).json({
      status: "success",
      total: data.length,
      data
    });
  } catch (error) {
    console.error("Error al consultar el catálogo CIIU:", error);
    return res.status(500).json({
      status: "error",
      message: "No fue posible consultar el catálogo CIIU.",
      detail: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
};
