"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site";

interface QuickPrompt {
  readonly label: string;
  readonly text: string;
}

const quickPrompts: readonly QuickPrompt[] = [
  {
    label: "Engagements & Ceremonies",
    text: "Hello Aurelis Event Studio, I would like to inquire about planning an engagement or ceremony.",
  },
  {
    label: "Birthdays & Fine Gatherings",
    text: "Hello Aurelis Event Studio, I am planning a birthday or private fine gathering and would like guidance.",
  },
  {
    label: "Corporate Events & Grand Openings",
    text: "Hello Aurelis Event Studio, we would like to discuss a corporate event or grand opening.",
  },
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage =
    "Hello Aurelis Event Studio! I would like to inquire about your event design and planning services.";

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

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
                <p>{siteConfig.phoneDisplay} · Direct Studio Desk</p>
              </div>
            </div>
            <button
              type="button"
              className="whatsapp-popup-close"
              aria-label="Close WhatsApp chat popup"
              onClick={() => setIsOpen(false)}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="whatsapp-popup-body">
            <div className="whatsapp-message-bubble">
              <p>
                Welcome to {siteConfig.name}. Share what you are planning in Pune and we will guide you on next steps.
              </p>
              <span className="whatsapp-bubble-time">Direct concierge</span>
            </div>

            <div className="whatsapp-quick-prompts">
              <span className="whatsapp-prompts-label">Select an occasion</span>
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt.label}
                  type="button"
                  className="whatsapp-prompt-chip"
                  onClick={() => handleStartChat(prompt.text)}
                >
                  <span>{prompt.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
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
              <MessageCircle size={16} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
            <span className="whatsapp-popup-note">
              <Sparkles size={11} aria-hidden="true" /> Connect directly with {siteConfig.founder}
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
        <span className="whatsapp-trigger-pulse" aria-hidden="true" />
        {isOpen ? <X size={18} aria-hidden="true" /> : <MessageCircle size={18} aria-hidden="true" />}
        <span className="whatsapp-trigger-badge">WhatsApp Concierge</span>
      </button>
    </div>
  );
}
