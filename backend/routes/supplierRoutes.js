const express = require("express");
const { createSupplier } = require("../controllers/supplierController");

const router = express.Router();

router.post("/", createSupplier);

module.exports = router;
