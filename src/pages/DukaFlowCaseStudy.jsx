import './DukaFlowCaseStudy.css';

const modules = [
  {
    number: '01',
    title: 'Business & workspace management',
    description:
      'Business profiles, multi-business access and membership-based workspaces with different user roles.',
  },
  {
    number: '02',
    title: 'Products & inventory',
    description:
      'Product management, inventory tracking and subscription-aware product capacity enforcement.',
  },
  {
    number: '03',
    title: 'Sales & orders',
    description:
      'Sales workflows with completion checks and monthly sales usage limits.',
  },
  {
    number: '04',
    title: 'Customers & suppliers',
    description:
      'Customer records, supplier management and purchase order workflows.',
  },
  {
    number: '05',
    title: 'Expenses & reporting',
    description:
      'Expense tracking and business reports covering revenue, cost of goods, gross profit and net profit.',
  },
  {
    number: '06',
    title: 'Team management',
    description:
      'Business team membership and role-based access, with active-user limits tied to subscriptions.',
  },
];

const engineering = [
  {
    title: 'Role-based authorization',
    description:
      'Business roles such as OWNER, MANAGER, CASHIER, INVENTORY_MANAGER, ACCOUNTANT and STAFF determine access to protected operations.',
  },
  {
    title: 'Subscription enforcement',
    description:
      'FREE, TRIAL and STARTER plans have defined usage limits. Backend checks enforce product, team and monthly sales capacity.',
  },
  {
    title: 'Concurrency protection',
    description:
      'PostgreSQL advisory transaction locks protect business usage checks from conflicting concurrent operations.',
  },
  {
    title: 'Payment integration',
    description:
      'M-Pesa Daraja integration supports STK Push initiation, callback handling and payment reconciliation workflows.',
  },
  {
    title: 'Platform administration',
    description:
      'A separate Platform Admin workspace supports business oversight, suspension and reactivation, activity viewing and audit history.',
  },
  {
    title: 'Deployment and persistence',
    description:
      'The React frontend is deployed on Vercel, the Express API on Render and PostgreSQL is hosted on Neon.',
  },
];

