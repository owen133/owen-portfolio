import './BookEaseCaseStudy.css';

const modules = [
  {
    number: '01',
    title: 'Appointment scheduling',
    description:
      'A centralized workflow for managing appointments and keeping daily bookings organized.',
  },
  {
    number: '02',
    title: 'Services & staff',
    description:
      'Manage the services offered by a business and the staff involved in delivering them.',
  },
  {
    number: '03',
    title: 'Customer management',
    description:
      'Maintain customer records and keep appointment-related information accessible.',
  },
  {
    number: '04',
    title: 'Business workspaces',
    description:
      'Business profiles and settings provide a dedicated workspace for each business.',
  },
  {
    number: '05',
    title: 'Subscription management',
    description:
      'Subscription features provide a foundation for managing the platform as a SaaS product.',
  },
  {
    number: '06',
    title: 'Access control',
    description:
      'Role-based access helps control which users can access different parts of the application.',
  },
];

const engineering = [
  {
    title: 'Full-stack application',
    description:
      'A React frontend works with a Node.js and Express backend to support the application workflows.',
  },
  {
    title: 'Relational data management',
    description:
      'PostgreSQL and Prisma provide the data layer for managing business, customer and appointment information.',
  },
  {
    title: 'Business-focused workflows',
    description:
      'The application brings scheduling, services, staff and customer management into one workspace.',
  },
  {
    title: 'SaaS foundations',
    description:
      'Subscription management and business workspaces support the platform’s multi-business model.',
  },
  {
    title: 'Role-based access',
    description:
      'Access control helps separate user permissions across business operations.',
  },
  {
    title: 'Cloud deployment',
    description:
      'The frontend is deployed on Vercel and the backend API is hosted on Render.',
  },
];

function BookEaseCaseStudy() {
  return (
    <main className="bookease-case-study">
      <nav className="bookease-case-nav">
        <a href="/#projects" className="bookease-case-back">
          <span aria-hidden="true">&larr;</span> Back to projects
        </a>
        <span>CASE STUDY / 2026</span>
      </nav>

      <section className="bookease-case-hero">
        <span className="bookease-case-eyebrow">
          APPOINTMENT MANAGEMENT / SAAS
        </span>
        <h1>Book<span>Ease.</span></h1>
        <p className="bookease-case-tagline">
          Better bookings. Smoother business operations.
        </p>
        <p className="bookease-case-intro">
          A full-stack appointment management platform designed for salons,
          barbershops and spas. BookEase brings appointment scheduling,
          customer records, staff and business management into one workspace.
        </p>

        <div className="bookease-case-actions">
          <a
            href="https://bookease-blond.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="bookease-case-primary"
          >
            Explore live project <span aria-hidden="true">&nearr;</span>
          </a>
          <a
            href="https://github.com/owen133/bookease"
            target="_blank"
            rel="noopener noreferrer"
            className="bookease-case-secondary"
          >
            GitHub repository <span aria-hidden="true">&nearr;</span>
          </a>
        </div>

        <div className="bookease-case-tech">
          <span>React</span>
          <span>JavaScript</span>
          <span>Node.js</span>
          <span>Express</span>
          <span>PostgreSQL</span>
          <span>Prisma</span>
          <span>Vite</span>
        </div>
      </section>

      <section className="bookease-case-preview">
        <img
          src="/images/bookease.webp"
          alt="BookEase appointment management application preview"
        />
        <span>APPLICATION PREVIEW / BOOKEASE</span>
      </section>

      <section className="bookease-case-section">
        <span className="bookease-case-eyebrow">01 / THE PROBLEM</span>
        <h2>Making appointment management less complicated.</h2>
        <p>
          Salons, barbershops and spas need to coordinate appointments,
          services, staff and customer information. Managing these activities
          manually or across disconnected tools can make daily operations
          harder to organize. BookEase was built to bring these workflows
          together in one application.
        </p>
      </section>

      <section className="bookease-case-section">
        <span className="bookease-case-eyebrow">02 / THE SOLUTION</span>
        <h2>One workspace for the appointment journey.</h2>
        <div className="bookease-case-grid">
          {modules.map((item) => (
            <article className="bookease-case-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bookease-case-section">
        <span className="bookease-case-eyebrow">03 / SYSTEM ARCHITECTURE</span>
        <h2>A modern full-stack foundation.</h2>
        <div className="bookease-case-architecture">
          <div className="bookease-architecture-layer">
            <span>FRONTEND</span>
            <strong>React + Vite</strong>
            <p>Application interface, dashboards and user workflows</p>
          </div>
          <div className="bookease-architecture-connector">
            &darr; HTTP API
          </div>
          <div className="bookease-architecture-layer">
            <span>BACKEND</span>
            <strong>Node.js + Express</strong>
            <p>API endpoints, application logic and access control</p>
          </div>
          <div className="bookease-architecture-connector">
            &darr; Prisma ORM
          </div>
          <div className="bookease-architecture-layer">
            <span>DATABASE</span>
            <strong>PostgreSQL</strong>
            <p>Relational application data and business records</p>
          </div>
        </div>
      </section>

      <section className="bookease-case-section">
        <span className="bookease-case-eyebrow">04 / ENGINEERING HIGHLIGHTS</span>
        <h2>Building beyond the booking form.</h2>
        <div className="bookease-case-grid">
          {engineering.map((item) => (
            <article className="bookease-case-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bookease-case-section bookease-case-reflection">
        <span className="bookease-case-eyebrow">05 / WHAT I BUILT</span>
        <h2>A complete appointment management product.</h2>
        <ul>
          <li>Developed a React-based application interface.</li>
          <li>Built backend services using Node.js and Express.</li>
          <li>Used PostgreSQL and Prisma for relational data management.</li>
          <li>Implemented appointment, service and staff workflows.</li>
          <li>Added customer and business management capabilities.</li>
          <li>Included subscription management and role-based access.</li>
          <li>Deployed the frontend and backend to cloud hosting platforms.</li>
        </ul>
      </section>

      <section className="bookease-case-cta">
        <span className="bookease-case-eyebrow">HAVE A PROJECT IN MIND?</span>
        <h2>Let's build something useful.</h2>
        <p>
          Interested in working together on a web application or SaaS product?
        </p>
        <a href="/#contact">
          Get in touch <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      <a href="/#projects" className="bookease-case-bottom">
        &larr; Back to all projects
      </a>
    </main>
  );
}

export default BookEaseCaseStudy;