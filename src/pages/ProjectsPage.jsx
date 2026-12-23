import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard.jsx";
import { ResearchProject } from "../components/ProjectsPreview.jsx";
import { getProjectGroups, projectCategories } from "../data/projects.js";

const projectGroups = getProjectGroups();

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const isVisible = (project) => activeCategory === "all" || project.categories.includes(activeCategory);
  const research = projectGroups.research.filter(isVisible);
  const other = projectGroups.other.filter(isVisible);

  return (
    <section className="section-band page-hero">
      <div className="section-inner">
        <a className="back-link" href="/">
          <ArrowLeft size={17} />
          Home
        </a>
        <div className="section-heading projects-page-heading">
          <h1>Projects</h1>
        </div>
        <div className="filter-chips" aria-label="Project categories">
          {projectCategories.map((category) => (
            <button
              className={activeCategory === category.value ? "active" : undefined}
              key={category.value}
              type="button"
              aria-pressed={activeCategory === category.value}
              onClick={() => setActiveCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
        {research.length > 0 && (
          <section className="project-group" aria-labelledby="research-projects-heading">
            <h2 id="research-projects-heading">Projects with papers</h2>
            <div className="work-index">
              {research.map((project) => (
                <ResearchProject key={project.slug} project={project} />
              ))}
            </div>
          </section>
        )}
        {other.length > 0 && (
          <section className="project-group" aria-labelledby="other-projects-heading">
            <h2 id="other-projects-heading">Other projects</h2>
            <div className="project-list">
              {other.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
