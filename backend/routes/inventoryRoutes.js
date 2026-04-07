const express = require("express");
const {
  createInventory,
  getInventory,
  getInventoryGroupedBySupplier
} = require("../controllers/inventoryController");

const router = express.Router();

router.post("/", createInventory);
router.get("/", getInventory);
router.get("/grouped", getInventoryGroupedBySupplier);

module.exports = router;
