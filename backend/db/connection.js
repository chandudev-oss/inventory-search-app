const { Pool } = require("pg");

const connectionString =
  process.env.DATABASE_URL ||
  "postgres://postgres:postgres@localhost:5432/inventory_db";

const pool = new Pool({
  connectionString,
  ssl: process.env.DATABASE_URL
    ? { rejectUnauthorized: false }
    : false
});

const initializeDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS suppliers (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        city VARCHAR(255) NOT NULL
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS inventory (
        id SERIAL PRIMARY KEY,
        supplier_id INTEGER REFERENCES suppliers(id) ON DELETE CASCADE,
        product_name VARCHAR(255) NOT NULL,
        category VARCHAR(100),
        quantity INTEGER CHECK (quantity >= 0),
        price NUMERIC CHECK (price > 0)
      );
    `);

    await pool.query(
      "CREATE INDEX IF NOT EXISTS idx_supplier_id ON inventory(supplier_id);"
    );
    await pool.query(
      "CREATE INDEX IF NOT EXISTS idx_product_name ON inventory(product_name);"
    );
    await pool.query(
      "CREATE INDEX IF NOT EXISTS idx_category ON inventory(category);"
    );

    console.log("Database initialized");
  } catch (err) {
    console.error("DB Init Error:", err.message);
    throw err;
  }
};

module.exports = {
  pool,
  initializeDatabase
};
