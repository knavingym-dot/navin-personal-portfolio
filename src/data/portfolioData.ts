export type CertificateCategory =
  | 'All'
  | 'AI & Copilot'
  | 'Programming'
  | 'Internship'
  | 'Communication';

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  organization: string;
  timeline: string;
  status: 'Completed Internship Project' | 'Upcoming';
  description: string;
  technologies: string[];
  previewImage?: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  conductedBy?: string;
  date: string;
  category: Exclude<CertificateCategory, 'All'>;
  credentialSummary: string;
  /**
   * Set to '/certificates/<filename>.jpg' once your original scan
   * is placed in /public/certificates/.
   */
  defaultImagePath: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  project: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  department: string;
  academicYear: string;
  location: string;
  focusAreas: string[];
}

export const PORTFOLIO_PROFILE = {
  name: 'K. Navin',
  title: 'Aspiring AI & Machine Learning Engineer',
  tagline: 'Building Intelligent Solutions. Exploring the Future of AI.',
  shortIntro:
    'Second-year Artificial Intelligence and Machine Learning engineering student at Dhanalakshmi College of Engineering, passionate about building intelligent applications and solving real-world problems through technology.',
  aboutParagraphs: [
    'I am a II Year student pursuing Artificial Intelligence and Machine Learning at Dhanalakshmi College of Engineering in India. My academic focus centers on programming fundamentals, intelligent systems, generative AI, and practical software development.',
    'Through structured coursework, hands-on industry training at Creator Space Lab, and specialized certifications across Python, C++, Microsoft Copilot Agents, and Reliable AI conducted by IBM India Research via PALS, I continuously strengthen my engineering foundation to build reliable, real-world technology.',
  ],
  location: 'India',
  portraitPath: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_9.33.41_PM_dfc2b461.jpeg',
  resumeUrl: '',
  resumeFilename: 'K_Navin_Resume.pdf',
};

export const TYPING_ROLES = [
  'AI & ML Enthusiast',
  'Python Developer',
  'Generative AI Explorer',
  'Aspiring Software Engineer',
];

