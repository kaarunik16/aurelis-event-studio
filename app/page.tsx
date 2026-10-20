import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ConceptGrid } from "@/components/ConceptGrid";
import { EmailLink, WhatsAppLink } from "@/components/InquiryLinks";
import { InquiryForm } from "@/components/InquiryForm";
import { BackToTop } from "@/components/BackToTop";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { LoadingScreen } from "@/components/LoadingScreen";
import { siteConfig } from "@/lib/site";

const principles = [
  { number: "01", title: "Listen with intention", body: "We begin with the people, purpose and feeling behind your event." },
  { number: "02", title: "Design the experience", body: "We shape a clear creative direction around the brief, venue and practical realities." },
  { number: "03", title: "Plan every detail", body: "Timelines, production, suppliers and moving parts are brought into one plan." },
  { number: "04", title: "Deliver with care", body: "A considered on-site approach keeps the team aligned from setup through wrap-up." },
];

export default function HomePage() {
  return (
    <main>
      <LoadingScreen />
      <Header />

      {/* ═══ HERO — CINEMATIC 3D PARALLAX ═══ */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image-container">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=2200&q=85"
            alt="Grand banquet hall with crystal chandeliers and ambient event lighting"
            fill
            priority
            sizes="100vw"
            quality={85}
            className="hero-next-image"
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content shell">
          <p className="hero-kicker"><span /> EVENT DESIGN · PLANNING · PRODUCTION</p>
          <h1 id="hero-title">Extraordinary events.<br /><em>Impeccably</em> orchestrated.</h1>
          <p className="hero-copy">From meaningful celebrations to ambitious brand experiences, we bring creative vision and considered planning together.</p>
          <div className="hero-actions">
            <WhatsAppLink id="hero-whatsapp-btn" />
            <a className="text-link text-link-light" href="#concepts" id="hero-explore-concepts-link">
              Explore our concepts <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="hero-footnote"><span>BASED IN PUNE, INDIA</span><span>CREATED AROUND YOUR STORY</span></div>
        </div>
        <a href="#intro" className="hero-scroll" aria-label="Scroll to introduction" id="hero-scroll-link">
          <ArrowDown size={16} />
        </a>
      </section>

      {/* ═══ INTRO — SPLIT REVEAL ═══ */}
      <section className="intro-section section-pad shell" id="intro">
        <div className="section-label reveal"><span className="label-rule" /> A MORE CONSIDERED KIND OF EVENT STUDIO</div>
        <div className="intro-layout">
          <h2 className="reveal-left stagger-1">Beautifully imagined.<br /><em>Thoughtfully delivered.</em></h2>
          <div className="intro-copy reveal-right stagger-2">
            <p>Every gathering has a purpose. A feeling to create, a story to tell, a moment worth remembering. Aurelis brings the creative and operational sides of an event into one considered experience.</p>
            <p>We work across celebrations, corporate gatherings and brand experiences—with care for both the big picture and the smallest detail.</p>
            <a className="text-link" href="#approach">Discover our approach <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══ EXPERTISE / SERVICES — 3D GRID ═══ */}
      <section className="expertise-section section-pad" id="expertise">
        <div className="shell">
          <div className="section-heading reveal">
            <div><div className="section-label"><span className="label-rule" /> WHAT WE DO</div><h2>One studio. <em>Many ways</em><br />to bring people together.</h2></div>
            <p>From intimate gatherings to large-scale experiences, our services adapt to the intention, scale and energy of your event.</p>
          </div>
          <ServiceGrid />
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══ CONCEPT CARDS — 3D TILT ═══ */}
      <section className="concepts-section section-pad" id="concepts">
        <div className="shell">
          <div className="section-heading concepts-heading reveal">
            <div><div className="section-label"><span className="label-rule" /> THE CREATIVE JOURNAL</div><h2>Ideas with <em>intention.</em></h2></div>
            <p>A glimpse into the worlds we imagine. These concept directions demonstrate creative approach and are not presented as completed client commissions.</p>
          </div>
          <ConceptGrid />
          <p className="concept-disclaimer reveal stagger-3"><Sparkles size={14} /> Illustrative concept work — visual direction may evolve with each brief, venue and budget.</p>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══ APPROACH — DARK SECTION WITH GLOW ═══ */}
      <section className="approach-section section-pad" id="approach">
        <div className="shell approach-layout">
          <div className="approach-intro reveal-left">
            <div className="section-label"><span className="label-rule" /> FROM FIRST THOUGHT TO FINAL DETAIL</div>
            <h2>A clear process.<br /><em>A more considered</em><br />experience.</h2>
            <p>Great events are built on more than a good idea. They need alignment, practical planning and calm coordination behind the scenes.</p>
            <WhatsAppLink />
          </div>
          <div className="principles-list reveal-right">
            {principles.map((principle, index) => (
              <article className={`principle-row reveal stagger-${index + 1}`} key={principle.number}>
                <span className="principle-number">{principle.number}</span>
                <div><h3>{principle.title}</h3><p>{principle.body}</p></div>
                <Check className="principle-check" size={17} strokeWidth={1.3} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ABOUT — TEXTURED STRIP ═══ */}
      <section className="about-strip" id="about">
        <div className="about-texture" />
        <div className="shell about-inner reveal-scale">
          <div className="section-label"><span className="label-rule" /> THE AURELIS POINT OF VIEW</div>
          <h2>Luxury is not just how it looks.<br /><em>It is how it feels.</em></h2>
          <p>For us, luxury lives in the thought behind a detail, the ease of a well-run day and the feeling guests carry home. We bring creative ambition and practical discipline to every brief.</p>
          <span className="about-signature">Aurelis Event Studio</span>
        </div>
      </section>

      <div className="section-divider" />

      {/* ═══ CONTACT — GLASS FORM ═══ */}
      <section className="contact-section section-pad" id="contact">
        <div className="shell contact-inner">
          <div className="section-label reveal"><span className="label-rule" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h2 className="reveal stagger-1">Let&apos;s create something<br /><em>worth remembering.</em></h2>
          <p className="reveal stagger-2">Tell us what you&apos;re planning, what matters most and the kind of experience you want to create. We&apos;ll take it from there.</p>
          <div className="contact-actions reveal stagger-3">
            <WhatsAppLink id="contact-whatsapp-btn" />
            <EmailLink id="contact-email-btn" />
          </div>
          <div className="reveal-scale stagger-4">
            <InquiryForm />
          </div>
          <div className="contact-location reveal stagger-5">{siteConfig.location} <span>·</span> Weddings · Corporate · Brand experiences</div>
        </div>
      </section>
      <Footer />
      <BackToTop />
      <WhatsAppWidget />
    </main>
  );
}
