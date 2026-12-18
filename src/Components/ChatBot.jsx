
import React, { useEffect, useRef, useState } from "react";
import "./ChatBot.css";

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! 👋 Welcome to my portfolio. I'm your AI assistant. Ask me anything about my skills, projects, education, or experience!"
    }
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, isLoading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Send message to backend
  const sendMessage = async (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || isLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage
      }
    ]);

    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      if (!data.reply) {
        throw new Error("The AI returned an empty response.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply
        }
      ]);

    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry! I'm having trouble connecting right now. Please try again."
        }
      ]);

    } finally {
      setIsLoading(false);
    }
  };

  // Clear conversation
  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Chat cleared! 👋 What would you like to know about my portfolio?"
      }
    ]);
  };

  return (
    <div className="chatbot-container">

      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open chatbot"
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">

            <div className="chatbot-header-info">
              <div className="chatbot-avatar">
                AI
              </div>

              <div>
                <h3>Portfolio Assistant</h3>

                <span className="chatbot-status">
                  <span className="status-dot"></span>
                  Online
                </span>
              </div>
            </div>

            <div className="chatbot-actions">
              <button
                onClick={clearChat}
                title="Clear chat"
                aria-label="Clear chat"
              >
                ↻
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                ×
              </button>
            </div>

          </div>

          {/* Messages */}
          <div className="chatbot-messages">

            <div className="chatbot-welcome">
              Ask me anything!
            </div>

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chatbot-message ${
                  msg.role === "user"
                    ? "user-message"
                    : "assistant-message"
                }`}
              >

                {msg.role === "assistant" && (
                  <div className="message-avatar">
                    AI
                  </div>
                )}

                <div className="message-content">
                  {msg.content}
                </div>

              </div>
            ))}

            {/* Typing Animation */}
            {isLoading && (
              <div className="chatbot-message assistant-message">

                <div className="message-avatar">
                  AI
                </div>

                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

          {/* Message Input */}
          <form
            className="chatbot-input-area"
            onSubmit={sendMessage}
          >

            <textarea
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me something..."
              rows="1"
              maxLength="2000"
              disabled={isLoading}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  sendMessage(e);
                }
              }}
            />

            <button
              type="submit"
              disabled={!message.trim() || isLoading}
              aria-label="Send message"
            >
              ➤
            </button>

          </form>

          <div className="chatbot-footer">
            Powered by AI · Portfolio Assistant
          </div>

        </div>
      )}

    </div>
  );
}

export default ChatBot;
