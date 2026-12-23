import './NOVAStoreCaseStudy.css';

const modules = [
  {
    number: '01',
    title: 'Product catalogue',
    description:
      'Organized product listings that allow customers to discover products and explore available items.',
  },
  {
    number: '02',
    title: 'Inventory management',
    description:
      'Product and inventory management workflows that help keep the store catalogue organized.',
  },
  {
    number: '03',
    title: 'Shopping cart & checkout',
    description:
      'A customer shopping journey with cart management and an integrated checkout experience.',
  },
  {
    number: '04',
    title: 'M-Pesa payments',
    description:
      'Daraja API integration supporting mobile payment initiation through the M-Pesa payment workflow.',
  },
  {
    number: '05',
    title: 'Orders & reviews',
    description:
      'Order tracking and customer reviews to support the post-purchase experience.',
  },
  {
    number: '06',
    title: 'Sales analytics',
    description:
      'An analytics dashboard that gives store operators visibility into sales performance.',
  },
];

const engineering = [
  {
    title: 'Full-stack architecture',
    description:
      'A React frontend communicates with a Node.js and Express backend to power the e-commerce experience.',
  },
  {
    title: 'Relational database',
    description:
      'PostgreSQL and Prisma provide structured data management for the store application.',
  },
  {
    title: 'Payment integration',
    description:
      'M-Pesa Daraja API integration connects the checkout experience with mobile payment processing.',
  },
  {
    title: 'Customer experience',
    description:
      'Product discovery, shopping cart, checkout and order tracking form a connected shopping journey.',
  },
  {
    title: 'Store operations',
    description:
      'Product management, inventory workflows and sales analytics support the administrative side of the store.',
  },
  {
    title: 'Production deployment',
    description:
      'The frontend is deployed on Vercel, with the backend application hosted on Render.',
  },
];

function NOVAStoreCaseStudy() {
  return (
    <main className="nova-case-study">
      <nav className="nova-case-nav">
        <a href="/#projects" className="nova-case-back">
          <span aria-hidden="true">&larr;</span> Back to projects
        </a>
        <span>CASE STUDY / 2026</span>
      </nav>

      <section className="nova-case-hero">
        <span className="nova-case-eyebrow">
          E-COMMERCE / ONLINE RETAIL
        </span>

        <h1>NOVA <span>Store.</span></h1>

        <p className="nova-case-tagline">
          A smarter shopping experience, from discovery to delivery.
        </p>

        <p className="nova-case-intro">
          A full-stack e-commerce platform designed to connect customers
          with products through a streamlined shopping experience.
          NOVA Store combines product management, inventory, checkout,
          M-Pesa payments, order tracking and sales analytics in one
          application.
        </p>

        <div className="nova-case-actions">
          <a
            href="https://nova-store-sigma-ashen.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="nova-case-primary"
          >
            Explore live project <span aria-hidden="true">&nearr;</span>
          </a>

          <a
            href="https://github.com/owen133/nova-store"
            target="_blank"
            rel="noopener noreferrer"
            className="nova-case-secondary"
          >
            GitHub repository <span aria-hidden="true">&nearr;</span>
          </a>
        </div>

        <div className="nova-case-tech">
          <span>React</span>
          <span>JavaScript</span>
          <span>Node.js</span>
          <span>Express</span>
          <span>PostgreSQL</span>
          <span>Prisma</span>
          <span>M-Pesa Daraja API</span>
        </div>
      </section>

      <section className="nova-case-preview">
        <img
          src="/images/nova-store.jpg"
          alt="NOVA Store e-commerce application preview"
        />
        <span>APPLICATION PREVIEW / NOVA STORE</span>
      </section>

      <section className="nova-case-section">
        <span className="nova-case-eyebrow">01 / THE PROBLEM</span>
        <h2>Bringing the online shopping experience together.</h2>
        <p>
          Running an online store involves more than displaying products.
          Businesses need to manage inventory, customer accounts, shopping
          carts, payments, orders and sales performance. When these
          activities are disconnected, managing the customer journey
          and store operations becomes difficult.
        </p>
      </section>

      <section className="nova-case-section">
        <span className="nova-case-eyebrow">02 / THE SOLUTION</span>
        <h2>One platform for shopping and store operations.</h2>

        <div className="nova-case-grid">
          {modules.map((item) => (
            <article className="nova-case-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nova-case-section">
        <span className="nova-case-eyebrow">03 / SYSTEM ARCHITECTURE</span>
        <h2>A modern full-stack e-commerce foundation.</h2>

        <div className="nova-case-architecture">
          <div className="nova-architecture-layer">
            <span>FRONTEND</span>
            <strong>React</strong>
            <p>Product discovery, shopping cart, checkout and dashboards</p>
          </div>

          <div className="nova-architecture-connector">
            &darr; HTTP API
          </div>

          <div className="nova-architecture-layer">
            <span>BACKEND</span>
            <strong>Node.js + Express</strong>
            <p>Application logic, API endpoints and business workflows</p>
          </div>

          <div className="nova-architecture-connector">
            &darr; Prisma ORM
          </div>

          <div className="nova-architecture-layer">
            <span>DATABASE</span>
            <strong>PostgreSQL</strong>
            <p>Relational application data and store records</p>
          </div>

          <div className="nova-architecture-connector">
            &darr; Payment integration
          </div>

          <div className="nova-architecture-layer nova-architecture-payment">
            <span>PAYMENT PROVIDER</span>
            <strong>M-Pesa Daraja API</strong>
            <p>Mobile payment integration for the checkout workflow</p>
          </div>
        </div>
      </section>

      <section className="nova-case-section">
        <span className="nova-case-eyebrow">04 / ENGINEERING HIGHLIGHTS</span>
        <h2>More than a product listing website.</h2>

        <div className="nova-case-grid">
          {engineering.map((item) => (
            <article className="nova-case-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nova-case-section nova-case-reflection">
        <span className="nova-case-eyebrow">05 / WHAT I BUILT</span>
        <h2>An end-to-end e-commerce application.</h2>

        <ul>
          <li>Developed the frontend using React and JavaScript.</li>
          <li>Built backend services with Node.js and Express.</li>
          <li>Used PostgreSQL and Prisma for data management.</li>
          <li>Implemented product and inventory management workflows.</li>
          <li>Built shopping cart and checkout functionality.</li>
          <li>Integrated M-Pesa Daraja payment workflows.</li>
          <li>Included order tracking and customer reviews.</li>
          <li>Built a sales analytics dashboard.</li>
          <li>Deployed the application using cloud hosting platforms.</li>
        </ul>
      </section>

      <section className="nova-case-cta">
        <span className="nova-case-eyebrow">HAVE A PROJECT IN MIND?</span>
        <h2>Let's build something valuable.</h2>
        <p>
          Interested in building an e-commerce platform or a custom
          full-stack web application?
        </p>
        <a href="/#contact">
          Get in touch <span aria-hidden="true">&rarr;</span>
        </a>
      </section>

      <a href="/#projects" className="nova-case-bottom">
        &larr; Back to all projects
      </a>
    </main>
  );
}

export default NOVAStoreCaseStudy;