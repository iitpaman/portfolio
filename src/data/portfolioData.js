/**
 * Central data file for Aman Singh Rajput's Portfolio.
 * Update your GitHub URL, resume file, projects, or contact details here.
 */

export const PERSONAL_INFO = {
  name: 'Aman Singh Rajput',
  initials: 'ASR',
  profileImage: '/Aman.png',
  tagline: 'Computer Science and Data Science Student @ IIT Patna | AI/ML & Full-Stack Developer',
  location: 'Noida, Uttar Pradesh, India',
  email: 'amansriitp@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iitpaman',
  linkedinHandle: 'linkedin.com/in/iitpaman',
  // Replace with your actual GitHub profile URL
  github: 'https://github.com/your-github-username',
  githubHandle: 'github.com/your-github-username',
  // Place your PDF inside the /public folder and update this filename if needed
  resumeUrl: '/Aman_Kumar_Singh_Resume.pdf',
  typingRoles: [
    'AI/ML Enthusiast',
    'Full-Stack Developer',
    'Computer Science and Data Science @ IIT Patna',
  ],
  summary:
    "I'm a Computer Science and Data Science student at IIT Patna (2024-2028). My focus is the intersection of AI/ML and Full-Stack Development. I build real-world projects in Web Development, Machine Learning, Python and Data Science using GitHub, VS Code and Anaconda. I'm strong in DSA, Operating Systems, DBMS and modern software development. I'm open to internships, collaborations and open-source contributions.",
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_CATEGORIES = [
  {
    category: 'AI, ML & Data Science',
    description: 'Model building, statistical analysis, and data workflows',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Machine Learning', level: 82 },
      { name: 'Data Science', level: 84 },
      { name: 'NumPy', level: 85 },
      { name: 'Pandas', level: 86 },
      { name: 'Statistics', level: 80 },
    ],
  },
  {
    category: 'Core CS Fundamentals',
    description: 'Strong algorithmic and systems engineering foundation',
    skills: [
      { name: 'DSA', level: 88 },
      { name: 'OS', level: 82 },
      { name: 'DBMS', level: 84 },
    ],
  },
  {
    category: 'Web & Developer Tools',
    description: 'Building modern applications and streamlined dev workflows',
    skills: [
      { name: 'Web Development', level: 85 },
      { name: 'GitHub', level: 88 },
      { name: 'VS Code', level: 92 },
      { name: 'Anaconda', level: 85 },
    ],
  },
];

export const EXPERIENCES = [
  {
    role: 'Operations & Management Associate',
    organization: 'Gyansutra.AI',
    period: 'Apr 2026 – Present',
    current: true,
    highlights: [
      'Driving day-to-day operational workflows, cross-team coordination, and process management at an AI-focused organization.',
      'Collaborating across technical and management tracks to streamline execution and project delivery.',
    ],
  },
  {
    role: 'Academic Support Intern',
    organization: 'Vishveshwarya Group of Institutions',
    period: 'Sep 2026 – Dec 2026',
    current: false,
    highlights: [
      'Assisted faculty members directly under the Head of Department (HOD) with academic coordination and scheduling.',
      'Strengthened teamwork, stakeholder communication, and structured academic operations.',
    ],
  },
  {
    role: 'Junior Engineer, Drone (R&D) Trainee, PMKVY',
    organization: 'IIT Jammu',
    period: 'Jan 2026 – Apr 2026',
    current: false,
    highlights: [
      'Trained in UAV fundamentals, end-to-end drone assembly, flight controller calibration, and operational safety protocols.',
      'Explored practical drone applications across surveying, defense, and precision agriculture.',
    ],
  },
];

/**
 * Featured projects displayed in the Projects section.
 */
export const PROJECT_CATEGORIES = ['All', 'AI/ML', 'Web'];

export const PROJECTS = [
  {
    id: 1,
    title: 'Citizen Scam Detection Assistant',
    category: 'AI/ML',
    featured: true,
    description:
      'A Streamlit app that checks suspicious SMS, WhatsApp and email text for scams using a TF-IDF + Logistic Regression classifier, rule-based warning flags and offline URL heuristics.',
    tech: [
      'Python',
      'Streamlit',
      'scikit-learn',
      'TF-IDF',
      'Logistic Regression',
      'SQLite',
      'Pytest',
    ],
    github:
      'https://github.com/iitpaman/citizen-scam-detection-assistant./tree/main/citizen-scam-detection-assistant',
    live: '',
    image: '/projects/scam-detector.png',
    details: [
      'Secure account registration and login (salted PBKDF2-HMAC-SHA256 password hashing)',
      'Message classification with a pre-trained TF-IDF vectorizer and Logistic Regression model',
      'Rule-based flags for urgency, credential requests, suspicious links, money lures and payment pressure',
      'Offline URL heuristics (URLs are inspected as text, never opened)',
      'Per-user scan history with summary counts and history deletion (SQLite)',
      'Unit tests with pytest',
    ],
    note: 'Awareness aid only, not a guarantee of safety.',
  },
  {
    id: 2,
    title: 'HealthSync - Healthcare Management System',
    category: 'Web',
    featured: true,
    description:
      'A healthcare management web app with role-based dashboards for patients and doctors, including a doctor approval workflow and form validation. Built with Next.js, TypeScript and Tailwind CSS.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'React Hook Form',
      'Zod',
      'Zustand',
    ],
    github:
      'https://github.com/iitpaman/HealthSync-Health-care-mangement-system-',
    live: 'http://35.154.165.127/auth',
    image: '/projects/healthsync.png',
    details: [
      'Role-based dashboards for patients and doctors',
      'Doctor approval flow with pending, rejected and approved states',
      'Mock authentication (demo project, no real backend)',
      'Type-safe forms with React Hook Form + Zod validation',
      'Global state management with Zustand',
      'Built with Next.js App Router, TypeScript and Tailwind CSS',
    ],
    note: 'Demo project with mock authentication and sample data. Demo logins are in the GitHub README.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Foundation Certificate – Computer Science & Data Analytics',
    category: 'Computer Science & Data',
  },
  {
    title: 'Viksit Bharat Young Leaders Dialogue (VBYLD) 2027 – Online Quiz',
    category: 'Leadership & Recognition',
  },
  {
    title: 'Python Development and Python Programming Fundamentals',
    category: 'Programming',
  },
  {
    title: 'Python 101 for Data Science',
    category: 'Data Science',
  },
  {
    title: "IEEE BuildSEC'25",
    category: 'Technical Conference / Event',
  },
];

export const EDUCATION = [
  {
    institution: 'Indian Institute of Technology (IIT) Patna',
    degree: 'Computer Science and Data Science',
    period: 'July 2024 - June 2028',
    shortPeriod: '2024 - 2028',
    location: 'Patna, Bihar, India',
    logo: '/iitp.png',
    coursework: [
      'Data Structures & Algorithms (DSA)',
      'Operating Systems (OS)',
      'Database Management Systems (DBMS)',
      'Machine Learning & Data Science',
      'Probability & Statistics',
    ],
  },
];
