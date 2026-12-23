import { ArrowUpRight } from "lucide-react";

export function ProjectCard({ project }) {
  return (
    <article className="project-list-item">
      <a href={"/projects/" + project.slug} aria-label={project.title}>
        <div>
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.highlight}</p>
        </div>
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </article>
  );
}
