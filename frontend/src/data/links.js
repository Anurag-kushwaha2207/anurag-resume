/**
 * Central links registry for Anurag Singh's portfolio.
 * Replace any "REPLACE_ME" value with the live URL when ready.
 * Buttons bound to "REPLACE_ME" automatically render disabled with a
 * "Link coming soon" tooltip.
 */
export const LINKS = {
  social: {
    github: 'https://github.com/Anurag-kushwaha2207',
    linkedin: 'https://www.linkedin.com/in/anurag-singh-393521245/',
    leetcode: 'https://leetcode.com/u/AnuragKushwaha2207',
    instagram: 'https://www.instagram.com/Anuragkushwaha2207',
    twitter: 'https://x.com/anuragkush2207',
    youtube: 'https://www.youtube.com/@AnuragTalkies',
    scholar: 'https://scholar.google.com/citations?hl=en&user=-fbByAcAAAAJ',
    whatsapp: 'https://wa.me/919837101838',
    geeksforgeeks: 'REPLACE_ME',
    email: 'mailto:anuragkushwaha2207@outlook.com',
    phone: 'tel:+919837101838',
  },
  resume: {
    cv: 'https://docs.google.com/document/d/1tatuISyPauUdIJM6e038Kub0Ue_ayQkspWmyBime2uY/edit?usp=sharing',
  },
  projects: {
    washwear: {
      github: 'REPLACE_ME',
      liveDemo: 'https://laundryservices-b99f1.web.app',
    },
    margdarshak: {
      github: 'https://github.com/Anurag-kushwaha2207/MARGDARSHAK',
      liveDemo: 'REPLACE_ME',
    },
    'visitor-pass-management': {
      github: 'https://github.com/Anurag-kushwaha2207/Visitor_App',
      liveDemo: 'https://visitor-app-2207.web.app',
    },
    'federated-learning-dp-xai': {
      github: 'https://github.com/Anurag-kushwaha2207/Explainable_Ai_With_Federeted_Learning-Diffrential_Privacy',
      liveDemo: 'https://kaggle.com/m/744851',
      kaggle: 'https://kaggle.com/m/744851',
    },
  },
  publications: {
    mpcon2026: 'https://doi.org/10.1109/MPCON69668.2026.11508248',
    wearableIot: 'REPLACE_ME',
  },
  achievements: {
    buildathon: '/certificates/tudedude-buildathon.jpg',
    hackshift: '/certificates/hackshift-iiit-delhi.pdf',
  },
  certifications: {
    oci2025: '/certificates/oci-2025.jpg',
    ibmMl: 'https://coursera.org/verify/AJOHOAL3G9VP',
    googleAi: 'https://coursera.org/verify/CHN5SYRA25JM',
    pwJavaDsa: 'https://pwskills.com/learn/certificate/7325d4d7-7716-406b-b600-8c29b376c413',
    hackerRankFrontend: 'https://hackerrank.com/certificates/iframe/fb75ea383df4',
    zohoGfg: 'https://media.geeksforgeeks.org/courses/certificates/89c5a884e4e64487903150430b0dce83.pdf',
    ibmPromptEngineering: 'https://courses.cognitiveclass.ai/certificates/0afeb72900194ef38f2153942bf28919',
    gfg160Days: 'https://geeksforgeeks.org/certificate/89c5a884e4e64487903150430b0dce83',
  },
  analytics: {
    gaMeasurementId: 'G-3JQBSZGDHV',
  },
};

export function isLinkAvailable(url) {
  return Boolean(url && typeof url === 'string' && url.trim() !== '' && url.trim() !== 'REPLACE_ME');
}
