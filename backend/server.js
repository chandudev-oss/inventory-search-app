const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");

const { initializeDatabase, pool } = require("./db/connection");
const supplierRoutes = require("./routes/supplierRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const searchRoutes = require("./routes/searchRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/supplier", supplierRoutes);
app.use("/inventory", inventoryRoutes);
app.use("/search", searchRoutes);

const frontendPath = path.join(__dirname, "..", "frontend");
app.use(express.static(frontendPath));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/", (_req, res) => {
  return res.sendFile(path.join(frontendPath, "index.html"));
});

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

const seedDatabaseIfEmpty = async () => {
  const countResult = await pool.query("SELECT COUNT(*)::int AS count FROM suppliers");
  if (countResult.rows[0].count > 0) {
    return;
  }

  await pool.query(
    "INSERT INTO suppliers (name, city) VALUES ($1, $2), ($3, $4), ($5, $6)",
    ["ABC Traders", "Hyderabad", "Metro Supplies", "Bengaluru", "Prime Goods", "Chennai"]
  );

  await pool.query(`
    INSERT INTO inventory (supplier_id, product_name, category, quantity, price) VALUES
    (1, 'Office Chair', 'Furniture', 10, 120),
    (1, 'Study Table', 'Furniture', 5, 180),
    (2, 'Wireless Mouse', 'Electronics', 30, 25),
    (2, 'Keyboard', 'Electronics', 20, 35),
    (3, 'Notebook Pack', 'Stationery', 50, 6)
  `);
};

const start = async () => {
  try {
    await initializeDatabase();
    await seedDatabaseIfEmpty();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to initialize database", error.message);
    process.exit(1);
  }
};

start();
