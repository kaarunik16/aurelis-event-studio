"use client";

import { useState } from "react";
import { MessageCircle, X, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage = "Hello Aurelis Event Studio! I would like to inquire about your event planning services.";

  const quickPrompts = [
    { label: "💍 Wedding Planning", text: "Hello, I would like to inquire about luxury wedding planning in Pune." },
    { label: "🏢 Corporate Event", text: "Hello, I would like to discuss organizing a corporate offsite / conference." },
    { label: "✨ Bespoke Celebration", text: "Hello, I am planning a private milestone celebration and need guidance." },
  ];

  const handleStartChat = (messageText: string) => {
    const encoded = encodeURIComponent(messageText);
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className="whatsapp-widget-container" id="whatsapp-widget">
      {isOpen && (
        <div className="whatsapp-popup" role="dialog" aria-labelledby="whatsapp-popup-title">
          <div className="whatsapp-popup-header">
            <div className="whatsapp-popup-title-wrap">
              <span className="whatsapp-status-dot" aria-hidden="true" />
              <div>
                <h4 id="whatsapp-popup-title">Aurelis Concierge</h4>
                <p>Typically replies within a few hours</p>
              </div>
            </div>
            <button
              type="button"
              className="whatsapp-popup-close"
              aria-label="Close WhatsApp chat popup"
              onClick={() => setIsOpen(false)}
            >
              <X size={16} />
            </button>
          </div>

          <div className="whatsapp-popup-body">
            <div className="whatsapp-message-bubble">
              <p>
                Hello! Welcome to Aurelis Event Studio. Looking to plan a celebration, corporate experience, or brand moment in Pune?
              </p>
              <span className="whatsapp-bubble-time">Just now</span>
            </div>

            <div className="whatsapp-quick-prompts">
              <span className="whatsapp-prompts-label">Quick Inquiries:</span>
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  className="whatsapp-prompt-chip"
                  onClick={() => handleStartChat(prompt.text)}
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="whatsapp-popup-footer">
            <button
              type="button"
              className="whatsapp-popup-send-btn"
              onClick={() => handleStartChat(defaultMessage)}
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={14} />
            </button>
            <span className="whatsapp-popup-note">
              <Sparkles size={11} /> Connect directly with our event directors
            </span>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`whatsapp-trigger-btn ${isOpen ? "whatsapp-trigger-active" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp concierge chat"}
        aria-expanded={isOpen}
      >
        <span className="whatsapp-trigger-pulse" />
        {isOpen ? <X size={20} /> : <MessageCircle size={22} />}
        <span className="whatsapp-trigger-badge">Chat with us</span>
      </button>
    </div>
  );
}
