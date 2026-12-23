import { profile } from "../data/profile.js";

export function About() {
  return (
    <section className="section-band" id="about">
      <div className="section-inner split-section">
        <div>
          <h1>About</h1>
        </div>
        <div className="body-copy">
          <p>
            I build the software around models as well as the models themselves.
            I have deployed an image classifier for interactive use, built an
            API for document retrieval, and profiled end-to-end inference on
            Raspberry Pi.
          </p>
          <p>
            At Western Sydney University, my PhD focuses on learning from
            unlabelled sensor data, evaluating models on unseen recordings and
            deploying them on low-power hardware.
          </p>
          <p className="location">{profile.location}</p>
          <a className="text-link" href="/#publications">Publications &amp; preprints</a>
        </div>
      </div>
      <div className="section-inner timeline-grid">
        <section>
          <p className="eyebrow">Experience</p>
          {profile.experience.map((item) => (
            <article className="timeline-item" key={item.role}>
              <h3>{item.role}</h3>
              <p className="timeline-meta">
                {item.organization} | {item.period}
              </p>
              <p>{item.summary}</p>
            </article>
          ))}
        </section>
        <section>
          <p className="eyebrow">Education</p>
          {profile.education.map((item) => (
            <article className="timeline-item" key={item.degree}>
              <h3>{item.degree}</h3>
              <p className="timeline-meta">
                {item.institution} | {item.period}
              </p>
              <p>{item.details}</p>
            </article>
          ))}
        </section>
      </div>
    </section>
  );
}
