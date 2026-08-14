import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-content">
        <span className="eyebrow">{profile.title}</span>
        <div className="hero-title-row">
          <img
            className="profile-image"
            src="SinazoMjomle.jpeg"
            alt={profile.name}
            width="96"
            height="96"
          />
          <h1>{profile.name}</h1>
        </div>
        <p className="tagline">{profile.tagline}</p>
        <p className="location">{profile.location}</p>
        <div className="hero-ctas">
          <a href="#demos" className="btn">
            View App Demos
          </a>
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
