export const defaultServiceHighlights = [
  {
    icon: 'layers',
    title: 'Custom Build',
    description: 'Clean & reliable',
  },
  {
    icon: 'database',
    title: 'Offline-First',
    description: 'Runs without internet',
  },
  {
    icon: 'cloud',
    title: 'Cloud Sync',
    description: 'Real-time backup',
  },
  {
    icon: 'shield',
    title: 'Reliability',
    description: 'Tested & production-ready',
  },
];

export const projects = [
  {
    id: 1,
    slug: 'stockwise',
    status: 'in-development',
    featured: true,
    title: 'Stockwise',
    description:
      'A point-of-sale and stock tracking app for busy retail stores. It rings up sales, scans barcodes, prints receipts, and keeps working even if the internet goes down.',
    highlights: [
      'Keep selling without internet: ring up sales and update stock counts offline',
      'Faster checkout: scan item barcodes and print customer receipts right away',
      'Track every peso: record customer credit, installment payments, and daily store expenses',
    ],
    serviceHighlights: [
      {
        icon: 'database',
        title: 'Offline-First',
        description: 'Zero-downtime sales',
      },
      {
        icon: 'cpu',
        title: 'Hardware Link',
        description: 'Barcode & receipt printers',
      },
      {
        icon: 'cloud',
        title: 'Cloud Sync',
        description: 'Real-time inventory backup',
      },
      {
        icon: 'shield',
        title: 'Audit Trail',
        description: 'Ledger & credit tracking',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'mobile',
    technologies: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'Firebase'],
    thumbnail: '/images/projects/stockwise-thumbnail.webp',
    images: [
      '/images/projects/stockwise-thumbnail.webp',
      '/images/projects/stockwise-view-2.webp',
    ],
    links: { github: null, demo: null },
    year: 2025,
  },
  {
    id: 2,
    slug: 'empower',
    status: 'completed',
    featured: true,
    title: 'E.M.P.O.W.E.R',
    description:
      'A simple bookkeeping app for field teams and small community businesses. It replaces paper notebooks with quick sales entry, expense tracking, and ready-to-share reports.',
    highlights: [
      'No more lost or messy paper ledgers and manual math mistakes',
      'Create clean PDF sales and balance reports in one tap',
      'Works in remote areas even when there is no internet signal',
    ],
    serviceHighlights: [
      {
        icon: 'smartphone',
        title: 'Digital Ledger',
        description: 'Replaces paper records',
      },
      {
        icon: 'file',
        title: 'Instant Reports',
        description: 'One-tap PDF export',
      },
      {
        icon: 'shield',
        title: 'Field Ready',
        description: '100% offline capability',
      },
      {
        icon: 'users',
        title: 'Easy Adoption',
        description: 'Zero learning curve for daily operations',
      },
    ],
    role: 'Project Lead & Full-Stack Developer',
    type: 'mobile',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Riverpod', 'PDF'],
    thumbnail: '/images/projects/empower-thumbnail.webp',
    images: [
      '/images/projects/empower-thumbnail.webp',
    ],
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 3,
    slug: 'feetracker',
    status: 'completed',
    featured: true,
    title: 'FeeTracker',
    description:
      'A fee collection and payment tracking system for schools and organizations. It replaces paper receipts and spreadsheets with digital payment records everyone can check.',
    highlights: [
      'Stops lost or missing payments with instant digital receipts',
      'Lets members check their own payment history and balance anytime on their phone',
      'Gives staff a live view of total collected fees and unpaid balances',
    ],
    serviceHighlights: [
      {
        icon: 'server',
        title: 'Dues Tracking',
        description: 'Replaces manual spreadsheets',
      },
      {
        icon: 'file',
        title: 'Digital Receipts',
        description: 'Instant payment verification',
      },
      {
        icon: 'database',
        title: 'Live Records',
        description: 'Real-time balance updates',
      },
      {
        icon: 'lock',
        title: 'Secure Access',
        description: 'Protected user and admin accounts',
      },
    ],
    role: 'Project Lead & Full-Stack Developer',
    type: 'mobile',
    technologies: ['.NET MAUI', 'C#', 'Django', 'MySQL', 'JWT'],
    thumbnail: '/images/projects/feetracker-thumbnail.webp',
    images: [
      '/images/projects/feetracker-thumbnail.webp',
    ],
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 4,
    slug: 'iot-climate-dashboard',
    status: 'completed',
    featured: false,
    title: 'IoT Climate Dashboard',
    description:
      'A live temperature and humidity monitor for storage rooms and work spaces. It watches sensors in real time and warns staff early if conditions become unsafe.',
    highlights: [
      'Spots sudden heat or humidity spikes before goods or equipment get damaged',
      'Saves sensor readings automatically so staff do not have to check by hand',
      'Shows easy-to-read daily charts to track room conditions over time',
    ],
    serviceHighlights: [
      {
        icon: 'zap',
        title: 'Live Telemetry',
        description: 'Real-time sensor streaming',
      },
      {
        icon: 'activity',
        title: 'Instant Alerts',
        description: 'Visual warnings for sudden changes',
      },
      {
        icon: 'cpu',
        title: 'Hardware Link',
        description: 'Direct sensor integration',
      },
      {
        icon: 'monitor',
        title: 'Clean Dashboard',
        description: 'Easy to read on any device',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'iot',
    technologies: ['JavaScript', 'Firebase', 'ESP32', 'HTML/CSS'],
    thumbnail: '/images/projects/iot-dashboard-thumbnail.webp',
    images: [
      '/images/projects/iot-dashboard-thumbnail.webp',
    ],
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 5,
    slug: 'cryptocompare',
    status: 'completed',
    featured: false,
    title: 'Cryptocurrency Forecasting and Prediction',
    description:
      'A price tracking and trend tool for investors and analysts. It turns past market prices into simple charts so users can compare coins and spot patterns quickly.',
    highlights: [
      'Tracks major coin prices automatically in one clean view',
      'Uses past price history to show where market trends may head next',
      'Side-by-side comparison charts make it easier to review options fast',
    ],
    serviceHighlights: [
      {
        icon: 'trending',
        title: 'Market Tracking',
        description: 'Automated currency data',
      },
      {
        icon: 'activity',
        title: 'Trend Models',
        description: 'Historical forecast curves',
      },
      {
        icon: 'cpu',
        title: 'Fast Pipeline',
        description: 'Clean data processing',
      },
      {
        icon: 'monitor',
        title: 'Visual Analytics',
        description: 'Clear comparison charts',
      },
    ],
    role: 'Developer',
    type: 'ml',
    technologies: ['Python', 'ARIMA', 'pandas', 'scikit-learn'],
    thumbnail: '/images/projects/cryptocompare-thumbnail.webp',
    images: [
      '/images/projects/cryptocompare-thumbnail.webp',
      '/images/projects/cryptocompare-thumbnail-2.webp'
    ],
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 6,
    slug: 'volleyboard-scoreboard',
    status: 'completed',
    featured: true,
    title: 'Volleyball Scoreboard',
    description:
      'A digital scoreboard system for sports events and local gyms. When the scorekeeper updates a point, every spectator screen updates right away over local Wi-Fi.',
    highlights: [
      'Crowd screens update instantly the moment the scorekeeper taps a point',
      'Simple buttons help volunteers run matches without scoring mistakes',
      'Runs on local venue Wi-Fi so it works reliably without public internet',
    ],
    serviceHighlights: [
      {
        icon: 'zap',
        title: 'Instant Sync',
        description: 'Zero-lag multi-screen updates',
      },
      {
        icon: 'monitor',
        title: 'Dual Display',
        description: 'Operator console + spectator TV',
      },
      {
        icon: 'database',
        title: 'Local Network',
        description: 'Works reliably without internet',
      },
      {
        icon: 'box',
        title: 'Quick Deploy',
        description: 'Ready to run in seconds',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'web',
    technologies: ['React', 'TypeScript', 'Fastify', 'Node.js', 'WebSockets', 'SQLite', 'Docker'],
    thumbnail: '/images/projects/volleyboard-thumbnail.webp',
    images: [
      '/images/projects/volleyboard-thumbnail.webp',
      '/images/projects/volleyboard-thumbnail-2.webp'
    ],
    links: {
      github: 'https://github.com/awenmirasol234/volleyboard-scoreboard',
      demo: null,
    },
    year: 2026,
  },
  {
    id: 7,
    slug: 'store-management-system',
    status: 'completed',
    featured: false,
    title: 'Store Management System',
    description:
      'A point-of-sale and inventory management system for Philippine retail stores, with product catalog management, stock tracking, customer credit, cashier shifts, reports, and receipt support.',
    highlights: [
      'Manage products, selling options, stock movements, suppliers, and barcodes',
      'Process sales with discounts, returns, custom amounts, and receipt numbering',
      'Support owner and cashier roles with PIN authentication and shift management',
      'Generate sales reports and export inventory data to CSV or Excel',
    ],
    serviceHighlights: [
      {
        icon: 'shopping-bag',
        title: 'Point of Sale',
        description: 'Fast checkout with cart, discounts, returns, and receipts',
      },
      {
        icon: 'package',
        title: 'Inventory Control',
        description: 'Track products, stock movements, images, and selling options',
      },
      {
        icon: 'users',
        title: 'Store Operations',
        description: 'Manage staff, shifts, customer credit, and cash drawers',
      },
      {
        icon: 'bar-chart',
        title: 'Reports & Export',
        description: 'View business metrics and export CSV or Excel files',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'web',
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'SQLite',
      'Vitest',
      'Docker',
    ],
    thumbnail: '/images/projects/store_management_system_1.webp',
    images: [
      '/images/projects/store_management_system_1.webp',
      '/images/projects/store_management_system_2.webp',
      '/images/projects/store_management_system_3.webp',
    ],
    links: {
      github: 'https://github.com/awenmirasol234/store-management-system',
      demo: null,
    },
    year: 2026,
  },
];

export function getProjectImages(project) {
  if (Array.isArray(project?.images) && project.images.length > 0) {
    return project.images;
  }
  return project?.thumbnail ? [project.thumbnail] : [];
}
