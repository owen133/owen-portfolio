import './Contact.css';

function Contact() {
  return (
    <section className="contact section-container" id="contact">
      <div className="contact-content">
        <span className="section-label">LET'S WORK TOGETHER</span>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p>
          I'm open to frontend development opportunities,
          freelance projects and collaborations. Let's build
          something useful together.
        </p>

        <a
          href="mailto:owenkiptookoech@gmail.com"
          className="contact-button"
        >
          Get in touch <span aria-hidden="true">&rarr;</span>
        </a>

        <span className="contact-note">
          Have an idea? I'd love to hear about it.
        </span>
      </div>
    </section>
  );
}

export default Contact;
