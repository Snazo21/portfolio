import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-list">
          {education.map((edu, index) => (
            <article key={index} className="card">
              <h3>{edu.degree}</h3>
              <p className="school">{edu.school}</p>
              <div style={{ marginBottom: '16px' }}>
                {edu.period && <span className="period">{edu.period}</span>}
                {edu.note && (
                  <>
                    {' '}
                    <span className="note">{edu.note}</span>
                  </>
                )}
              </div>
              <p>{edu.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
