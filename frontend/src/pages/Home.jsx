
import { useState } from "react";
import { Send, Bot, User, HeartPulse } from "lucide-react";
import "./Home.css";

function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! 💜 I'm CareBridge, your healthcare assistant. How can I help you today?"
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.response }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "I couldn't connect to the chatbot server. Please check whether Flask is running."
        }
      ]);

      console.error("Chatbot error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <header className="home-header">
        <div>
          <h1>Welcome to CareBridge 💜</h1>
          <p>Your healthcare assistant</p>
        </div>
        <div className="health-icon">
          <HeartPulse size={25} />
        </div>
      </header>

      <section className="chat-section">
        <div className="chat-heading">
          <div className="bot-icon">
            <Bot size={23} />
          </div>
          <div>
            <h2>CareBridge Assistant</h2>
            <span>ML-powered healthcare chatbot</span>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message-row ${msg.sender}`}
            >
              <div className="message-avatar">
                {msg.sender === "bot" ? (
                  <Bot size={17} />
                ) : (
                  <User size={17} />
                )}
              </div>

              <div className="message-bubble">
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="typing-indicator">
              CareBridge is thinking...
            </div>
          )}
        </div>

        <form className="chat-input-area" onSubmit={sendMessage}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask me a health question..."
            disabled={loading}
          />

          <button type="submit" disabled={!message.trim() || loading}>
            <Send size={19} />
          </button>
        </form>
      </section>
    </div>
  );
}

export default Home;
