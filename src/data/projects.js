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
    slug: 'cryptocompare',
    status: 'completed',
    featured: false,
    title: 'Cryptocurrency Forecasting and Prediction',
    description:
      'A dashboard for comparing the prices of different cryptocurrencies and viewing possible future price changes. It puts market history and forecast charts in one place so users can review the information more easily.',
    highlights: [
      'Collects and prepares market series for multiple currencies in one monitoring view',
      'Uses historical data preparation with pandas and forecasting models including ARIMA',
      'Presents observed and forecast curves side by side for visual model inspection',
      'Combines data processing and visual analytics into a presentation-ready dashboard',
    ],
    serviceHighlights: [
      {
        icon: 'trending',
        title: 'Market Tracking',
        description: 'Multi-asset price monitoring',
      },
      {
        icon: 'activity',
        title: 'Forecast Models',
        description: 'ARIMA-based historical curves',
      },
      {
        icon: 'cpu',
        title: 'Data Pipeline',
        description: 'Python and pandas processing',
      },
      {
        icon: 'monitor',
        title: 'Visual Analytics',
        description: 'Side-by-side comparison charts',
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
    links: {
      github: 'https://github.com/awenmirasol234/cryptocurrency-forecasting-and-prediction.git',
      demo: null,
    },
    year: 2024,
  },
  {
    id: 2,
    slug: 'feetracker',
    status: 'completed',
    featured: false,
    title: 'Organizational Fee Tracker',
    description:
      'A mobile app for schools and organizations to track member fees, payments, balances, and receipts. It replaces paper records and spreadsheets, so staff can find payment details and members can see what they owe.',
    highlights: [
      'Replaces paper receipts and spreadsheet reconciliation with persisted payment records',
      'Provides account creation, OTP verification, login, password reset, and payment history flows',
      'Uses JWT-protected access between the .NET MAUI client and Django API',
      'Surfaces member balances and collection status from MySQL-backed records',
    ],
    serviceHighlights: [
      {
        icon: 'server',
        title: 'Dues Ledger',
        description: 'Centralized fee and balance records',
      },
      {
        icon: 'file',
        title: 'Payment History',
        description: 'Digital transaction records',
      },
      {
        icon: 'lock',
        title: 'API Authentication',
        description: 'JWT-protected account access',
      },
      {
        icon: 'smartphone',
        title: 'Mobile Client',
        description: '.NET MAUI member workflows',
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
    id: 3,
    slug: 'iot-climate-dashboard',
    status: 'completed',
    featured: false,
    title: 'IoT Climate Monitoring System',
    description:
      'A dashboard for checking temperature and humidity from connected sensors. It shows live readings, warnings, connection status, and past changes, so teams can notice problems sooner.',
    highlights: [
      'Connects ESP32 sensor readings to Firebase for telemetry storage and delivery',
      'Displays temperature, humidity, heat index, comfort, and connection state in one dashboard',
      'Turns readings into historical charts so environmental changes can be reviewed over time',
      'Uses a browser-based HTML/CSS/JavaScript interface for lightweight monitoring',
    ],
    serviceHighlights: [
      {
        icon: 'zap',
        title: 'Live Telemetry',
        description: 'Firebase-backed sensor readings',
      },
      {
        icon: 'cpu',
        title: 'Sensor Integration',
        description: 'ESP32 hardware connection',
      },
      {
        icon: 'activity',
        title: 'Status Monitoring',
        description: 'Comfort and threshold indicators',
      },
      {
        icon: 'monitor',
        title: 'Trend Dashboard',
        description: 'Current readings and history charts',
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
    id: 4,
    slug: 'empower',
    status: 'completed',
    featured: true,
    capstone: true,
    title: 'E.M.P.O.W.E.R',
    description:
      'A bookkeeping app for small business owners who work in the field. It records sales, costs, stock, debts, and totals without internet, and creates reports instead of paper ledgers. The name stands for Enhancing Micro-entrepreneurs\' Proficiency in Organizing and Wise Earnings Recording.',
    highlights: [
      'Replaces paper ledgers with structured sales, expense, inventory, and payable records',
      'Uses SQLite local persistence so field users can continue recording transactions in low-connectivity areas',
      'Uses Riverpod to organize application state and Flutter/Dart for the mobile interface',
      'Generates shareable PDF reports and was field-tested with DSWD-SLP beneficiaries',
    ],
    serviceHighlights: [
      {
        icon: 'smartphone',
        title: 'Digital Ledger',
        description: 'Structured sales and expense records',
      },
      {
        icon: 'file',
        title: 'PDF Reporting',
        description: 'Shareable financial summaries',
      },
      {
        icon: 'database',
        title: 'Offline Database',
        description: 'SQLite persistence in the field',
      },
      {
        icon: 'users',
        title: 'Field Workflow',
        description: 'Designed around micro-enterprise tasks',
      },
    ],
    role: 'Project Lead & Full-Stack Developer',
    type: 'mobile',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Riverpod', 'PDF'],
    thumbnail: '/images/projects/empower-thumbnail.webp',
    images: [
      '/images/projects/empower-thumbnail.webp',
      '/images/projects/empower-thumbnail-1.webp',
      '/images/projects/empower-thumbnail-2.webp',
      '/images/projects/empower-thumbnail-3.webp',
      '/images/projects/empower-thumbnail-4.webp',
      '/images/projects/empower-thumbnail-5.webp',
      '/images/projects/empower-thumbnail-6.webp',
      '/images/projects/empower-thumbnail-7.webp',
    ],
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 5,
    slug: 'volleyboard-scoreboard',
    status: 'completed',
    featured: false,
    title: 'Volleyball Scoreboard',
    description:
      'A volleyball scoring system for local events. One person updates the score, and spectators see the changes on another screen right away, even without internet.',
    highlights: [
      'Uses React and TypeScript for a focused operator interface designed for live match operation',
      'Uses WebSockets to synchronize score and set state between the operator console and spectator display',
      'Combines a Fastify/Node backend with SQLite for a compact local venue deployment',
      'Uses Docker to package the system for repeatable event setup',
    ],
    serviceHighlights: [
      {
        icon: 'zap',
        title: 'WebSocket Sync',
        description: 'Live score updates across screens',
      },
      {
        icon: 'monitor',
        title: 'Dual Display',
        description: 'Operator console and spectator screen',
      },
      {
        icon: 'database',
        title: 'Local Deployment',
        description: 'SQLite and venue Wi-Fi',
      },
      {
        icon: 'box',
        title: 'Event Ready',
        description: 'Dockerized setup',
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
      github: 'https://github.com/awenmirasol234/volleyboard-scoreboard.git',
      demo: null,
    },
    year: 2026,
  },
  {
    id: 6,
    slug: 'retail-management-system',
    status: 'completed',
    featured: true,
    title: 'Retail Management System',
    description:
      'A store system for managing sales, stock, customer credit, cashiers, receipts, and reports. It keeps daily records in one place and continues working when the internet is unreliable.',
    highlights: [
      'Separates domain rules, application use cases, SQLite adapters, and HTTP/UI layers behind explicit module boundaries',
      'Stores Philippine-peso values and inventory quantities as scaled integers, with immutable sale snapshots for historical accuracy',
      'Processes checkout, inventory deductions, returns, and cash movements inside transaction-scoped workflows',
      'Ships with Docker Compose, an Nginx reverse proxy, persistent SQLite storage, Vitest suites, and GitHub Actions image builds',
    ],
    serviceHighlights: [
      {
        icon: 'shopping-bag',
        title: 'Point of Sale',
        description: 'Checkout, discounts, returns, and receipt sequencing',
      },
      {
        icon: 'package',
        title: 'Inventory Control',
        description: 'Stock movements, suppliers, barcodes, and selling options',
      },
      {
        icon: 'users',
        title: 'Store Operations',
        description: 'PIN auth, roles, shifts, credit, and cash drawers',
      },
      {
        icon: 'box',
        title: 'Deployment & QA',
        description: 'Docker Compose, Vitest, and CI builds',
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
      'Docker Compose',
      'Nginx',
      'GitHub Actions',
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
  if (project?.thumbnail) {
    return [project.thumbnail];
  }
  return [];
}
