import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard.jsx";
import { getFeaturedProjects, projectCategories, projects } from "../data/projects.js";

const orderedProjects = [...getFeaturedProjects(), ...projects.filter((project) => !project.featured)];

export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const visibleProjects = useMemo(() => {
    if (activeCategory === "all") return orderedProjects;
    return orderedProjects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section className="section-band page-hero">
      <div className="section-inner">
        <a className="back-link" href="/">
          <ArrowLeft size={17} />
          Home
        </a>
        <div className="section-heading projects-page-heading">
          <h1>Projects</h1>
          <p>
            Machine learning and software projects across acoustic classification,
            Raspberry Pi inference, computer vision and document retrieval.
          </p>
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
        <div className="project-list">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="wide" />
          ))}
        </div>
      </div>
    </section>
  );
}
