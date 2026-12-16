import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

export interface InquiryLinkProps {
  className?: string;
  id?: string;
  label?: string;
}

function isConfiguredWhatsApp(number: string): boolean {
  return /^\d{10,15}$/.test(number);
}

export function WhatsAppLink({
  className = "button button-primary",
  id = "hero-whatsapp-btn",
  label = "Discuss on WhatsApp",
}: InquiryLinkProps) {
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
      aria-label={`Contact ${siteConfig.name} via WhatsApp (${siteConfig.phoneDisplay})`}
    >
      <MessageCircle size={16} strokeWidth={1.7} aria-hidden="true" />
      <span>{label}</span>
      <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
    </a>
  );
}

export function EmailLink({
  className = "button button-secondary",
  id = "hero-email-btn",
  label = "Email the studio",
}: InquiryLinkProps) {
  const subject = encodeURIComponent("Event inquiry — Aurelis Event Studio");
  const body = encodeURIComponent(
    "Hello Aurelis Event Studio,\n\nI would like to discuss an upcoming event.\n\nEvent type:\nService tier:\nPreferred date:\nLocation:\nEstimated guest count:\n\nThank you.",
  );

  return (
    <a
      id={id}
      className={className}
      href={`mailto:${siteConfig.email}?subject=${subject}&body=${body}`}
      aria-label={`Email ${siteConfig.name} at ${siteConfig.email}`}
    >
      <Mail size={16} strokeWidth={1.7} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function PhoneLink({
  className = "contact-direct-link",
  id = "contact-phone-link",
}: Pick<InquiryLinkProps, "className" | "id">) {
  return (
    <a
      id={id}
      className={className}
      href={siteConfig.phoneHref}
      aria-label={`Call ${siteConfig.name} at ${siteConfig.phoneDisplay}`}
    >
      <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
      <span>{siteConfig.phoneDisplay}</span>
    </a>
  );
}