function DukaFlowCaseStudy() {
  return (
    <main className="case-study">
      <nav className="case-nav">
        <a href="/#projects" className="case-back">← Back to portfolio</a>
        <a href="https://github.com/owen133/dukaflow" target="_blank" rel="noopener noreferrer">
          View source code ↗
        </a>
      </nav>

      <section className="case-hero">
        <span className="case-eyebrow">FEATURED CASE STUDY / 2026</span>
        <h1>Duka<span>Flow</span></h1>
        <p className="case-tagline">
          Business operations, connected in one platform.
        </p>
        <p className="case-intro">
          A full-stack SaaS business management platform designed to help
          small businesses manage daily operations, understand performance
          and control access as their teams grow.
        </p>
        <div className="case-actions">
          <a className="case-primary" href="https://dukaflow-weld.vercel.app/" target="_blank" rel="noopener noreferrer">
            Explore live application ↗
          </a>
          <a className="case-secondary" href="https://github.com/owen133/dukaflow" target="_blank" rel="noopener noreferrer">
            GitHub repository ↗
          </a>
        </div>
        <div className="case-tech-strip">
          <span>React</span><span>Node.js</span><span>Express</span>
          <span>PostgreSQL</span><span>Prisma</span><span>Daraja API</span>
        </div>
      </section>

      <section className="case-section">
        <span className="case-eyebrow">01 / THE PROBLEM</span>
        <h2>Bringing everyday business operations together.</h2>
        <p>
          Small businesses often manage sales, stock, expenses, suppliers and
          customer information across disconnected tools or manual records.
          DukaFlow brings these workflows into one application, helping
          business owners maintain a clearer view of their operations.
        </p>
      </section>

      <section className="case-section">
        <span className="case-eyebrow">02 / THE SOLUTION</span>
        <h2>One workspace. Multiple business workflows.</h2>
        <div className="case-module-grid">
          {modules.map((item) => (
            <article className="case-module" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section">
        <span className="case-eyebrow">03 / SYSTEM ARCHITECTURE</span>
        <h2>A modern full-stack architecture.</h2>
        <div className="case-architecture">
          <div className="architecture-layer">
            <span>FRONTEND</span>
            <strong>React + Vite</strong>
            <p>User interface, dashboards, forms and business workflows</p>
          </div>
          <div className="architecture-connector">↓ HTTP API</div>
          <div className="architecture-layer">
            <span>BACKEND</span>
            <strong>Node.js + Express</strong>
            <p>Authentication, authorization, business rules and integrations</p>
          </div>
          <div className="architecture-connector">↓ Prisma ORM / PostgreSQL adapter</div>
          <div className="architecture-layer">
            <span>DATABASE</span>
            <strong>PostgreSQL + Neon</strong>
            <p>Persistent application data and relational records</p>
          </div>
        </div>
        <p className="case-note">
          Hosting: Vercel for the frontend, Render for the API and Neon for
          the PostgreSQL database.
        </p>
      </section>

      <section className="case-section">
        <span className="case-eyebrow">04 / ENGINEERING HIGHLIGHTS</span>
        <h2>Beyond basic CRUD operations.</h2>
        <div className="case-engineering-grid">
          {engineering.map((item) => (
            <article className="case-engineering-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-section">
        <span className="case-eyebrow">05 / SUBSCRIPTIONS</span>
        <h2>A foundation for a SaaS business model.</h2>
        <p>
          DukaFlow includes FREE, TRIAL and STARTER subscription plans.
          The application checks plan status and usage limits on the backend,
          rather than relying only on frontend restrictions.
        </p>
        <div className="case-plan-grid">
          <article><span>FREE</span><strong>KSh 0</strong><p>1 user · 20 products · 30 monthly sales</p></article>
          <article><span>TRIAL</span><strong>14 days</strong><p>3 users · 100 products · 200 monthly sales</p></article>
          <article>
            <span>STARTER</span>
            <strong>KSh 1,499/month</strong>
            <p>Or KSh 14,990/year</p>
            <p>5 users · 500 products · 1,000 monthly sales</p>
          </article>
        </div>
        <p className="case-note">
          These are the configured application plan values, not a claim of
          independently validated market pricing.
        </p>
      </section>

      <section className="case-section">
        <span className="case-eyebrow">06 / WHAT I BUILT</span>
        <h2>End-to-end product engineering.</h2>
        <ul className="case-list">
          <li>Designed and implemented the React application and reusable UI workflows.</li>
          <li>Built Express API routes, controllers, middleware and business services.</li>
          <li>Designed relational data models and database migrations using Prisma.</li>
          <li>Implemented authentication, business membership and role-based permissions.</li>
          <li>Integrated M-Pesa Daraja payment workflows and subscription management.</li>
          <li>Built automated tests for important backend rules and application behavior.</li>
          <li>Deployed the frontend, API and database-backed application using cloud services.</li>
        </ul>
      </section>

      <section className="case-section case-reflection">
        <span className="case-eyebrow">07 / ENGINEERING REFLECTION</span>
        <h2>What this project demonstrates.</h2>
        <p>
          DukaFlow brought together frontend development, backend API design,
          relational data modelling, authorization, payment integration,
          automated testing and deployment. It also required thinking about
          concurrency, subscription enforcement and the operational needs
          of a multi-business application.
        </p>
        <p>
          The project is deployed and suitable for demonstration and
          controlled pilot use. Further production hardening, including
          independent security assessment, successful end-to-end payment
          verification and disaster-recovery testing, remains important.
        </p>
      </section>

      <section className="case-cta">
        <span className="case-eyebrow">EXPLORE THE PROJECT</span>
        <h2>See DukaFlow in action.</h2>
        <p>Explore the deployed application or inspect the source code.</p>
        <div className="case-actions">
          <a className="case-primary" href="https://dukaflow-weld.vercel.app/" target="_blank" rel="noopener noreferrer">Live application ↗</a>
          <a className="case-secondary" href="https://github.com/owen133/dukaflow" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
        <a className="case-back-bottom" href="/#projects">← Return to all projects</a>
      </section>
    </main>
  );
}

export default DukaFlowCaseStudy;
