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
    featured: false,
    title: 'Stockwise',
    description:
      'An offline-first retail POS and inventory app for stores that need checkout and stock control when connectivity is unreliable. Built with Flutter, Riverpod, SQLite, and Firebase, it combines barcode scanning, receipt printing, credit tracking, cash sessions, and inventory reporting in one mobile workflow.',
    highlights: [
      'Keeps core sales and stock workflows available offline through local SQLite persistence',
      'Connects barcode scanning and thermal receipt printing to a mobile checkout flow',
      'Tracks customer credit, installment payments, cash fund sessions, and daily expenses',
      'Uses Riverpod for application state and Firebase for cloud backup and synchronization',
    ],
    serviceHighlights: [
      {
        icon: 'database',
        title: 'Local Persistence',
        description: 'SQLite-backed offline workflows',
      },
      {
        icon: 'cpu',
        title: 'Hardware Integration',
        description: 'Barcode and receipt printing',
      },
      {
        icon: 'cloud',
        title: 'Cloud Backup',
        description: 'Firebase synchronization',
      },
      {
        icon: 'shield',
        title: 'Financial Records',
        description: 'Credit, cash, and expense tracking',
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
      'An offline-first bookkeeping app for DSWD-SLP and other micro-entrepreneur field work. Built with Flutter, Riverpod, SQLite, and PDF reporting, it records sales, expenses, inventory, payables, and balance summaries without relying on a live connection.',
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
    ],
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 3,
    slug: 'feetracker',
    status: 'completed',
    featured: false,
    title: 'Organizational Fee Tracker',
    description:
      'A mobile fee collection system for schools and organizations. A .NET MAUI client connects to a Django/MySQL backend with JWT-protected accounts so members can review balances, payment history, and digital receipts while staff maintain collection records.',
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
    id: 4,
    slug: 'iot-climate-dashboard',
    status: 'completed',
    featured: false,
    title: 'IoT Climate Monitoring System',
    description:
      'A browser dashboard for monitoring temperature and humidity from ESP32 sensors. Firebase carries the telemetry to a JavaScript interface that shows current readings, comfort and status indicators, connection state, and historical trends.',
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
    id: 5,
    slug: 'cryptocompare',
    status: 'completed',
    featured: false,
    title: 'Cryptocurrency Forecasting and Prediction',
    description:
      'A multi-asset cryptocurrency dashboard for comparing price series and experimenting with historical forecasting. Python prepares the data with pandas and applies ARIMA and scikit-learn models before presenting parallel charts for multiple currencies.',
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
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 6,
    slug: 'volleyboard-scoreboard',
    status: 'completed',
    featured: false,
    title: 'Volleyball Scoreboard',
    description:
      'A local-network volleyball scoring system with a scorekeeper console and spectator display. The operator updates match state from the web interface while a Fastify/Node service broadcasts changes to connected screens and stores match data in SQLite.',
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
      github: null,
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
      'A local-first point-of-sale and inventory system for Philippine retail stores. It combines product and selling-option management, stock movements, checkout, customer credit, cashier operations, reports, and receipt support in a Docker-deployed web application.',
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
  return project?.thumbnail ? [project.thumbnail] : [];
}
