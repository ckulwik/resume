import { resumeData } from '../data/resumeData'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="name">{resumeData.name}</h1>
        <p className="title">{resumeData.title}</p>
        <p className="contact-info">
          <a href={`tel:${resumeData.contact.phone}`} className="contact-link">
            {resumeData.contact.phone}
          </a>
          {' | '}
          <a href={`mailto:${resumeData.contact.email}`} className="contact-link">
            {resumeData.contact.email}
          </a>
          {' | '}
          <a href={`https://${resumeData.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-link">
            {resumeData.contact.linkedin}
          </a>
          {' | '}
          <a href={`https://${resumeData.contact.github}`} target="_blank" rel="noopener noreferrer" className="contact-link">
            {resumeData.contact.github}
          </a>
          {' | '}
          <a href={`https://chriskulwikmusic.com`} target="_blank" rel="noopener noreferrer" className="contact-link">
            chriskulwikmusic.com
          </a>
        </p>
      </div>
    </header>
  );
}

export default Header;
