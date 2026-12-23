import './VeloraCaseStudy.css';

const features = [
  {
    number: '01',
    title: 'Accommodation discovery',
    description:
      'A guest-facing experience for exploring resort accommodation and choosing a suitable stay.',
  },
  {
    number: '02',
    title: 'Online reservations',
    description:
      'A digital booking workflow that allows guests to submit reservation details without relying on manual booking requests.',
  },
  {
    number: '03',
    title: 'Booking validation',
    description:
      'Reservation checks help ensure submitted booking information is validated before the reservation proceeds.',
  },
  {
    number: '04',
    title: 'M-Pesa payments',
    description:
      'Daraja API integration with M-Pesa STK Push gives guests a mobile payment option during the booking process.',
  },
  {
    number: '05',
    title: 'Administration dashboard',
    description:
      'A centralized administration experience for managing reservations and keeping booking operations organized.',
  },
];

const engineering = [
  {
    title: 'Component-based frontend',
    description:
      'React and JavaScript provide the foundation for building the guest-facing booking experience and interactive interface.',
  },
  {
    title: 'Server-side application',
    description:
      'PHP handles backend application functionality and supports the communication between the booking experience and stored data.',
  },
  {
    title: 'Relational data storage',
    description:
      'MySQL provides persistent storage for the platform data used by the application.',
  },
  {
    title: 'Mobile payment integration',
    description:
      'The Safaricom Daraja API connects the reservation experience with M-Pesa STK Push payments.',
  },
];

function VeloraCaseStudy() {
  return (
    <main className="velora-case">
      <nav className="velora-nav">
        <a href="/#projects" className="velora-back">← Back to projects</a>
        <span>PROJECT CASE STUDY / 01</span>
      </nav>

      <header className="velora-hero">
        <p className="velora-eyebrow">HOSPITALITY &amp; BOOKING</p>
        <h1>Velora <span>Resort.</span></h1>
        <p className="velora-tagline">
          A simpler way to discover, reserve and manage a resort stay.
        </p>
        <p className="velora-intro">
          Velora Resort is a web-based reservation platform designed to
          simplify the guest booking journey while giving administrators a
          centralized way to manage reservations and M-Pesa payments.
        </p>

        <div className="velora-actions">
          <a
            href="https://veloraresort.kesug.com/"
            target="_blank"
            rel="noreferrer"
            className="velora-primary"
          >
            Visit live website ↗
          </a>
          <a href="/#projects" className="velora-secondary">
            Explore other projects
          </a>
        </div>

        <div className="velora-tech">
          {['React', 'JavaScript', 'PHP', 'MySQL', 'Daraja API'].map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </header>

      <div className="velora-preview">
        <img
          src="/images/velora-resort.jpg"
          alt="Velora Resort website preview"
        />
        <p>THE VELORA RESORT WEB EXPERIENCE</p>
      </div>

      <section className="velora-section">
        <p className="velora-label">01 / THE CHALLENGE</p>
        <h2>Making reservations easier to manage.</h2>
        <p className="velora-copy">
          Manual reservation processes can make it difficult for hospitality
          businesses to keep booking information and payment activity organized.
          Guests also need a convenient way to explore accommodation and
          request reservations.
        </p>
        <p className="velora-copy">
          The goal was to bring the guest booking journey and reservation
          administration into one connected web platform.
        </p>
      </section>

      <section className="velora-section">
        <p className="velora-label">02 / THE SOLUTION</p>
        <h2>A connected booking experience.</h2>
        <p className="velora-copy">
          Velora combines an online reservation experience with booking
          validation, M-Pesa STK Push integration and an administration
          dashboard. The result is a more organized flow from guest reservation
          to payment and administrative management.
        </p>

        <div className="velora-feature-grid">
          {features.map((feature) => (
            <article className="velora-feature" key={feature.number}>
              <span>{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="velora-section">
        <p className="velora-label">03 / HOW IT FITS TOGETHER</p>
        <h2>The technology behind the experience.</h2>
        <p className="velora-copy">
          The platform combines a React frontend, a PHP backend, MySQL
          persistence and Safaricom's Daraja API for mobile payments.
        </p>

        <div className="velora-architecture">
          <div className="velora-architecture-node">
            <span>01</span>
            <strong>React frontend</strong>
            <small>Guest booking experience</small>
          </div>
          <div className="velora-architecture-arrow">↓</div>
          <div className="velora-architecture-node">
            <span>02</span>
            <strong>PHP backend</strong>
            <small>Application and booking logic</small>
          </div>
          <div className="velora-architecture-arrow">↓</div>
          <div className="velora-architecture-node">
            <span>03</span>
            <strong>MySQL database</strong>
            <small>Persistent application data</small>
          </div>
          <div className="velora-architecture-side">
            <span>PAYMENT INTEGRATION</span>
            <strong>Safaricom Daraja API</strong>
            <small>M-Pesa STK Push</small>
          </div>
        </div>
      </section>

      <section className="velora-section">
        <p className="velora-label">04 / ENGINEERING</p>
        <h2>Important implementation areas.</h2>
        <div className="velora-engineering">
          {engineering.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="velora-section velora-outcome">
        <p className="velora-label">05 / PROJECT OUTCOME</p>
        <h2>From manual reservations to a digital workflow.</h2>
        <p className="velora-copy">
          Velora brings accommodation discovery, online reservations,
          validation, mobile payments and administration into one platform.
          It demonstrates the practical integration of frontend development,
          backend application logic, database persistence and a real payment
          provider.
        </p>
      </section>

      <footer className="velora-cta">
        <p className="velora-label">EXPLORE THE PROJECT</p>
        <h2>Experience Velora Resort.</h2>
        <a
          href="https://veloraresort.kesug.com/"
          target="_blank"
          rel="noreferrer"
          className="velora-primary"
        >
          Visit live website ↗
        </a>
        <a href="/#projects" className="velora-bottom-back">
          ← Back to all projects
        </a>
      </footer>
    </main>
  );
}

export default VeloraCaseStudy;