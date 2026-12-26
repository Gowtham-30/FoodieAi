const express = require("express");
const { chatWithAI } = require("../controllers/chatController");

const router = express.Router();

const requestCounts = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 15;

router.post("/", (req, res, next) => {
	const now = Date.now();
	const key = req.ip;
	const current = requestCounts.get(key);

	if (!current || now - current.startedAt >= WINDOW_MS) {
		requestCounts.set(key, { startedAt: now, count: 1 });
		return next();
	}

	if (current.count >= MAX_REQUESTS) {
		return res.status(429).json({
			success: false,
			message: "Too many chat requests. Please wait a minute and try again.",
		});
	}

	current.count += 1;
	return next();
}, chatWithAI);

module.exports = router;