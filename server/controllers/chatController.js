const OpenAI = require("openai");

const apiKey = process.env.AI_API_KEY || process.env.GROQ_API_KEY;
const baseURL =
  process.env.AI_API_BASE_URL || process.env.GROQ_API_BASE_URL || "https://api.groq.com/openai/v1";
const client = apiKey ? new OpenAI({ apiKey, baseURL }) : null;

const systemPrompt =
  "You are FoodieAI, a friendly food-ordering assistant. Recommend dishes and meals, answer food-related questions, and keep responses concise. Never claim that an order was placed or that you can access account or order information.";

const chatWithAI = async (req, res) => {
  const { messages } = req.body;
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 10 ||
    messages.some(
      (message) =>
        !message ||
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" ||
        !message.content.trim() ||
        message.content.length > 1000
    ) ||
    messages[messages.length - 1].role !== "user"
  ) {
    return res.status(400).json({
      success: false,
      message: "Send up to 10 valid user/assistant messages; each message must be under 1,000 characters.",
    });
  }

  if (!client) {
    return res.status(503).json({
      success: false,
      message: "The AI assistant is not configured. Add AI_API_KEY to the server environment.",
    });
  }

  try {
    const completion = await client.chat.completions.create(
      {
        model: process.env.AI_MODEL || process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map(({ role, content }) => ({ role, content: content.trim() })),
        ],
        temperature: 0.7,
        max_tokens: 300,
      },
      { timeout: 30000 }
    );

    return res.status(200).json({
      success: true,
      reply: completion.choices[0]?.message?.content || "Sorry, I could not create a reply. Please try again.",
    });
  } catch (error) {
    console.error("FoodieAI chat request failed:", error.message);
    return res.status(502).json({
      success: false,
      message: "The AI assistant is temporarily unavailable. Please try again shortly.",
    });
  }
};

module.exports = {
  chatWithAI
};