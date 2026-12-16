import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Wordmark } from "@/components/Wordmark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <Wordmark light />
          <p className="footer-note">
            Considered details. Thoughtful planning. Experiences that stay with you long after the evening ends.
          </p>
          <p className="footer-founder">
            Founded by {siteConfig.founder} · {siteConfig.location}
          </p>
        </div>

        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link href="#expertise">Offerings</Link>
          <Link href="#tiers">Service Tiers</Link>
          <Link href="#concepts">Concepts</Link>
          <Link href="#approach">Our Approach</Link>
          <Link href="#about">About Aurelis</Link>
        </div>

        <div className="footer-links">
          <span className="eyebrow">Direct Contact</span>
          <a href={`mailto:${siteConfig.email}`} aria-label={`Email ${siteConfig.email}`}>
            <Mail size={15} aria-hidden="true" />
            <span>{siteConfig.email}</span>
          </a>
          <a href={siteConfig.phoneHref} aria-label={`Call ${siteConfig.phoneDisplay}`}>
            <Phone size={15} aria-hidden="true" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${siteConfig.phoneDisplay}`}
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>WhatsApp Concierge</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aurelis on Instagram"
          >
            <Instagram size={15} aria-hidden="true" />
            <span>Instagram</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <span className="footer-location">{siteConfig.location}</span>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>
          © {currentYear} {siteConfig.name}. All rights reserved.
        </span>
        <span>
          {siteConfig.founder} · {siteConfig.phoneDisplay}
        </span>
      </div>
    </footer>
  );
}
