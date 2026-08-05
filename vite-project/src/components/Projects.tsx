import "../styles/Projects.css";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "My personal portfolio built using React and TypeScript.",
      tech: "React + TypeScript",
    },
    {
      title: "Air Quality Analysis",
      description: "Python project for analyzing air quality data.",
      tech: "Python",
    },
    {
      title: "Voice Powered Home Service Assistant",
      description: "AI-based multilingual assistant.",
      tech: "React + AI",
    },
  ];

  return (
    <section className="projects">
      <h2>My Projects</h2>

      <div className="project-container">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <strong>{project.tech}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;