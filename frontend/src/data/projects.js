import { LINKS } from './links';

/**
 * Canonical project dataset for the portfolio.
 * All external URLs are read from data/links.js so every link lives in one place.
 */
export const PROJECTS = [
  {
    slug: 'washwear',
    title: 'WashWear',
    subtitle: 'Laundry and Clothing Rental Platform (Full Stack)',
    category: 'Full Stack Commerce',
    summary:
      'Responsive app for laundry booking and 1-5 day clothing rentals with email-OTP auth, Razorpay checkout, map address selection, and delivery tracking.',
    description:
      'A responsive full-stack web platform combining doorstep laundry scheduling and short-term clothing rentals. Built with passwordless email-OTP authentication, cart checkout, Razorpay payment processing with refundable rental deposits, map-powered address selection, item listing with admin moderation, real-time delivery tracking, user ratings, and complaint resolution workflows.',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Maps API'],
    features: [
      'Email-OTP authentication and role-based customer & admin workflows',
      'Cart checkout supporting scheduled laundry pickup and 1-5 day rentals',
      'Razorpay payment gateway with automated refundable security deposits',
      'Interactive Maps API address selection for accurate pickup and drop-off',
      'Admin listing approval, live delivery tracking, ratings, and complaint resolution',
    ],
    highlights: ['Razorpay + Refundable Deposits', 'Email-OTP Auth & Admin Approval'],
    imageKey: 'projects/washwear.webp',
    imagePlaceholderPath: 'portfolio/images/projects/washwear.webp',
    links: {
      github: LINKS.projects.washwear.github,
      liveDemo: LINKS.projects.washwear.liveDemo,
    },
    order: 1,
  },
  {
    slug: 'margdarshak',
    title: 'MARGDARSHAK',
    subtitle: 'Crowd-Sourced Live UPSRTC Bus Tracker ("Where is My Bus")',
    category: 'Geospatial Real-Time',
    summary:
      'Real-time crowd-sourced & scheduled UPSRTC bus tracker using Next.js, MapLibre GL JS, FastAPI WebSockets, PostGIS, Redis, and ST-DBSCAN.',
    description:
      'Delivers a split-screen "Where is My Train"-style experience for Uttar Pradesh State Road Transport Corporation (UPSRTC) buses on a zero-API-key geospatial stack. Pairs MapLibre GL JS + OpenFreeMap vector tiles with an async FastAPI WebSocket engine, PostgreSQL/PostGIS corridor linear referencing, OSRM routing/ETA, Redis 45s telemetry buffers, and an ST-DBSCAN worker that fuses passenger GPS pings.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'MapLibre GL JS',
      'FastAPI',
      'WebSockets',
      'PostgreSQL / PostGIS',
      'Redis',
      'ST-DBSCAN',
      'OSRM',
    ],
    features: [
      'Zero-API-key open-source stack with MapLibre GL JS and OpenFreeMap vector tiles',
      'Split-screen interactive bus map and vertical stop-by-stop route timeline',
      'ST-DBSCAN spatio-temporal clustering over Redis streams for live crowd-GPS fusion',
      'PostGIS spatial queries (ST_DWithin, ST_ClosestPoint) with Shapely STRtree fallback',
      'Wave ("Bus Roko"), 2 km wake-up alarm, and real-time crowd-status voting',
    ],
    highlights: ['Zero-API-Key Geospatial Stack', 'ST-DBSCAN + PostGIS + OSRM'],
    imageKey: 'projects/margdarshak.webp',
    imagePlaceholderPath: 'portfolio/images/projects/margdarshak.webp',
    links: {
      github: LINKS.projects.margdarshak.github,
      liveDemo: LINKS.projects.margdarshak.liveDemo,
    },
    order: 2,
  },
  {
    slug: 'visitor-pass-management',
    title: 'Visitor Pass Management System',
    subtitle: 'MERN Stack Digital Gatekeeping & Pass Platform',
    category: 'MERN Stack',
    summary:
      'Role-based MERN system digitizing visitor pre-registration, host approval, JWT-signed QR passes, live camera scanning, and PDF badge downloads.',
    description:
      'Replaces manual paper gate registers with a secure, role-based MERN workflow across four portals (Super Admin, Security Officer, Host Employee, Visitor). Features cryptographic JWT-signed QR passes to prevent tampering, live browser QR scanning via html5-qrcode, automated PDF visitor badges via pdfkit, check-in/out audit timelines, and Docker Compose support.',
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'QR / PDFKit', 'Docker'],
    features: [
      '4-Role RBAC (Super Admin, Security Guard, Host Employee, Visitor) with JWT & bcryptjs',
      'Tamper-proof cryptographic QR passes rendered with qrcode.react & scanned via html5-qrcode',
      'Instant PDF visitor badge generation (pdfkit) and printable security check-in/out logs',
      'Dynamic weekly traffic analytics charts and containerized Docker Compose deployment',
    ],
    highlights: ['4-Role RBAC + Cryptographic QR', 'PDF Badge Engine & Docker'],
    imageKey: 'projects/visitor-pass.webp',
    imagePlaceholderPath: 'portfolio/images/projects/visitor-pass.webp',
    links: {
      github: LINKS.projects['visitor-pass-management'].github,
      liveDemo: LINKS.projects['visitor-pass-management'].liveDemo,
    },
    order: 3,
  },
  {
    slug: 'federated-learning-dp-xai',
    title: 'Federated Learning with DP & XAI',
    subtitle: 'Privacy-Preserving Health Prediction on IoT Data',
    category: 'Privacy AI & Research',
    summary:
      'Privacy-preserving health risk prediction combining Federated Learning, Differential Privacy bounds, and Explainable AI on wearable IoT telemetry.',
    description:
      'Built for decentralized healthcare analytics on wearable IoT telemetry where sensitive patient vitals never leave edge nodes. Combines Federated Learning aggregation with formal Differential Privacy noise calibration to thwart inference attacks, paired with Explainable AI (XAI) attributions for transparent clinical decision support.',
    techStack: ['Python', 'Federated Learning', 'Differential Privacy', 'Explainable AI', 'IoT Telemetry'],
    features: [
      'Decentralized Federated Learning keeping raw wearable health logs on edge clients',
      'Differential Privacy gradient perturbation protecting against data reconstruction',
      'Explainable AI (XAI) feature attributions clarifying health risk predictions',
      'Published benchmark model available via official Kaggle DOI reference',
    ],
    highlights: ['Kaggle Published Model (DOI)', 'Privacy-Utility + XAI Interpretability'],
    imageKey: 'projects/fl-dp-xai.webp',
    imagePlaceholderPath: 'portfolio/images/projects/fl-dp-xai.webp',
    links: {
      github: LINKS.projects['federated-learning-dp-xai'].github,
      liveDemo: LINKS.projects['federated-learning-dp-xai'].liveDemo,
      secondaryLabel: 'Kaggle Model',
      secondaryUrl: LINKS.projects['federated-learning-dp-xai'].kaggle,
    },
    order: 4,
  },
];

export function hydrateProjectsWithLinks(projects = []) {
  return projects.map((project) => {
    const slugLinks = LINKS.projects[project.slug] || {};
    return {
      ...project,
      links: {
        ...project.links,
        github: slugLinks.github ?? project.links?.github ?? 'REPLACE_ME',
        liveDemo: slugLinks.liveDemo ?? project.links?.liveDemo ?? 'REPLACE_ME',
        secondaryLabel: project.links?.secondaryLabel || (slugLinks.kaggle ? 'Kaggle Model' : ''),
        secondaryUrl: slugLinks.kaggle ?? project.links?.secondaryUrl ?? '',
      },
    };
  });
}
