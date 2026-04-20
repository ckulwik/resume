import { resumeData } from '../data/resumeData';

function Certifications() {
  return (
    <section className="section certifications">
      <h2 className="section-title">Certifications</h2>
      <div className="certifications-list">
        {resumeData.certifications.map((cert, index) => (
          <div key={index} className="certification-item">
            <div className="cert-header">
              <h3 className="cert-name">{cert.name}</h3>
              <p className="cert-date">{cert.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
