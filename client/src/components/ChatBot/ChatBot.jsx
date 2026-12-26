import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import API from "../../services/api";
import "./ChatBot.css";

const greeting = {
  role: "assistant",
  content: "Hi! I’m FoodieAI. Ask me for dish recommendations, meal ideas, or help choosing what to order.",
};

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([greeting]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const conversationEnd = useRef(null);

  useEffect(() => {
    conversationEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const message = draft.trim();
    if (!message || isSending) return;

    const conversation = [...messages, { role: "user", content: message }];
    setMessages(conversation);
    setDraft("");
    setIsSending(true);

    try {
      const { data } = await API.post("/chat", {
        messages: conversation
          .filter((item) => item !== greeting)
          .slice(-10)
          .map(({ role, content }) => ({ role, content })),
      });
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "I couldn’t reach the assistant. Please try again shortly.";
      setMessages((current) => [...current, { role: "assistant", content: errorMessage, isError: true }]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="chatbot">
      {isOpen && (
        <section className="chatbot-panel" aria-label="FoodieAI assistant">
          <header className="chatbot-header">
            <div>
              <strong>FoodieAI Assistant</strong>
              <span>Powered by AI</span>
            </div>
            <button className="chatbot-close" type="button" aria-label="Close chat" onClick={() => setIsOpen(false)}>
              <FiX />
            </button>
          </header>
          <div className="chatbot-messages" aria-live="polite">
            {messages.map((item, index) => (
              <p className={`chatbot-message chatbot-message--${item.role}${item.isError ? " chatbot-message--error" : ""}`} key={`${item.role}-${index}`}>
                {item.content}
              </p>
            ))}
            {isSending && <p className="chatbot-message chatbot-message--assistant">Thinking…</p>}
            <div ref={conversationEnd} />
          </div>
          <form className="chatbot-form" onSubmit={sendMessage}>
            <input
              aria-label="Message the assistant"
              maxLength={1000}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about food…"
              value={draft}
            />
            <button aria-label="Send message" disabled={isSending || !draft.trim()} type="submit">
              <FiSend />
            </button>
          </form>
        </section>
      )}
      <button
        className="chatbot-toggle"
        type="button"
        aria-label={isOpen ? "Close FoodieAI chat" : "Open FoodieAI chat"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <FiX /> : <FiMessageCircle />}
      </button>
    </div>
  );
}

export default ChatBot;
