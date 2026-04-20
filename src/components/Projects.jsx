import { resumeData } from '../data/resumeData';

function Projects() {
  return (
    <section className="section projects">
      <h2 className="section-title">Personal Projects</h2>
      <div className="projects-list">
        {resumeData.projects.map((project, index) => (
          <div key={index} className="project-item">
            <div className="project-header">
              <h3 className="project-name">{project.name}</h3>
              {project.url && (
                <a href={`https://${project.url}`} target="_blank" rel="noopener noreferrer" className="project-url">
                  {project.url} ↗
                </a>
              )}
            </div>
            <p className="project-description">{project.description}</p>
            <div className="tech-stack">
              {project.techStack.map((tech, tIndex) => (
                <span key={tIndex} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
