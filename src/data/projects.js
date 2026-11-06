export const projects = [
  {
    id: 1,
    slug: 'stockwise',
    status: 'in-development',
    featured: true,
    title: 'Stockwise',
    description:
      'Offline-first Flutter POS inventory system barcode scanning, multi-unit pricing, sales returns, credit tracking, expense logging, thermal receipt printing.',
    highlights: [
      'Works fully offline SQLite; sync-ready via Firebase',
      'Barcode scanning, multi-unit pricing, stock rollback',
      'Credit instalments, cash sessions, ESC/POS printing',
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
      'Mobile bookkeeping app DSWD-SLP beneficiaries: sales, expenses, inventory, payables, automated PDF reports on local SQLite database.',
    highlights: [
      'Shipped DSWD Field Office 7 beneficiaries',
      'Offline-first architecture low-connectivity areas',
      'Trained staff and users on adoption',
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
      'Environmental monitoring dashboard IoT sensor data animated gauges, trends, comfort analytics.',
    highlights: [
      'Live Firebase RTDB updates ESP32 sensors',
      'Trend detection comfort analytics',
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
      'Cryptocurrency monitor AI-assisted forecasts historical trend analysis major coins.',
    highlights: [
      'ARIMA-based price predictions',
      'Live data 7 major cryptocurrencies',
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
      'A LAN-only live volleyball scoreboard and match management system providing real-time WebSocket synchronization between an operator console and a spectator TV display.',
    highlights: [
      'Real-time WebSocket synchronization with automatic reconnect and HTTP polling fallback',
      'Dual-surface architecture separating operator console and fullscreen TV feed',
      'Configurable rally-point scoring engine (best-of-3 / best-of-5) with offline SQLite persistence',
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
]

/** Default project display order following id. */
export function getSortedProjects() {
  return [...projects].sort((a, b) => a.id - b.id)
}
