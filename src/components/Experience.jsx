import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience-list">
          {experience.map((job, index) => (
            <article key={index} className="card">
              <div className="card-header">
                <div>
                  <h3>{job.role}</h3>
                  {job.company && <p className="company">{job.company}</p>}
                </div>
                <span className="period">{job.period}</span>
              </div>
              <p>{job.description}</p>
              <ul className="tags">
                {job.highlights.map((highlight, i) => (
                  <li key={i} className="tag">
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
