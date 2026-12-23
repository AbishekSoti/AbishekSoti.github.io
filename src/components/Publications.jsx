import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile.js";
import { publications } from "../data/publications.js";

export function Publications() {
  return (
    <section className="section-band work-band" id="publications" aria-labelledby="publications-heading">
      <div className="section-inner">
        <header className="showcase-heading">
          <h2 id="publications-heading">Publications &amp; preprints</h2>
          <a className="text-link" href={profile.scholarUrl} target="_blank" rel="noreferrer">
            Google Scholar <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </header>
        <ul className="publication-list">
          {publications.map((paper) => (
            <li key={paper.href}>
              <a href={paper.href} target="_blank" rel="noreferrer">
                <span>
                  <strong>{paper.title}</strong>
                  <span className="publication-status">{paper.status}</span>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
