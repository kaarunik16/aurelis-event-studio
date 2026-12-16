"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { services, serviceTiers, siteConfig } from "@/lib/site";

export interface InquiryFormProps {
  initialService?: string;
  initialTier?: string;
}

export function InquiryForm({
  initialService = services[0].title,
  initialTier = serviceTiers[1].name,
}: InquiryFormProps) {
  const [eventType, setEventType] = useState(initialService);
  const [serviceTier, setServiceTier] = useState(initialTier);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [location, setLocation] = useState("Pune");
  const [vision, setVision] = useState("");
  const [sent, setSent] = useState(false);

  const formatMessage = (): string => {
    return (
      `Hello ${siteConfig.name},\n\n` +
      `I would like to inquire about planning an event:\n` +
      `• Event Offering: ${eventType}\n` +
      `• Preferred Service Tier: ${serviceTier}\n` +
      `• Name: ${name.trim() || "Guest"}\n` +
      `• Contact: ${contact.trim() || "Not provided"}\n` +
      `• Desired Date: ${date.trim() || "To be discussed"}\n` +
      `• Estimated Guests: ${guestCount.trim() || "Flexible"}\n` +
      `• Preferred Location: ${location.trim() || "Pune"}\n` +
      (vision.trim() ? `• Notes & Vision: ${vision.trim()}\n\n` : `\n`) +
      `Please let me know your availability for an initial consultation.\nThank you!`
    );
  };

  const triggerConfirmation = () => {
    setSent(true);
    window.setTimeout(() => setSent(false), 5000);
  };

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const encoded = encodeURIComponent(formatMessage());
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    triggerConfirmation();
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(`Event Inquiry: ${eventType} — ${name.trim() || "Aurelis Client"}`);
    const body = encodeURIComponent(formatMessage());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    triggerConfirmation();
  };

  return (
    <div className="inquiry-form-wrapper" id="inquiry-form-container">
      <form className="inquiry-form" onSubmit={handleWhatsAppSubmit}>
        <div className="inquiry-form-header">
          <span className="eyebrow">CONSULTATION BRIEF</span>
          <h3>Tell us about your event</h3>
          <p>Share a few details and {siteConfig.founder} &amp; team will prepare a tailored consultation.</p>
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="inquiry-event-type">Event offering</label>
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
            <label htmlFor="inquiry-service-tier">Service tier</label>
            <select
              id="inquiry-service-tier"
              value={serviceTier}
              onChange={(e) => setServiceTier(e.target.value)}
              className="form-input form-select"
            >
              {serviceTiers.map((tier) => (
                <option key={tier.code} value={tier.name}>
                  {tier.code}: {tier.name}
                </option>
              ))}
              <option value="Custom Scope">Custom Scope — Guide Me</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="inquiry-name">Your name</label>
            <input
              id="inquiry-name"
              type="text"
              required
              autoComplete="name"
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
              type="tel"
              required
              autoComplete="tel"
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
              placeholder="e.g. November 2026"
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
              placeholder="e.g. 120 – 200 guests"
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-field full-width">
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
              placeholder="Share your thoughts on setting, mood, lighting, or key priorities..."
              value={vision}
              onChange={(e) => setVision(e.target.value)}
              className="form-input form-textarea"
            />
          </div>
        </div>

        {sent && (
          <div className="form-success-banner" role="status">
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>Opening your inquiry draft — we look forward to connecting with you.</span>
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="button button-gold" id="inquiry-submit-whatsapp">
            <MessageSquare size={16} aria-hidden="true" />
            <span>Send via WhatsApp</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleEmailSubmit}
            className="button button-secondary"
            id="inquiry-submit-email"
          >
            <Mail size={16} aria-hidden="true" />
            <span>Send via Email</span>
            <Send size={14} aria-hidden="true" />
          </button>
        </div>

        <p className="form-privacy-note">
          Direct inquiry to {siteConfig.name} ({siteConfig.phoneDisplay} · {siteConfig.email}).
        </p>
      </form>
    </div>
  );
}
