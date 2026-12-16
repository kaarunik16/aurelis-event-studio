import Link from "next/link";
import { siteConfig } from "@/lib/site";

export interface WordmarkProps {
  light?: boolean;
}

export function Wordmark({ light = true }: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={`wordmark${light ? " wordmark-light" : ""}`}
    >
      <span className="wordmark-name">{siteConfig.shortName}</span>
      <span className="wordmark-subtitle">EVENT STUDIO</span>
    </Link>
  );
}
