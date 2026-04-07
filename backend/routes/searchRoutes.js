const express = require("express");
const { searchInventory } = require("../controllers/searchController");

const router = express.Router();

router.get("/", searchInventory);

module.exports = router;
