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
      'Retail POS and inventory app built for high-traffic stores. Rings up sales, scans barcodes, prints thermal receipts, and works 100% offline so your store never stops.',
    highlights: [
      'Zero downtime: rings up sales and manages stock without internet connection',
      'Fast checkout: instant barcode scanning, cash sessions, and thermal receipts',
      'Complete visibility: tracks customer credit, installments, and daily store expenses',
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
      'Mobile bookkeeping app built for field operations. Replaces messy paper ledgers with one-tap sales entry, expense tracking, and instant financial reports.',
    highlights: [
      'Eliminates paper records and calculation errors for field workers',
      'Generates professional PDF balance sheets and sales summaries in one tap',
      'Works anywhere with zero internet connectivity required',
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
      'Automated dues collection and payment verification system. Replaces lost paper receipts and spreadsheets with instant digital proof of payment.',
    highlights: [
      'Stops lost payments with automated digital receipts and verification',
      'Gives users instant mobile access to their complete payment records',
      'Live administrative dashboard tracking collected funds and balances',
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
      'Real-time environment monitoring system. Streams sensor readings to a visual dashboard to alert managers of temperature and humidity changes immediately.',
    highlights: [
      'Live visual alerts before environmental shifts damage sensitive spaces',
      'Automated sensor data streaming directly to the cloud',
      'Clear trend analytics tracking daily climate patterns',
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
      'Market trend dashboard that turns historical price data into clear forecasts and comparison charts, making complex trends easy to read.',
    highlights: [
      'Automated price tracking across major currencies without clutter',
      'Statistical forecasting models to project market trends',
      'Clean side-by-side comparison charts for fast decision-making',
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
      'Turnkey digital scoreboard and match system. Syncs scorekeeper controls with spectator displays instantly over local Wi-Fi with zero lag.',
    highlights: [
      'Sub-5ms sync: spectator displays update immediately with each point scored',
      'Simple controller interface designed for rapid, error-free scoring',
      'Runs locally on venue Wi-Fi with zero dependence on public internet',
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
];

/**
 * Returns the normalized array of image paths for a project, falling back to its thumbnail.
 */
export function getProjectImages(project) {
  if (Array.isArray(project?.images) && project.images.length > 0) {
    return project.images;
  }
  return project?.thumbnail ? [project.thumbnail] : [];
}
