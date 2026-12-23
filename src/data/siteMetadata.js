export const siteUrl = "https://abisheksoti.github.io";

export const defaultMetadata = {
  title: "Abishek Soti | Software Engineer & ML Engineer",
  description:
    "Abishek Soti is a machine learning and software engineer with experience in model development, evaluation, and deployment across embedded, web, and API-based systems.",
};

export const routeMetadata = {
  "/": defaultMetadata,
  "/about": {
    title: "About | Abishek Soti",
    description:
      "Abishek Soti's doctoral research, neuromorphic sensing experience and electrical engineering background at Western Sydney University.",
  },
  "/projects": {
    title: "Projects | Abishek Soti",
    description:
      "Project case studies on Raspberry Pi inference, recording-held-out acoustic ML, computer vision and a containerised document retrieval service.",
  },
  "/contact": {
    title: "Contact & Resume | Abishek Soti",
    description:
      "Contact Abishek Soti and view or download his current software and machine-learning engineering resume.",
  },
};

export function getProjectMetadata(project) {
  return {
    title: `${project.title} | Abishek Soti`,
    description: project.outcome || project.built,
  };
}
