const projects = [
  {
    id: 1,
    title: 'Velora Resort',
    category: 'Hospitality & Booking',
    description:
      'A resort booking platform designed to simplify reservations and management. Guests can explore accommodation and make bookings, while administrators manage reservations and M-Pesa payments.',
    problem:
      'Manual reservation processes can make it difficult to manage bookings and payments efficiently.',
    solution:
      'A centralized booking experience with reservation validation, M-Pesa STK Push and an administration dashboard.',
    highlights: [
      'Online room reservations',
      'Booking validation',
      'M-Pesa STK Push',
      'Administration dashboard',
    ],
    technologies: ['React', 'JavaScript', 'PHP', 'MySQL', 'Daraja API'],
    image: '/images/velora-resort.jpg',
    liveUrl: 'https://veloraresort.kesug.com/',
    githubUrl: '',
    caseStudyUrl: '/projects/velora',
    featured: true,
  },
  {
    id: 2,
    title: 'NOVA Store',
    category: 'E-Commerce & Online Retail',
    description:
      'A full-stack online shopping platform that brings product discovery, shopping, payments and order management into one experience.',
    problem:
      'Online retailers need a reliable way to manage products, customers, inventory, orders and payments.',
    solution:
      'An integrated e-commerce system with customer accounts, inventory management, checkout, M-Pesa payments and sales analytics.',
    highlights: [
      'Customer authentication',
      'Product and inventory management',
      'Shopping cart and checkout',
      'M-Pesa payments',
      'Order tracking and reviews',
      'Sales analytics dashboard',
    ],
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
    caseStudyUrl: '/projects/nova-store',
    featured: true,
  },
  {
    id: 3,
    title: 'DukaFlow',
    category: 'Business Management SaaS',
    description:
      'A multi-business management platform designed to help retailers organize daily operations, monitor performance and manage their teams from one place.',
    problem:
      'Managing sales, stock, expenses, suppliers and business performance across separate tools makes daily operations harder.',
    solution:
      'A centralized business management platform with inventory tracking, sales reporting, team permissions and subscription management.',
    highlights: [
      'Sales and inventory management',
      'Customer and supplier records',
      'Expense tracking and reports',
      'Team roles and permissions',
      'Subscription plans',
      'M-Pesa payment integration',
    ],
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
    caseStudyUrl: '/projects/dukaflow',
    featured: true,
  },
  {
    id: 4,
    title: 'BookEase',
    category: 'Appointment Management SaaS',
    description:
      'A full-stack appointment management platform built for salons, barbershops and spas to manage bookings, services, staff and customers.',
    problem:
      'Small beauty and wellness businesses often rely on manual booking processes, making scheduling and customer management difficult.',
    solution:
      'A centralized appointment management system with business workspaces, staff management, customer records and subscription features.',
    highlights: [
      'Appointment scheduling and management',
      'Service and staff management',
      'Customer management',
      'Business profiles and settings',
      'Subscription management',
      'Role-based access control',
      'Responsive dashboard',
    ],
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'Vite',
    ],
    image: '/images/bookease.webp',
    liveUrl: 'https://bookease-blond.vercel.app/',
    githubUrl: 'https://github.com/owen133/bookease',
    caseStudyUrl: '/projects/bookease',
    featured: true,
  },
];

export default projects;
