import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { concepts } from "@/lib/site";

export function ConceptGrid() {
  return (
    <div className="concept-grid">
      {concepts.map((concept, index) => (
        <article className={`concept-card concept-card-${index + 1}`} key={concept.number}>
          <Link href="#contact" className="concept-card-link" aria-label={`Inquire about ${concept.title}`}>
            <div className="concept-image-wrap">
              <Image
                src={concept.image}
                alt={concept.alt}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                className="concept-image"
              />
              <span className="concept-badge">Concept direction</span>
            </div>
            <div className="concept-meta">
              <div>
                <span className="eyebrow">{concept.number}</span>
                <h3>{concept.title}</h3>
                <p>{concept.type}</p>
              </div>
              <span className="concept-arrow" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
