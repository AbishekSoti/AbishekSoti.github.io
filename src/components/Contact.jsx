import {
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { isRealUrl } from "../data/projects.js";
import { profile } from "../data/profile.js";

const hasPublicEmail = profile.email && !profile.email.includes("example.com");

function ContactLinks({ includeResume = false }) {
  return (
    <div className="contact-links">
      {hasPublicEmail ? (
        <a className="contact-link" href={"mailto:" + profile.email}>
          <Mail size={18} />
          {profile.email}
        </a>
      ) : null}
      {isRealUrl(profile.linkedinUrl) ? (
        <a
          className="contact-link primary-contact"
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin size={18} />
          LinkedIn
          <ArrowUpRight size={16} />
        </a>
      ) : null}
      {isRealUrl(profile.githubUrl) ? (
        <a
          className="contact-link"
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Github size={18} />
          GitHub
          <ArrowUpRight size={16} />
        </a>
      ) : null}
      {includeResume ? (
        <a className="contact-link" href="/contact">
          <FileText size={18} />
          Contact &amp; resume
          <ArrowUpRight size={16} />
        </a>
      ) : null}
      {isRealUrl(profile.scholarUrl) ? (
        <a
          className="contact-link"
          href={profile.scholarUrl}
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen size={18} />
          Google Scholar
          <ArrowUpRight size={16} />
        </a>
      ) : null}
    </div>
  );
}

export function Contact({ page = false }) {
  const Heading = page ? "h1" : "h2";
  const heading = page
    ? "Contact & resume"
    : "Get in touch";

  const description = page
    ? "Reach me on LinkedIn for machine learning and software engineering roles or research collaborations."
    : "I’m open to conversations about ML engineering, software roles and research collaboration. LinkedIn is the best way to reach me.";

  return (
    <section
      className={"section-band muted" + (page ? " contact-page-band" : "")}
      id="contact"
    >
      <div
        className={
          "section-inner contact-section" + (page ? " contact-page-section" : "")
        }
      >
        <div className="contact-copy">
          <p className="eyebrow">{page ? "Start a conversation" : "Contact"}</p>
          <Heading>{heading}</Heading>
          <p>{description}</p>
          {page ? <ContactLinks /> : null}
        </div>
        {page ? (
          <section className="inline-resume" id="resume" aria-labelledby="resume-heading">
            <div className="inline-resume-heading">
              <div>
                <h2 id="resume-heading">One-page resume</h2>
              </div>
              <a className="button ghost" href={profile.resumeUrl} download>
                <Download size={18} />
                Download PDF
              </a>
            </div>
            <div className="resume-document">
              <object
                aria-label="Abishek Soti resume"
                data={profile.resumeUrl}
                type="application/pdf"
              >
                <p>
                  This browser cannot display the PDF preview.{" "}
                  <a href={profile.resumeUrl}>Open the resume.</a>
                </p>
              </object>
            </div>
          </section>
        ) : (
          <ContactLinks includeResume />
        )}
      </div>
    </section>
  );
}
