import { resumeData } from '../data/resumeData';

function Experience() {
  return (
    <section className="section experience">
      <h2 className="section-title">Experience</h2>
      <div className="experience-list">
        {resumeData.experience.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="experience-header">
              <div className="company-info">
                <div className="company-line">
                  <h3 className="company">{exp.company}</h3>
                  <span className="company-location">{exp.location}</span>
                </div>
              </div>
              <span className="period">{exp.period}</span>
            </div>
            <p className="position">{exp.position}</p>
            <p className="description">{exp.description}</p>
            {exp.projects && exp.projects.length > 0 && (
              <div className="projects">
                <h4 className="projects-title">Projects</h4>
                {exp.projects.map((project, pIndex) => (
                  <div key={pIndex} className="project">
                    <h5 className="project-name">{project.name}</h5>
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
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
