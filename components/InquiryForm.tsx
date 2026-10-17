"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { siteConfig, services } from "@/lib/site";

export function InquiryForm({ initialService = "" }: { initialService?: string }) {
  const [eventType, setEventType] = useState(initialService || "Weddings & Engagements");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [location, setLocation] = useState("Pune");
  const [vision, setVision] = useState("");
  const [sent, setSent] = useState(false);

  const formatMessage = () => {
    return (
      `Hello Aurelis Event Studio,\n\n` +
      `I would like to inquire about planning an event:\n` +
      `• Event Type: ${eventType}\n` +
      `• Name: ${name || "Guest"}\n` +
      `• Contact: ${contact || "Not provided"}\n` +
      `• Desired Date: ${date || "To be discussed"}\n` +
      `• Estimated Guests: ${guestCount || "Flexible"}\n` +
      `• Preferred Location: ${location || "Pune"}\n` +
      (vision ? `• Notes & Vision: ${vision}\n\n` : `\n`) +
      `Please let me know your availability for an initial consultation.\nThank you!`
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(formatMessage());
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Event Inquiry: ${eventType} — ${name || "Aurelis Client"}`);
    const body = encodeURIComponent(formatMessage());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="inquiry-form-wrapper" id="inquiry-form-container">
      <form className="inquiry-form" onSubmit={handleWhatsAppSubmit}>
        <div className="inquiry-form-header">
          <span className="eyebrow">CONSULTATION INQUIRY</span>
          <h3>Tell us about your event</h3>
          <p>Share a few details and we will orchestrate a personalized concept discussion.</p>
        </div>

        <div className="form-grid">
          <div className="form-field full-width">
            <label htmlFor="inquiry-event-type">Type of celebration or experience</label>
            <select
              id="inquiry-event-type"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="form-input form-select"
            >
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title} ({service.category})
                </option>
              ))}
              <option value="Bespoke Private Experience">Other Bespoke Experience</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="inquiry-name">Your name</label>
            <input
              id="inquiry-name"
              type="text"
              required
              placeholder="e.g. Radhika Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label htmlFor="inquiry-contact">Phone or WhatsApp</label>
            <input
              id="inquiry-contact"
              type="text"
              required
              placeholder="e.g. +91 98230 00000"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label htmlFor="inquiry-date">Preferred date or season</label>
            <input
              id="inquiry-date"
              type="text"
              placeholder="e.g. November 2026 / Q4"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label htmlFor="inquiry-guests">Estimated guest count</label>
            <input
              id="inquiry-guests"
              type="text"
              placeholder="e.g. 150 - 250 guests"
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-field">
            <label htmlFor="inquiry-location">Venue or preferred area</label>
            <input
              id="inquiry-location"
              type="text"
              placeholder="e.g. Koregaon Park, Baner, or Destination"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-field full-width">
            <label htmlFor="inquiry-vision">Notes or aesthetic vision (optional)</label>
            <textarea
              id="inquiry-vision"
              rows={3}
              placeholder="Share your thoughts on venue, mood, color palette, or key priorities..."
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className="form-input form-textarea"
            />
          </div>
        </div>

        {sent && (
          <div className="form-success-banner" role="status">
            <CheckCircle2 size={16} /> Opening your inquiry details... We look forward to connecting!
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="button button-gold" id="inquiry-submit-whatsapp">
            <MessageSquare size={16} /> Send via WhatsApp <ArrowUpRight size={14} />
          </button>
          <button
            type="button"
            onClick={handleEmailSubmit}
            className="button button-secondary"
            id="inquiry-submit-email"
          >
            <Mail size={16} /> Send via Email <Send size={14} />
          </button>
        </div>

        <p className="form-privacy-note">
          Direct inquiry to Aurelis Event Studio Pune. No spam, ever.
        </p>
      </form>
    </div>
  );
}
