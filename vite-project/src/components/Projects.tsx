import "../styles/Projects.css";
import ProjectCard from "./ProjectCard";
function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "My personal portfolio built using React and TypeScript.",
      tech: "React + TypeScript",
      github: "https://github.com/SHAMBHAVI-124/portfolio-august",
    demo: "#",
    },
    {
      title: "Air Quality Analysis",
      description: "Python project for analyzing air quality data.",
      tech: "Python",
      github: "#",
      demo: "#",
    },
    {
      title: "Voice Powered Home Service Assistant",
      description: "AI-based multilingual assistant.",
      tech: "React + AI",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="project-container">
        {projects.map((project) => (
  <ProjectCard
    key={project.title}
    project={project}
  />
))}
         
      </div>
    </section>
  );
}

export default Projects;