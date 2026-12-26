const express = require("express");

const {
  addFood,
  getFoods,
} = require("../controllers/foodController");

const router = express.Router();

// Add food
router.post("/add", addFood);

// Get all foods
router.get("/all", getFoods);

module.exports = router;