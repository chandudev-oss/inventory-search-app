const { pool } = require("../db/connection");

const createSupplier = async (req, res) => {
  try {
    const { name, city } = req.body;

    if (!name || !city) {
      return res.status(400).json({ error: "name and city are required" });
    }

    const result = await pool.query(
      "INSERT INTO suppliers (name, city) VALUES ($1, $2) RETURNING id, name, city",
      [name.trim(), city.trim()]
    );

    return res.status(201).json(result.rows[0]);
  } catch (_error) {
    return res.status(500).json({ error: "Failed to create supplier" });
  }
};

module.exports = {
  createSupplier
};
