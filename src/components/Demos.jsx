import { demos } from '../data/portfolioData';

export default function Demos() {
  return (
    <section className="section" id="demos">
      <div className="container">
        <h2 className="section-title">App Demos</h2>
        <p className="section-intro">
          Links to live demos will be added here soon.
        </p>
        <div className="demos-grid">
          {demos.map((demo, index) => (
            <article key={index} className="card demo-card">
              <h3>{demo.title}</h3>
              <p>{demo.description}</p>
              <div className="tags" style={{ marginBottom: '24px' }}>
                {demo.tech.map((tech, i) => (
                  <span key={i} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              {demo.link ? (
                <a
                  href={demo.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-small"
                >
                  View Demo
                </a>
              ) : (
                <span className="btn btn-small btn-disabled">Coming Soon</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
