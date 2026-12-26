const express = require("express");

const {
  addReview,
  getReviewsByFood,
} = require("../controllers/reviewController");

const router = express.Router();

// Add review
router.post("/add", addReview);

// Get reviews for a food
router.get("/food/:foodId", getReviewsByFood);

module.exports = router;