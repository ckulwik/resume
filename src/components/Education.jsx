import { resumeData } from '../data/resumeData';

function Education() {
  return (
    <section className="section education">
      <h2 className="section-title">Education</h2>
      <div className="education-item">
        <div className="education-header">
          <div className="education-info">
            <h3 className="school">{resumeData.education.school}</h3>
            <p className="degree">{resumeData.education.degree}</p>
          </div>
          <p className="period">{resumeData.education.period}</p>
        </div>
      </div>
    </section>
  );
}

export default Education;
