import { LINKS } from './links';

export const PROFILE = {
  firstName: 'Anurag',
  lastName: 'Singh',
  fullName: 'Anurag Singh',
  initials: 'AS',
  title: 'Software Engineer | Full Stack Developer',
  location: 'Lakhna, Etawah, Uttar Pradesh, India',
  phone: '9837101838',
  email: 'anuragkushwaha2207@outlook.com',
  tagline: 'Building Smart, Secure Software',
  heroIntro:
    'B.Tech CSE undergraduate (Class of 2028) focused on building scalable full-stack web applications, interactive 3D websites, and privacy-preserving AI systems. I combine clean UI/UX design in Figma with modern web engineering to turn ideas into smooth, user-centric products. IEEE-published researcher passionate about AI, IoT, and creative web experiences.',
  aboutSummary:
    'Solid foundation in Data Structures, Algorithms, OOP and System Design. Hands-on with JavaScript, React, Node.js, MongoDB and Firebase, plus an IEEE research paper on differential privacy.',
  languagesSpoken: [
    { language: 'Hindi', proficiency: 'Professional' },
    { language: 'English', proficiency: 'Limited' },
  ],
  internshipAvailability: 'Open to Summer 2027 Software Engineering Internship (Salesforce)',
};

export const STATS = [
  { value: '650+', label: 'LeetCode Problems' },
  { value: '300+', label: 'Day Streak' },
  { value: '3+', label: 'Major Projects' },
  { value: '2', label: 'Research Publications' },
  { value: '2', label: 'Internships' },
  { value: '7', label: 'Certifications' },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Polyglot problem solving & web core',
    proficiency: 92,
    iconName: 'Code2',
    skills: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C', 'SQL', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & DB',
    subtitle: 'Full-stack production apps & cloud data',
    proficiency: 90,
    iconName: 'Layers',
    skills: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'MongoDB', 'Firebase (Firestore, Hosting)'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    subtitle: 'Algorithmic depth & architecture',
    proficiency: 94,
    iconName: 'Cpu',
    skills: ['DSA', 'OOP', 'System Design'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Automation, design & IT operations',
    proficiency: 88,
    iconName: 'Wrench',
    skills: ['N8N', 'Git', 'GitHub', 'Figma', 'Prompt Engineering', 'Zoho ManageEngine'],
  },
];

export const EXPERIENCES = [
  {
    id: 'javics',
    role: 'Software Engineer Intern (Part-time)',
    company: 'Javics Automation and Decoration Pvt. Ltd., Kanpur',
    context: 'Start-up at PSIT-SIF Incubation Center',
    period: 'Nov 2026 – Jan 2027',
    badge: 'Current / Recent',
    points: [
      'Developing web and mobile applications for IoT and Edge AI solutions: application-device-cloud connectivity, testing and user manuals.',
    ],
    tags: ['IoT', 'Edge AI', 'Web & Mobile Apps', 'Cloud Connectivity'],
  },
  {
    id: 'oasis',
    role: 'Web Development and Designing Intern',
    company: 'Oasis Infobyte (AICTE OIB-SIP)',
    context: 'Virtual Engineering Internship',
    period: 'Nov 2026 – Dec 2026',
    badge: 'Star Performer',
    points: [
      'Named Star Performer; received a letter of recommendation for technical skills, problem solving and timeliness.',
    ],
    tags: ['Frontend UI', 'Responsive Design', 'Star Performer', 'LOR Awarded'],
  },
];

export const EDUCATION = [
  {
    id: 'psit',
    degree: 'B.Tech Computer Science',
    institution: 'Pranveer Singh Institute of Technology (PSIT), Kanpur',
    period: 'Sep 2024 – Jun 2028 (Expected)',
    detail: 'Class of 2028 • Focus on Algorithms, Full Stack Engineering & Privacy-Preserving AI',
  },
  {
    id: 'janta-college',
    degree: '12th Standard',
    institution: 'Janta College, Bakewar (Etawah)',
    period: 'May 2021 – Jul 2022',
    detail: 'Higher Secondary Education',
  },
];

