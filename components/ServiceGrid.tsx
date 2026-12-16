import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services, serviceTiers } from "@/lib/site";

export function ServiceGrid() {
  return (
    <>
      <div className="service-grid">
        {services.map((service, index) => (
          <article className={`service-card reveal stagger-${(index % 3) + 1}`} key={service.slug}>
            <Link
              href="#contact"
              className="service-card-inner"
              aria-label={`Inquire about ${service.title}`}
            >
              <div className="service-card-top">
                <span className="eyebrow">
                  {service.number} / {service.category}
                </span>
                <ArrowUpRight size={18} strokeWidth={1.5} className="service-arrow" aria-hidden="true" />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </Link>
          </article>
        ))}
      </div>

      <div className="tiers-wrapper" id="tiers">
        <div className="tiers-header reveal">
          <div>
            <div className="section-label">
              <span className="label-rule" /> THREE-TIER SERVICE STRUCTURE
            </div>
            <h3>
              Tailored <em>scope &amp; stewardship</em>
            </h3>
          </div>
          <p>
            Choose the level of involvement your occasion requires—from aesthetic direction to full-scale turnkey production.
          </p>
        </div>

        <div className="tier-grid">
          {serviceTiers.map((tier, index) => (
            <article
              key={tier.code}
              className={`tier-card reveal stagger-${index + 1}${index === 1 ? " tier-card-featured" : ""}`}
            >
              <span className="tier-code">{tier.code}</span>
              <h4 className="tier-name">{tier.name}</h4>
              <p className="tier-subtitle">{tier.subtitle}</p>
              <p className="tier-summary">{tier.summary}</p>
              <ul className="tier-deliverables">
                {tier.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="#contact" className="tier-cta">
                <span>Discuss {tier.name}</span>
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
