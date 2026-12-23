import { ArrowRight, FileText } from "lucide-react";

export function About() {
  return (
    <section className="section-band" id="about">
      <div className="section-inner split-section">
        <div>
          <h1>About</h1>
        </div>
        <div className="body-copy">
          <p>
            I build and deploy machine learning systems, including the software
            that makes them usable. I've shipped an interactive image classifier,
            built a document search API, and run inference on low-power hardware.
          </p>
          <p>
            My PhD at Western Sydney University informs how I work: I test models
            on unseen data and measure speed and resource use on the hardware
            they'll run on.
          </p>
          <div className="work-actions">
            <a className="text-link" href="/projects">
              Projects <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="/contact#resume">
              <FileText size={17} aria-hidden="true" /> Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
