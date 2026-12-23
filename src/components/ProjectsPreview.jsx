import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { getProjectGroups } from "../data/projects.js";
import { ProjectCard } from "./ProjectCard.jsx";
import { ProjectVisual } from "./ProjectVisual.jsx";

const { research, other } = getProjectGroups();

export function ResearchProject({ project }) {
  return (
    <article className="work-entry">
      <div className="work-entry-media">
        <ProjectVisual project={project} />
      </div>
      <div className="work-entry-copy">
        <p className="work-entry-meta">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="work-statement">{project.highlight}</p>
        <div className="work-actions">
          <a className="text-link" href={"/projects/" + project.slug}>
            Case study <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="text-link" href={project.links.publication} target="_blank" rel="noreferrer">
            <BookOpen size={17} aria-hidden="true" /> Read paper
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsPreview() {
  return (
    <section className="section-band work-band" id="selected-work">
      <div className="section-inner">
        <div className="showcase-heading">
          <div>
            <h2>Projects with papers</h2>
          </div>
          <a className="text-link" href="/projects">
            All projects
            <ArrowRight size={18} />
          </a>
        </div>
        <div className="work-index">
          {research.map((project) => (
            <ResearchProject project={project} key={project.slug} />
          ))}
        </div>
        <div className="other-projects">
          <h2>Other projects</h2>
          <div className="project-list">
            {other.slice(0, 3).map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
