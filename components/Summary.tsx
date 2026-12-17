import { site } from "@/content/site";
import type { JumpLink } from "@/content/types";

/**
 * The short answer and the page's contents, laid as one long stone and one short one.
 * The short answer is written to stand on its own, because search engines often lift it.
 */
export function Summary({ text, links }: { text: string; links: JumpLink[] }) {
  return (
    <section className="section section--tint summary" aria-label="Summary">
      <div className="container summary__inner">
        <div className="summary__short">
          <p>
            <strong>In short.</strong> {text}
          </p>
          <p className="summary__date">
            Updated <time dateTime={site.lastUpdated.iso}>{site.lastUpdated.label}</time>
          </p>
        </div>
        <nav className="summary__toc" aria-labelledby="toc-heading">
          <p id="toc-heading" className="summary__toc-title">
            On this page
          </p>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
