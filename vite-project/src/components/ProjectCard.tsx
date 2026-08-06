type Project = {
  title: string;
  description: string;
  tech: string;
  github: string;
  demo: string;
};

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <p className="tech-stack">
        {project.tech}
      </p>

      <div className="project-links">
        <a
          className="github-btn"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          className="demo-btn"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;