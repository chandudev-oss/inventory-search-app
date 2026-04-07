const { pool } = require("../db/connection");

const searchInventory = async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;

    const min = minPrice !== undefined && minPrice !== "" ? Number(minPrice) : null;
    const max = maxPrice !== undefined && maxPrice !== "" ? Number(maxPrice) : null;

    if ((min !== null && !Number.isFinite(min)) || (max !== null && !Number.isFinite(max))) {
      return res.status(400).json({ error: "minPrice and maxPrice must be valid numbers" });
    }

    if (min !== null && max !== null && min > max) {
      return res.status(400).json({ error: "Invalid price range: minPrice cannot exceed maxPrice" });
    }

    const normalizedQuery = q && String(q).trim() ? String(q).trim() : null;
    const normalizedCategory = category && String(category).trim() ? String(category).trim() : null;
    const sql = `
      SELECT
        i.id,
        i.product_name,
        i.category,
        i.quantity,
        i.price,
        i.supplier_id,
        s.name AS supplier_name,
        s.city AS supplier_city
      FROM inventory i
      JOIN suppliers s ON s.id = i.supplier_id
      WHERE
        ($1::text IS NULL OR LOWER(i.product_name) LIKE LOWER('%' || $1 || '%'))
        AND ($2::text IS NULL OR LOWER(i.category) = LOWER($2))
        AND ($3::numeric IS NULL OR i.price >= $3)
        AND ($4::numeric IS NULL OR i.price <= $4)
      ORDER BY i.id DESC
    `;

    const result = await pool.query(sql, [normalizedQuery, normalizedCategory, min, max]);
    return res.json(result.rows);
  } catch (_error) {
    return res.status(500).json({ error: "Search failed" });
  }
};


module.exports = {
  searchInventory
};
