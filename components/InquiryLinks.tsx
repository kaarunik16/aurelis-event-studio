import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site";

function isConfiguredWhatsApp(number: string) {
  return /^\d{10,15}$/.test(number);
}

export function WhatsAppLink({
  className = "button button-primary",
  id = "hero-whatsapp-btn",
}: {
  className?: string;
  id?: string;
}) {
  const configured = isConfiguredWhatsApp(siteConfig.whatsappNumber);
  const message = encodeURIComponent(
    "Hello Aurelis Event Studio, I would like to discuss an upcoming event. Please guide me on the next steps.",
  );
  const href = configured
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`
    : `mailto:${siteConfig.email}?subject=${encodeURIComponent("Event inquiry — Aurelis Event Studio")}&body=${message}`;

  return (
    <a
      id={id}
      className={className}
      href={href}
      target={configured ? "_blank" : undefined}
      rel={configured ? "noopener noreferrer" : undefined}
      aria-label="Contact Aurelis Event Studio via WhatsApp"
    >
      <MessageCircle size={16} strokeWidth={1.7} />
      <span>Discuss your event</span>
      <ArrowUpRight size={15} strokeWidth={1.7} />
    </a>
  );
}

export function EmailLink({
  className = "button button-secondary",
  id = "hero-email-btn",
}: {
  className?: string;
  id?: string;
}) {
  const subject = encodeURIComponent("Event inquiry — Aurelis Event Studio");
  const body = encodeURIComponent(
    "Hello Aurelis Event Studio,\n\nI would like to discuss an upcoming event.\n\nEvent type:\nPreferred date:\nLocation:\nEstimated guest count:\nApproximate budget:\n\nThank you.",
  );
  return (
    <a
      id={id}
      className={className}
      href={`mailto:${siteConfig.email}?subject=${subject}&body=${body}`}
      aria-label="Email Aurelis Event Studio"
    >
      <Mail size={16} strokeWidth={1.7} />
      <span>Email the studio</span>
    </a>
  );
}
