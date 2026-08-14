import { profile } from '../data/portfolioData';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">About</h2>
        <p className="about-summary">{profile.summary}</p>
      </div>
    </section>
  );
}
