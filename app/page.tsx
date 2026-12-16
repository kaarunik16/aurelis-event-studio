import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Mail, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ConceptGrid } from "@/components/ConceptGrid";
import { EmailLink, PhoneLink, WhatsAppLink } from "@/components/InquiryLinks";
import { InquiryForm } from "@/components/InquiryForm";
import { BackToTop } from "@/components/BackToTop";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { LoadingScreen } from "@/components/LoadingScreen";
import { principles, siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <main id="main-content">
      <LoadingScreen />
      <Header />

      {/* ═══ HERO ═══ */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image-container">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=85"
            alt="Grand candlelit banquet hall with crystal chandeliers and warm ambient event lighting"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="hero-next-image"
          />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content shell">
          <p className="hero-kicker">
            <span aria-hidden="true" /> EVENT DESIGN · PLANNING · PRODUCTION
          </p>
          <h1 id="hero-title">
            Extraordinary events.
            <br />
            <em>Impeccably</em> orchestrated.
          </h1>
          <p className="hero-copy">
            From intimate celebrations to milestone corporate evenings and grand openings, {siteConfig.name} pairs architectural taste with disciplined production.
          </p>
          <div className="hero-actions">
            <WhatsAppLink id="hero-whatsapp-btn" />
            <a className="text-link text-link-light" href="#expertise" id="hero-explore-offerings-link">
              <span>Explore offerings &amp; tiers</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-footnote">
            <span>{siteConfig.location.toUpperCase()}</span>
            <span>FOUNDED BY {siteConfig.founder.toUpperCase()}</span>
          </div>
        </div>
        <a href="#intro" className="hero-scroll" aria-label="Scroll to studio philosophy" id="hero-scroll-link">
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </section>

      {/* ═══ INTRO ═══ */}
      <section className="intro-section section-pad shell" id="intro">
        <div className="section-label reveal">
          <span className="label-rule" aria-hidden="true" /> A MORE CONSIDERED KIND OF EVENT STUDIO
        </div>
        <div className="intro-layout">
          <h2 className="reveal-left stagger-1">
            Beautifully imagined.
            <br />
            <em>Thoughtfully delivered.</em>
          </h2>
          <div className="intro-copy reveal-right stagger-2">
            <p>
              Every gathering carries an intention—a milestone to honour, a brand to introduce, or an evening worth lingering over. {siteConfig.name} unites aesthetic direction and operational precision under one studio roof.
            </p>
            <p>
              Across Birthdays, Engagements, Ceremonies, Corporate Events, Grand Openings, and Fine Gatherings, we compose spaces that feel effortless to host and unforgettable to attend.
            </p>
            <a className="text-link" href="#approach">
              <span>Discover our approach</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* ═══ OFFERINGS & THREE-TIER STRUCTURE ═══ */}
      <section className="expertise-section section-pad" id="expertise">
        <div className="shell">
          <div className="section-heading reveal">
            <div>
              <div className="section-label">
                <span className="label-rule" aria-hidden="true" /> CORE OFFERINGS
              </div>
              <h2>
                One studio. <em>Six signatures</em>
                <br />
                to gather well.
              </h2>
            </div>
            <p>
              Whether an intimate candlelit dinner or a flagship grand opening, our structure adapts cleanly to your occasion and scale.
            </p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* ═══ CREATIVE JOURNAL / CONCEPTS ═══ */}
      <section className="concepts-section section-pad" id="concepts">
        <div className="shell">
          <div className="section-heading concepts-heading reveal">
            <div>
              <div className="section-label">
                <span className="label-rule" aria-hidden="true" /> THE CREATIVE JOURNAL
              </div>
              <h2>
                Ideas with <em>intention.</em>
              </h2>
            </div>
            <p>
              Exploratory mood worlds demonstrating our color grading, lighting, and spatial restraint—not presented as completed client commissions.
            </p>
          </div>
          <ConceptGrid />
          <p className="concept-disclaimer reveal stagger-3">
            <Sparkles size={14} aria-hidden="true" />
            <span>
              Illustrative concept work — every production is bespoke to your brief, venue architecture, and budget.
            </span>
          </p>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* ═══ APPROACH ═══ */}
      <section className="approach-section section-pad" id="approach">
        <div className="shell approach-layout">
          <div className="approach-intro reveal-left">
            <div className="section-label">
              <span className="label-rule" aria-hidden="true" /> FROM FIRST THOUGHT TO FINAL DETAIL
            </div>
            <h2>
              A clear process.
              <br />
              <em>A more considered</em>
              <br />
              experience.
            </h2>
            <p>
              Memorable events depend on calm orchestration behind the scenes—aligning creative vision, vendor timelines, and guest hospitality without friction.
            </p>
            <WhatsAppLink id="approach-whatsapp-btn" className="button button-gold" />
          </div>
          <div className="principles-list">
            {principles.map((principle, index) => (
              <article className={`principle-row reveal stagger-${index + 1}`} key={principle.number}>
                <span className="principle-number">{principle.number}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
                <Check className="principle-check" size={17} strokeWidth={1.5} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT / FOUNDER ═══ */}
      <section className="about-strip" id="about">
        <div className="about-texture" aria-hidden="true" />
        <div className="shell about-inner reveal-scale">
          <div className="section-label">
            <span className="label-rule" aria-hidden="true" /> THE AURELIS POINT OF VIEW
          </div>
          <h2>
            Luxury is not just how it looks.
            <br />
            <em>It is how it feels.</em>
          </h2>
          <p>
            For us, luxury lives in thoughtful restraint—the warmth of lighting at dusk, the unhurried rhythm of a well-run evening, and the quiet confidence that allows hosts to stay fully present with their guests.
          </p>
          <div className="about-founder">
            <span className="about-signature">{siteConfig.founder}</span>
            <span className="about-role">
              {siteConfig.founderRole} · {siteConfig.name}
            </span>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT & INQUIRY ═══ */}
      <section className="contact-section section-pad" id="contact">
        <div className="shell contact-inner">
          <div className="section-label reveal">
            <span className="label-rule" aria-hidden="true" /> YOUR NEXT CHAPTER STARTS HERE
          </div>
          <h2 className="reveal stagger-1">
            Let&apos;s create something
            <br />
            <em>worth remembering.</em>
          </h2>
          <p className="reveal stagger-2">
            Reach out directly by phone, WhatsApp, or email—or share your brief below to begin a conversation.
          </p>
          <div className="contact-actions reveal stagger-3">
            <WhatsAppLink id="contact-whatsapp-btn" className="button button-gold" />
            <EmailLink id="contact-email-btn" className="button button-secondary" />
          </div>
          <div className="contact-direct-meta reveal stagger-3">
            <PhoneLink id="contact-phone-btn" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="contact-direct-link"
              aria-label={`Email ${siteConfig.email}`}
            >
              <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
          </div>
          <div className="reveal-scale stagger-4" style={{ width: "100%" }}>
            <InquiryForm />
          </div>
          <div className="contact-location reveal stagger-5">
            {siteConfig.location} <span>·</span> Birthdays · Engagements · Ceremonies · Corporate · Grand Openings · Fine Gatherings
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppWidget />
    </main>
  );
}
