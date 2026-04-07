const { pool } = require("../db/connection");

const createInventory = async (req, res) => {
  try {
    const { supplier_id: supplierId, product_name: productName, category, quantity, price } = req.body;

    if (!supplierId || !productName || quantity === undefined || price === undefined) {
      return res.status(400).json({
        error: "supplier_id, product_name, quantity and price are required"
      });
    }

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
      return res.status(400).json({ error: "quantity must be an integer >= 0" });
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({ error: "price must be a number > 0" });
    }

    const supplierCheck = await pool.query("SELECT id FROM suppliers WHERE id = $1", [supplierId]);
    if (!supplierCheck.rows.length) {
      return res.status(400).json({ error: "supplier does not exist" });
    }

    const normalizedCategory = category && String(category).trim() ? String(category).trim() : "General";
    const result = await pool.query(
      `
        INSERT INTO inventory (supplier_id, product_name, category, quantity, price)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, supplier_id, product_name, category, quantity, price
      `,
      [Number(supplierId), productName.trim(), normalizedCategory, Number(quantity), Number(price)]
    );

    return res.status(201).json(result.rows[0]);
  } catch (_error) {
    return res.status(500).json({ error: "Failed to create inventory item" });
  }
};

const getInventory = async (_req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        i.id,
        i.supplier_id,
        s.name AS supplier_name,
        s.city AS supplier_city,
        i.product_name,
        i.category,
        i.quantity,
        i.price
      FROM inventory i
      JOIN suppliers s ON s.id = i.supplier_id
      ORDER BY i.id DESC
    `);
    return res.json(result.rows);
  } catch (_error) {
      return res.status(500).json({ error: "Failed to fetch inventory" });
  }
};

const getInventoryGroupedBySupplier = async (_req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        s.id,
        s.name,
        SUM(i.quantity * i.price) AS total_inventory_value
      FROM suppliers s
      JOIN inventory i ON s.id = i.supplier_id
      GROUP BY s.id, s.name
      ORDER BY total_inventory_value DESC
    `);
    return res.json(result.rows);
  } catch (_error) {
      return res.status(500).json({ error: "Failed to run grouped query" });
  }
};

module.exports = {
  createInventory,
  getInventory,
  getInventoryGroupedBySupplier
};
