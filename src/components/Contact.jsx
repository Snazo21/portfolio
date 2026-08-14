import { profile } from '../data/portfolioData';

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-text">
          Open to software development, IT support, and data opportunities. Let’s
          connect on LinkedIn.
        </p>
        <div className="contact-actions">
          <a
            href={profile.linkedIn}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Connect on LinkedIn
          </a>
          <a href="#top" className="btn btn-ghost">
            Back to Top
          </a>
        </div>
      </div>
    </section>
  );
}
