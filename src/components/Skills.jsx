import { resumeData } from '../data/resumeData'

function Skills() {
  return (
    <section className="section skills">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {resumeData.skills.map((skill, index) => (
          <span
            key={index}
            className="skill-tag"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;
