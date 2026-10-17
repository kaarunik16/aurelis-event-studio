import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";

export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card" key={service.slug}>
          <Link
            href="#contact"
            className="service-card-inner"
            aria-label={`Inquire about ${service.title}`}
          >
            <div className="service-card-top">
              <span className="eyebrow">{service.number} / {service.category}</span>
              <ArrowUpRight size={18} strokeWidth={1.5} className="service-arrow" aria-hidden="true" />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </Link>
        </article>
      ))}
    </div>
  );
}
