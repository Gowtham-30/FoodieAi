const Order = require("../models/Order");
const Food = require("../models/Food");

// Place Order
exports.placeOrder = async (req, res) => {
  try {
    const { phone, address, items, paymentMethod } = req.body;

    if (!phone?.trim() || !address?.trim() || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Phone, address, and at least one item are required." });
    }

    const verifiedItems = [];
    for (const item of items) {
      const quantity = Number(item.quantity);
      if (!item.foodId || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        return res.status(400).json({ success: false, message: "The cart contains an invalid item." });
      }

      const food = await Food.findById(item.foodId);
      if (!food) {
        return res.status(400).json({ success: false, message: "One of the selected dishes is no longer available." });
      }

      verifiedItems.push({
        foodId: food._id,
        name: food.name,
        image: food.image,
        price: food.price,
        quantity,
      });
    }

    const totalAmount = verifiedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await Order.create({
      userId: req.user.id,
      user: req.body.user?.trim() || "Customer",
      phone: phone.trim(),
      address: address.trim(),
      items: verifiedItems,
      totalAmount,
      paymentMethod: paymentMethod || "Cash on Delivery",
    });

    return res.status(201).json({
      success: true,
      message: "Order Placed Successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};