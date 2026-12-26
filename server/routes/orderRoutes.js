const express = require("express");

const router = express.Router();

const {
  placeOrder,
  getOrders,
} = require("../controllers/orderController");
const { requireAuth } = require("../middleware/authMiddleware");

router.post("/place", requireAuth, placeOrder);
router.get("/all", requireAuth, getOrders);
router.get("/mine", requireAuth, getOrders);

module.exports = router;