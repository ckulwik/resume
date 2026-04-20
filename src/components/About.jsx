import { resumeData } from '../data/resumeData';

function About() {
  return (
    <section className="section about">
      <h2 className="section-title">About</h2>
      <p className="about-text">{resumeData.summary}</p>
    </section>
  );
}

export default About;
