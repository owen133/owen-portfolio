const projects = [
  {
    id: 1,
    title: 'Velora Resort',
    category: 'Full-Stack Web Application',
    description:
      'A modern resort booking and management platform featuring room reservations, booking validation, M-Pesa STK Push payments and a secure administration dashboard.',
    technologies: [
      'React',
      'JavaScript',
      'PHP',
      'MySQL',
      'Daraja API',
    ],
    image: '/images/velora-resort.jpg',
    liveUrl: 'https://veloraresort.kesug.com/',
    githubUrl: '',
    featured: true,
  },
  {
    id: 2,
    title: 'NOVA Store',
    category: 'Full-Stack E-Commerce Platform',
    description:
      'A full-stack e-commerce platform featuring customer authentication, product and inventory management, shopping cart, checkout, M-Pesa payments, order tracking, reviews, coupons and an advanced admin dashboard with sales analytics.',
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'M-Pesa Daraja API',
    ],
    image: '/images/nova-store.jpg',
    liveUrl: 'https://nova-store-sigma-ashen.vercel.app/',
    githubUrl: 'https://github.com/owen133/nova-store',
    featured: true,
  },
  {
    id: 3,
    title: 'DukaFlow',
    category: 'SaaS Business Management Platform',
    description:
      'A multi-business management platform for small businesses. It brings together sales, inventory, products, customers, suppliers, purchase orders, expenses and business reports. It also includes role-based team access, subscription plans with usage limits, M-Pesa Daraja payment integration and a Platform Admin console.',
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'M-Pesa Daraja API',
      'Vite',
    ],
    image: null,
    liveUrl: 'https://dukaflow-weld.vercel.app/',
    githubUrl: 'https://github.com/owen133/dukaflow',
    featured: true,
  },
];

export default projects;