export const PUBLICATIONS = [
  {
    id: 'mpcon-2026',
    title: 'Differential Privacy for Medical Data Analysis',
    venue: '2026 IEEE Madhya Pradesh Section Conference (MPCON)',
    type: 'IEEE Conference Paper',
    doiLabel: 'DOI: 10.1109/MPCON69668.2026.11508248',
    url: LINKS.publications.mpcon2026,
    summary:
      'Explores formal differential privacy mechanisms applied to sensitive clinical datasets, balancing analytical utility with mathematically bounded privacy leakage.',
  },
  {
    id: 'wearable-iot-dp',
    title: 'Differential Privacy Mechanism for Wearable IoT-Based Health Risk Prediction',
    venue: 'Wearable IoT & Privacy-Preserving AI Research',
    type: 'Research Publication',
    doiLabel: 'Wearable IoT Health Privacy',
    url: LINKS.publications.wearableIot,
    summary:
      'Designs noise-calibrated differential privacy protections for continuous wearable health telemetry to enable accurate risk prediction without exposing patient biomarkers.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'leetcode-streak',
    title: 'LeetCode 650+ Problems',
    metric: '300+ Day Streak • 12 Badges',
    description:
      'Solved 650+ algorithmic problems on LeetCode while maintaining a 300+ day coding streak and earning 12 achievement badges.',
    iconName: 'Trophy',
    url: LINKS.social.leetcode,
    ctaLabel: 'View LeetCode Profile',
  },
  {
    id: 'tudedude',
    title: 'Top 10 Finalist – Tudedude Buildathon',
    metric: 'National Top 10',
    description:
      'Selected among the Top 10 finalist teams for engineering an end-to-end functional product under competitive buildathon constraints.',
    iconName: 'Award',
    url: LINKS.achievements.buildathon,
    ctaLabel: 'View Credential',
  },
  {
    id: 'hackshift',
    title: 'Participant – HackShift (Cmd+Shift+Create 2026)',
    metric: 'IIIT Delhi • 24-Hour Hackathon',
    description:
      'Collaborated in a high-intensity 24-hour product engineering sprint hosted by IIIT Delhi to ship a working prototype from concept to pitch.',
    iconName: 'Zap',
    url: LINKS.achievements.hackshift,
    ctaLabel: 'View Certificate',
  },
  {
    id: 'gfg-dsa',
    title: 'GeeksforGeeks 100+ DSA & 160-Day Track',
    metric: '160 Days Problem Solving',
    description:
      'Solved 100+ DSA problems on GeeksforGeeks and completed the 160 Days of Problem Solving coding challenge.',
    iconName: 'Code2',
    url: LINKS.certifications.gfg160Days,
    ctaLabel: 'View GfG Certificate',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'oci-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Architect Associate',
    issuer: 'Oracle',
    imageKey: 'certificates/oci-2025.png',
    url: LINKS.certifications.oci2025,
  },
  {
    id: 'ibm-ml',
    title: 'Machine Learning with Python',
    issuer: 'IBM',
    imageKey: 'certificates/ibm-ml.png',
    url: LINKS.certifications.ibmMl,
  },
  {
    id: 'google-ai',
    title: 'AI Fundamentals',
    issuer: 'Google',
    imageKey: 'certificates/google-ai.png',
    url: LINKS.certifications.googleAi,
  },
  {
    id: 'pw-java-dsa',
    title: 'Decode Java + DSA',
    issuer: 'PW Skills',
    imageKey: 'certificates/pw-java-dsa.png',
    url: LINKS.certifications.pwJavaDsa,
  },
  {
    id: 'hackerrank-fe',
    title: 'Frontend Developer',
    issuer: 'HackerRank',
    imageKey: 'certificates/hackerrank-frontend.png',
    url: LINKS.certifications.hackerRankFrontend,
  },
  {
    id: 'zoho-gfg',
    title: 'Zoho ManageEngine',
    issuer: 'GeeksforGeeks (GfG)',
    imageKey: 'certificates/zoho-gfg.png',
    url: LINKS.certifications.zohoGfg,
  },
  {
    id: 'ibm-prompt-eng',
    title: 'Prompt Engineering for Everyone',
    issuer: 'Cognitive Class (IBM Skills Network)',
    imageKey: 'certificates/ibm-prompt-engineering.jpg',
    url: LINKS.certifications.ibmPromptEngineering,
  },
];
