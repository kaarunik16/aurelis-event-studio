import Link from "next/link";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { Wordmark } from "@/components/Wordmark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <Wordmark light />
          <p className="footer-note">Considered details. Thoughtful planning. Experiences that stay with you.</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Explore</span>
          <Link href="#expertise">Expertise</Link>
          <Link href="#concepts">Concepts</Link>
          <Link href="#about">About Aurelis</Link>
        </div>
        <div className="footer-links">
          <span className="eyebrow">Get in touch</span>
          <a href={`mailto:${siteConfig.email}`} aria-label={`Email ${siteConfig.email}`}>
            <Mail size={15} /> {siteConfig.email}
          </a>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Direct WhatsApp message"
          >
            <ArrowUpRight size={15} /> +{siteConfig.whatsappNumber}
          </a>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Aurelis on Instagram"
          >
            <Instagram size={15} /> Instagram <ArrowUpRight size={13} />
          </a>
          <span className="footer-location">{siteConfig.location}</span>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Aurelis Event Studio. All rights reserved.</span>
        <span>Bespoke Celebrations · Pune, India</span>
      </div>
    </footer>
  );
}
