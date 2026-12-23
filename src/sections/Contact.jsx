import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: 'Business website',
    budget: '',
    message: '',
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = `Project Enquiry - ${form.projectType}`;

    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Project type: ${form.projectType}`,
      `Estimated budget: ${form.budget || 'Not specified'}`,
      '',
      'Project description:',
      form.message,
    ].join('\n');

    const mailtoUrl = `mailto:owenkiptookoech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  }

  return (
    <section className="contact section-container" id="contact">
      <div className="contact-heading">
        <span className="section-label">LET'S WORK TOGETHER</span>

        <h2>
          Have a project in <span>mind?</span>
        </h2>

        <p>
          Tell me what you're planning. Whether you need a business website,
          an online store or a custom web application, let's discuss how
          I can help bring your idea to life.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <span className="contact-info-label">START A CONVERSATION</span>

          <h3>
            Let's build something
            <span> meaningful.</span>
          </h3>

          <p>
            Share a few details about your project. I'll review your enquiry
            and get back to you by email.
          </p>

          <div className="contact-detail">
            <span className="contact-detail-icon">@</span>
            <div>
              <small>EMAIL ME DIRECTLY</small>
              <a href="mailto:owenkiptookoech@gmail.com">
                owenkiptookoech@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-detail-icon contact-whatsapp-icon">WA</span>
            <div>
              <small>CHAT ON WHATSAPP</small>
              <a
                className="contact-whatsapp-link"
                href="https://wa.me/254768050207?text=Hi%20Owen%2C%20I%27m%20interested%20in%20your%20web%20development%20services."
                target="_blank"
                rel="noopener noreferrer"
              >
                Message me on WhatsApp ↗
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-detail-icon">&lt;/&gt;</span>
            <div>
              <small>WHAT I CAN HELP WITH</small>
              <span>Websites · Online stores · Web applications</span>
            </div>
          </div>

          <div className="contact-availability">
            <span className="status-dot" />
            Available for freelance projects
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <h3>Tell me about your project</h3>
            <p>Fields marked with * are required.</p>
          </div>

          <div className="contact-form-grid">
            <label className="contact-field">
              <span>Your name *</span>
              <input
                type="text"
                name="name"
                placeholder="e.g. John Kamau"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label className="contact-field">
              <span>Email address *</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="contact-field">
              <span>Project type *</span>
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                required
              >
                <option>Business website</option>
                <option>E-commerce website</option>
                <option>Web application</option>
                <option>Website redesign</option>
                <option>Other</option>
              </select>
            </label>

            <label className="contact-field">
              <span>Estimated budget</span>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
              >
                <option value="">Select a budget</option>
                <option>Below KSh 5,000</option>
                <option>KSh 5,000 – 15,000</option>
                <option>KSh 15,000 – 30,000</option>
                <option>KSh 30,000 – 50,000</option>
                <option>Above KSh 50,000</option>
                <option>Not sure yet</option>
              </select>
            </label>

            <label className="contact-field contact-field-full">
              <span>Tell me about your project *</span>
              <textarea
                name="message"
                rows="5"
                placeholder="What do you want to build? What problem should it solve?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <button type="submit" className="contact-submit">
            Send project enquiry <span aria-hidden="true">↗</span>
          </button>

          <p className="contact-form-note">
            Your email application will open with your enquiry ready to send.
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
