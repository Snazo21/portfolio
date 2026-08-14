import { skills } from '../data/portfolioData';

export default function Skills() {
  const categories = [
    { key: 'frontend', title: 'Front-End Engineering' },
    { key: 'backend', title: 'Back-End Engineering' },
    { key: 'infrastructure', title: 'Systems Infrastructure' },
    { key: 'data', title: 'Data & Support' },
  ];

  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {categories.map(({ key, title }) => (
            <div key={key} className="card skills-card">
              <h3>{title}</h3>
              <ul className="tags">
                {skills[key].map((skill, i) => (
                  <li key={i} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
