const Review = require("../models/Review");

// Add Review
const addReview = async (req, res) => {
  try {
    const { user, food, rating, comment } = req.body;

    const review = await Review.create({
      user,
      food,
      rating,
      comment,
    });

    res.status(201).json({
      success: true,
      message: "Review Added Successfully",
      review,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Reviews for a Food
const getReviewsByFood = async (req, res) => {
  try {
    const { foodId } = req.params;

    const reviews = await Review.find({ food: foodId })
      .populate("user", "name")
      .populate("food", "name");

    res.json({
      success: true,
      reviews,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addReview,
  getReviewsByFood,
};