export const VERIFIED_METRICS = [
  {
    value: '07',
    label: 'Verified Certifications',
    detail: 'CodeChef · Microsoft · PALS/IBM · Pearson · Creator Space Lab',
  },
  {
    value: '01',
    label: 'Industry Internship',
    detail: 'Creator Space Lab · June – July 2026',
  },
  {
    value: 'II Year',
    label: 'AI & ML Engineering',
    detail: 'Dhanalakshmi College of Engineering',
  },
  {
    value: '2026',
    label: 'Active Learning Track',
    detail: 'Reliable AI, Copilot Agents & Core Programming',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    summary:
      'Core programming languages practiced through problem-solving and certified coursework.',
    items: [
      { name: 'Python', context: 'Certified coursework & AI/ML foundation' },
      { name: 'C++', context: 'Certified structured programming' },
    ],
  },
  {
    id: 'ai',
    category: 'Artificial Intelligence',
    summary:
      'Primary academic specialization and technical areas of continuous exploration.',
    items: [
      { name: 'Artificial Intelligence', context: 'Core undergraduate discipline' },
      { name: 'Machine Learning', context: 'Academic & applied exploration' },
      { name: 'Generative AI', context: 'Prompting to production concepts' },
      { name: 'AI Agents', context: 'Prebuilt agent workflows & automation' },
      { name: 'Microsoft Copilot', context: 'Certified Copilot foundations' },
      { name: 'Reliable AI', context: 'IBM India Research / PALS workshop' },
    ],
  },
  {
    id: 'development',
    category: 'Development',
    summary:
      'Web technologies explored alongside full-stack development interests.',
    items: [
      { name: 'HTML', context: 'Semantic document structure' },
      { name: 'CSS', context: 'Responsive layout & styling' },
      { name: 'JavaScript', context: 'Interactive frontend behavior' },
      { name: 'Full-Stack Development', context: 'Ongoing technical interest' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'custom-poster-generator',
    title: 'Custom Poster Generator',
    organization: 'Creator Space Lab',
    timeline: '26 June – 10 July 2026',
    status: 'Completed Internship Project',
    description:
      'An industry-relevant internship project involving the development of a custom poster generator.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'UI Layout'],
    previewImage: '/src/assets/images/custom_poster_generator_preview_1796918953644.jpg',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'future-ml-project',
    title: 'Applied Machine Learning Exploration',
    organization: 'Upcoming AI & ML Track',
    timeline: 'In Progress',
    status: 'Upcoming',
    description:
      'Dedicated space for upcoming coursework and applied Machine Learning builds using Python.',
    technologies: ['Python', 'Machine Learning'],
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'future-genai-project',
    title: 'Generative AI & Agentic Workflows',
    organization: 'Upcoming AI & ML Track',
    timeline: 'In Progress',
    status: 'Upcoming',
    description:
      'Dedicated space for future projects exploring Generative AI, Reliable AI principles, and AI Agent workflows.',
    technologies: ['Generative AI', 'AI Agents'],
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'pals-ibm-reliable-ai',
    title: 'Certificate of Merit — Reliable AI with Mellea: From Prompts to Production',
    organization: 'PALS',
    conductedBy: 'Conducted by IBM India Research',
    date: '27–28 October 2026',
    category: 'AI & Copilot',
    credentialSummary:
      'Awarded Certificate of Merit for participating in the specialized technical program on Reliable AI with Mellea: From Prompts to Production, conducted by IBM India Research.',
    defaultImagePath: '',
  },
  {
    id: 'creator-space-lab-internship',
    title: 'Internship Completion Certificate — Custom Poster Generator Project',
    organization: 'Creator Space Lab',
    date: '26 June – 10 July 2026',
    category: 'Internship',
    credentialSummary:
      'Completed hands-on industry-relevant internship training and project development focused on the Custom Poster Generator application.',
    defaultImagePath: '',
  },
  {
    id: 'microsoft-copilot-agents',
    title: 'Explore Prebuilt Microsoft Copilot Agents',
    organization: 'Microsoft Learn',
    date: '19 October 2026',
    category: 'AI & Copilot',
    credentialSummary:
      'Completed Microsoft Learn training module covering the capabilities, architecture, and practical workflows of prebuilt Microsoft Copilot Agents.',
    defaultImagePath: '',
  },
  {
    id: 'microsoft-get-started-copilot',
    title: 'Get Started with Microsoft Copilot',
    organization: 'Microsoft Learn',
    date: '19 October 2026',
    category: 'AI & Copilot',
    credentialSummary:
      'Completed foundational Microsoft Learn certification introducing Microsoft Copilot workflows and responsible AI assistance.',
    defaultImagePath: '',
  },
  {
    id: 'codechef-python',
    title: 'Learn Python Programming',
    organization: 'CodeChef',
    date: '21 February 2026',
    category: 'Programming',
    credentialSummary:
      'Completed CodeChef structured curriculum covering Python syntax, logic building, data structures, and problem-solving fundamentals.',
    defaultImagePath: '',
  },
  {
    id: 'codechef-cpp',
    title: 'Learn C++',
    organization: 'CodeChef',
    date: '21 February 2026',
    category: 'Programming',
    credentialSummary:
      'Completed CodeChef structured curriculum covering C++ programming fundamentals, control flow, and algorithmic thinking.',
    defaultImagePath: '',
  },
  {
    id: 'pearson-mepro-level-10',
    title: 'Level 10 Completion Certificate',
    organization: 'Pearson MePro',
    date: 'Verified Completion',
    category: 'Communication',
    credentialSummary:
      'Achieved Level 10 completion in Pearson MePro English proficiency and professional workplace communication assessment.',
    defaultImagePath: '',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'creator-space-lab',
    organization: 'Creator Space Lab',
    role: 'Intern',
    duration: '26 June 2026 – 10 July 2026',
    project: 'Custom Poster Generator',
    description:
      'Hands-on training and development of an industry-relevant project.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'dce-aiml',
    institution: 'Dhanalakshmi College of Engineering',
    department: 'Artificial Intelligence and Machine Learning',
    academicYear: 'II Year',
    location: 'India',
    focusAreas: [
      'Artificial Intelligence',
      'Machine Learning',
      'Generative AI',
      'Python & C++ Programming',
      'Full-Stack Development',
    ],
  },
];

export const CONTACT_CONFIG = {
  email: '',
  linkedinUrl: '',
  githubUrl: '',
  location: 'India',
};
