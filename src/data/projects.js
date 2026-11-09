export const defaultServiceHighlights = [
  {
    icon: 'layers',
    title: 'Architecture',
    description: 'Clean & modular design',
  },
  {
    icon: 'database',
    title: 'Offline-First',
    description: 'Local sync persistence',
  },
  {
    icon: 'cloud',
    title: 'Cloud & API',
    description: 'Real-time telemetry',
  },
  {
    icon: 'shield',
    title: 'Production',
    description: 'Hardened & reliable',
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
      'Offline-first Flutter POS and inventory system with barcode scanning, multi-unit pricing, sales returns, credit tracking, expense logging, and thermal receipt printing.',
    highlights: [
      'Works fully offline on SQLite; sync-ready via Firebase',
      'Barcode scanning, multi-unit pricing, and stock rollback',
      'Credit instalments, cash sessions, and ESC/POS printing',
    ],
    serviceHighlights: [
      {
        icon: 'database',
        title: 'Offline Engine',
        description: 'SQLite local storage',
      },
      {
        icon: 'cpu',
        title: 'Hardware Link',
        description: 'ESC/POS & barcode scan',
      },
      {
        icon: 'cloud',
        title: 'Cloud Sync',
        description: 'Firebase real-time sync',
      },
      {
        icon: 'shield',
        title: 'Audit Controls',
        description: 'Ledger & rollbacks',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'mobile',
    technologies: ['Flutter', 'Dart', 'Riverpod', 'SQLite', 'Firebase'],
    thumbnail: '/images/projects/stockwise-thumbnail.webp',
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
      'Mobile bookkeeping app for DSWD-SLP beneficiaries, covering sales, expenses, inventory, payables, and automated PDF reports on a local SQLite database.',
    highlights: [
      'Shipped to DSWD Field Office 7 beneficiaries',
      'Offline-first architecture for low-connectivity areas',
      'Trained staff and users on adoption',
    ],
    serviceHighlights: [
      {
        icon: 'smartphone',
        title: 'Field-Ready',
        description: 'Zero-connectivity ops',
      },
      {
        icon: 'file',
        title: 'Report Engine',
        description: 'Automated PDF export',
      },
      {
        icon: 'users',
        title: 'Staff Onboarding',
        description: 'Trained DSWD workers',
      },
      {
        icon: 'shield',
        title: 'Data Integrity',
        description: 'Local ledger safety',
      },
    ],
    role: 'Project Manager & Full-Stack Developer',
    type: 'mobile',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Riverpod', 'PDF'],
    thumbnail: '/images/projects/empower-thumbnail.webp',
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
      'Cross-platform app for organizational fee payments, digital receipts, and payment history with JWT authentication.',
    highlights: [
      '.NET MAUI client + Django REST API',
      'JWT-secured receipts and payment history',
      'Led architecture, delivery, and server deployment',
    ],
    serviceHighlights: [
      {
        icon: 'server',
        title: 'REST Architecture',
        description: 'Django backend + MAUI',
      },
      {
        icon: 'lock',
        title: 'Secure Auth',
        description: 'JWT token security',
      },
      {
        icon: 'database',
        title: 'Relational DB',
        description: 'MySQL fee accounts',
      },
      {
        icon: 'file',
        title: 'Receipt Engine',
        description: 'Instant digital verification',
      },
    ],
    role: 'Project Lead & Full-Stack Developer',
    type: 'mobile',
    technologies: ['.NET MAUI', 'C#', 'Django', 'MySQL', 'JWT'],
    thumbnail: '/images/projects/feetracker-thumbnail.webp',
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
      'Environmental monitoring dashboard with IoT sensor data, animated gauges, trend detection, and comfort analytics.',
    highlights: [
      'Live Firebase RTDB updates from ESP32 sensors',
      'Trend detection with comfort analytics',
    ],
    serviceHighlights: [
      {
        icon: 'cpu',
        title: 'Sensor Pipeline',
        description: 'ESP32 microcontrollers',
      },
      {
        icon: 'zap',
        title: 'Live Telemetry',
        description: 'Firebase RTDB stream',
      },
      {
        icon: 'activity',
        title: 'Trend Detection',
        description: 'Comfort index models',
      },
      {
        icon: 'monitor',
        title: 'Responsive UI',
        description: 'Dynamic gauges & alerts',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'iot',
    technologies: ['JavaScript', 'Firebase', 'ESP32', 'HTML/CSS'],
    thumbnail: '/images/projects/iot-dashboard-thumbnail.webp',
    links: { github: null, demo: null },
    year: 2024,
  },
  {
    id: 5,
    slug: 'cryptocompare',
    status: 'completed',
    featured: false,
    title: 'CryptoCompare',
    description:
      'Cryptocurrency monitor with AI-assisted forecasts and historical trend analysis for major coins.',
    highlights: [
      'ARIMA-based price predictions',
      'Live data for 7 major cryptocurrencies',
    ],
    serviceHighlights: [
      {
        icon: 'trending',
        title: 'Predictive AI',
        description: 'ARIMA price forecasts',
      },
      {
        icon: 'database',
        title: 'Time Series DB',
        description: '7-coin historic trends',
      },
      {
        icon: 'cpu',
        title: 'Data Pipeline',
        description: 'Pandas & scikit-learn',
      },
      {
        icon: 'activity',
        title: 'Visual Analytics',
        description: 'Interactive analytics',
      },
    ],
    role: 'Developer',
    type: 'ml',
    technologies: ['Python', 'ARIMA', 'pandas', 'scikit-learn'],
    thumbnail: '/images/projects/cryptocompare-thumbnail.webp',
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
      'Live LAN volleyball scoreboard and match system with real-time WebSocket sync across operator console and spectator TV displays.',
    highlights: [
      'Real-time WebSocket sync with auto-reconnect fallback',
      'Dual-surface operator console and fullscreen TV feed',
      'Rally-point scoring engine with offline SQLite storage',
    ],
    serviceHighlights: [
      {
        icon: 'zap',
        title: 'WebSocket Sync',
        description: 'Sub-5ms broadcast',
      },
      {
        icon: 'monitor',
        title: 'Dual Surface',
        description: 'Console & TV feeds',
      },
      {
        icon: 'database',
        title: 'LAN Storage',
        description: 'Offline SQLite matches',
      },
      {
        icon: 'box',
        title: 'Turnkey Deploy',
        description: 'Docker containerized',
      },
    ],
    role: 'Full-Stack Developer',
    type: 'web',
    technologies: ['React', 'TypeScript', 'Fastify', 'Node.js', 'WebSockets', 'SQLite', 'Docker'],
    thumbnail: '/images/projects/volleyboard-thumbnail.webp',
    links: {
      github: 'https://github.com/awenmirasol234/volleyboard-scoreboard',
      demo: null,
    },
    year: 2026,
  }
];
