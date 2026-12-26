const Food = require("../models/Food");

// Add Food
const addFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);

    res.status(201).json({
      success: true,
      message: "Food Added Successfully",
      food,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Foods
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find();

    res.json({
      success: true,
      foods,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addFood,
  getFoods,
};