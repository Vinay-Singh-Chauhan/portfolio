export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  highlights: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface WeekendProject {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
  liveUrl?: string;
  category: string;
  featured: boolean;
  isPrivate?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  coursework?: string;
}

export interface VolunteerItem {
  title: string;
  organization?: string;
  period?: string;
  location?: string;
  link?: ProjectLink;
  highlights: string[];
}

export const CAREER_START_DATE = '2025-07-01';

/**
 * Calculates total years of experience from a YYYY-MM-DD start date,
 * formatted to one decimal place (e.g. "1.7 years").
 */
export function getExperienceYears(startDateStr: string, now: Date = new Date()): string {
  const start = new Date(startDateStr);
  if (Number.isNaN(start.getTime())) return '1.0 years';

  let months =
    (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (now.getDate() < start.getDate()) {
    months -= 1;
  }
  const years = Math.max(0, months) / 12;
  return `${years.toFixed(1)} years`;
}

export const profile = {
  name: 'Vinay Singh Chauhan',
  initials: 'VSC',
  role: 'Software Engineer',
  careerStartDate: CAREER_START_DATE,
  experienceYears: getExperienceYears(CAREER_START_DATE),
  location: 'Exploring full-stack development, AI/ML, and automation · Open to collaboration',
  headline:
    "Hi, I'm Vinay Singh Chauhan — building web apps, backend services, AI experiments, and Linux tools.",
  aboutPrefix: 'I am a full-stack developer and software engineer with ',
  aboutSuffix:
    ' of industry experience building secure, scalable systems with Java (Spring Boot) and Python on GCP. On weekends, I build hobby projects—from Flutter apps and C++ Linux utilities to GenAI/RAG experiments.',
  resumeSummary:
    'Software Engineer experienced in building secure, scalable systems with Java (Spring Boot) and Python, deploying via Docker/Kubernetes on GCP, and remediating vulnerabilities through secure coding practices. Hands-on with GenAI/RAG applications and AI coding co-pilots.',
  email: 'chauhansvinay@gmail.com',
  socials: {
    github: 'https://github.com/Vinay-Singh-Chauhan',
    linkedin: 'https://www.linkedin.com/in/vinay-singh-chauhan-338042225/',
    twitter: '',
  },
  resumePdfUrl: '/resume.pdf',
  githubArticles: {
    owner: 'Vinay-Singh-Chauhan',
    repo: 'portfolio-articles',
    branch: 'main',
    path: '',
    description:
      'Point this config to your own public GitHub repository containing .md articles, or test any public repo directly in the reader.',
  },
  experience: [
    {
      role: 'Graduate Analyst',
      company: 'Deutsche India Private Limited',
      period: 'July 2025 — Present',
      highlights: [
        'Developed application features and backend services in Java and Spring Boot, applying secure coding practices including input validation and authentication handling; implemented rate limiting to improve application stability under load.',
        'Automated infrastructure and dataset provisioning to onboard new teams faster, reducing manual setup effort.',
        'Wrote and optimized SQL queries against Oracle RDBMS and GCP BigQuery to support application and reporting needs.',
        "Remediated dependency-related CVEs and Sonar-flagged code issues through refactors and version upgrades, reducing the team's open security debt.",
        'Built and maintained CI/CD pipelines using Jenkins and GitHub Actions, and wrote unit and integration tests to support reliable, automated deployments.',
        'Used GCP Logs to monitor application behavior and troubleshoot production issues.',
      ],
    },
    {
      role: 'Technology Intern',
      company: 'Deutsche India Private Limited',
      period: 'May 2024 — July 2024',
      highlights: [
        'Built and deployed internal tooling using Microsoft PowerApps.',
        'Gathered client requirements and engineered a self-service chatbot solution for recurring support issues.',
      ],
    },
  ] satisfies ExperienceItem[],
  weekendProjects: [
    {
      title: 'ReadGal',
      tagline: 'Personal thoughts and quote journal',
      description:
        'A Flutter app for capturing, editing, and organizing quotes, notes, and personal reflections. Includes a rich-text editor, camera/gallery OCR for English and Devanagari text, Google sign-in, cloud sync, searchable entries, and customizable themes.',
      tech: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'Flutter Bloc', 'Google ML Kit'],
      links: [
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.stubdevs.readgal',
        },
      ],
      category: 'Mobile App',
      featured: true,
      isPrivate: true,
    },
    {
      title: 'YouTube Shorts Pipeline',
      tagline: 'Automated video creation',
      description:
        'A cloud-based MVP pipeline that generates short-form videos and uploads them to YouTube. Combines AI-generated scripts and background images with text-to-speech narration, FFmpeg video rendering, and the YouTube Data API. Uploads default to private, and scheduled runs are paused by default.',
      tech: ['Python', 'Vertex AI Gemini', 'Google Cloud TTS', 'FFmpeg', 'YouTube Data API', 'Cloud Run', 'Workflows', 'Pub/Sub'],
      links: [{ label: 'GitHub', url: 'https://github.com/Vinay-Singh-Chauhan/yt-automation' }],
      category: 'Cloud Pipeline',
      featured: true,
    },
    {
      title: 'Battery Monitor',
      tagline: 'Event-driven Linux battery daemon',
      description:
        'A lightweight C++ daemon that listens for Linux power-supply events and notifies users when the battery is low or sufficiently charged. Reads battery status from sysfs, avoids continuous polling, and supports running as a systemd user service.',
      tech: ['C++', 'Linux Netlink', 'sysfs', 'D-Bus / libnotify', 'CMake', 'systemd'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Vinay-Singh-Chauhan/BatteryMonitor' },
        {
          label: 'Download v1.0.0',
          url: 'https://github.com/Vinay-Singh-Chauhan/BatteryMonitor/releases/tag/v1.0.0',
        },
      ],
      category: 'System Daemon',
      featured: true,
    },
    {
      title: 'Dyanmic_QRs',
      tagline: 'QR-code management application',
      description:
        'A web application for creating and managing QR codes, with account registration and login, user account pages, QR listing and update flows, and QR scanning routes. Split into a React frontend and an Express/MongoDB backend.',
      tech: ['React', 'JavaScript', 'Express', 'MongoDB', 'JWT', 'Vite'],
      links: [
        { label: 'Frontend', url: 'https://github.com/Vinay-Singh-Chauhan/dqrs_front' },
        { label: 'Backend', url: 'https://github.com/Vinay-Singh-Chauhan/dqrs_back' },
      ],
      liveUrl: 'https://dynamicqrs.vercel.app/',
      category: 'Full-Stack Web',
      featured: true,
    },
    {
      title: 'Ticket Raiser',
      tagline: 'Role-based issue and ticket workflow',
      description:
        'A ticketing application with separate experiences for members, officers, and administrators. Members can raise and view tickets; officers can work with assigned tickets; and administrators can manage departments, officers, and ticket assignments.',
      tech: ['React', 'Redux', 'Express', 'MongoDB', 'JWT', 'Socket.IO'],
      links: [
        { label: 'Frontend', url: 'https://github.com/Vinay-Singh-Chauhan/TicketRaiserFrontend' },
        { label: 'Backend', url: 'https://github.com/Vinay-Singh-Chauhan/TicketRaiserBackend' },
      ],
      liveUrl: 'https://ticketraiser.vercel.app/',
      category: 'Full-Stack Web',
      featured: true,
    },
    {
      title: 'SoloStand',
      tagline: 'Tower-defense game',
      description:
        'A standalone tower-defense game built with Flutter and Flame. Players defend a base by shooting enemies, surviving increasingly difficult waves, and upgrading weapons as they progress.',
      tech: ['Flutter', 'Dart', 'Flame'],
      links: [
        {
          label: 'Play Store',
          url: 'https://play.google.com/store/apps/details?id=com.stubdevs.solostand',
        },
      ],
      category: 'Game',
      featured: false,
      isPrivate: true,
    },
    {
      title: 'Daily Man Page',
      tagline: 'Linux command-line learning utility',
      description:
        'A Bash utility that selects a random Linux user-command manual page and displays it in a Zenity dialog. Can be configured to run at desktop startup for brief, recurring reading.',
      tech: ['Bash', 'Linux man pages', 'Zenity', 'Desktop Autostart'],
      links: [
        {
          label: 'Project Folder',
          url: 'https://github.com/Vinay-Singh-Chauhan/Shell_Scripting/tree/master/daily_man_page',
        },
      ],
      category: 'Linux Utility',
      featured: false,
    },
    {
      title: 'EyeOnYou',
      tagline: 'Visual detection and audio alert prototype',
      description:
        'A Python prototype that processes camera or video frames and uses a vision model to detect a person using a mobile phone. When a matching object is detected, the program plays an audio alert.',
      tech: ['Python', 'OpenCV', 'Moondream', 'Pillow'],
      links: [{ label: 'GitHub', url: 'https://github.com/Vinay-Singh-Chauhan/EyeOnYou' }],
      category: 'Prototype',
      featured: false,
    },
    {
      title: 'RAG',
      tagline: 'PDF question-answering chatbot',
      description:
        'A command-line chatbot that answers questions using retrieved document context. Connects a retrieval pipeline to a Gemini model through LangChain, directing the model to keep answers concise and acknowledge when context is insufficient.',
      tech: ['Python', 'LangChain', 'Google Gemini', 'Chroma', 'Embeddings'],
      links: [{ label: 'GitHub', url: 'https://github.com/Vinay-Singh-Chauhan/rag' }],
      category: 'CLI Tool',
      featured: false,
    },
    {
      title: 'TimeFlies',
      tagline: 'Desktop date and year-progress widget',
      description:
        'A desktop calendar-style widget that displays the local date and time alongside the percentage of the year that has elapsed.',
      tech: ['JavaScript', 'Electron'],
      links: [
        { label: 'GitHub', url: 'https://github.com/Vinay-Singh-Chauhan/timeflies' },
        {
          label: 'Download v1.0.0',
          url: 'https://github.com/Vinay-Singh-Chauhan/timeflies/releases/tag/v1.0.0',
        },
      ],
      category: 'Desktop Widget',
      featured: false,
    },
    {
      title: 'Calcit',
      tagline: 'Timed arithmetic game',
      description:
        'A C++ game that challenges players to solve arithmetic expressions under time pressure. Tracks scores and time taken, combining basic arithmetic practice with a simple game loop.',
      tech: ['C++'],
      links: [{ label: 'GitHub', url: 'https://github.com/Vinay-Singh-Chauhan/calcit' }],
      category: 'Game',
      featured: false,
    },
  ] satisfies WeekendProject[],
  skills: [
    {
      category: 'Languages',
      items: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Shell Script'],
    },
    {
      category: 'Frontend',
      items: ['React', 'Redux', 'React Router', 'Angular', 'Flutter', 'HTML', 'CSS', 'Sass', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      category: 'Backend & Messaging',
      items: ['Spring Boot', 'Node.js', 'Express', 'Kafka', 'Liquibase'],
    },
    {
      category: 'Databases & Data',
      items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Oracle RDBMS', 'BigQuery', 'ChromaDB'],
    },
    {
      category: 'Cloud, DevOps & Security',
      items: ['Docker', 'Kubernetes', 'GCP', 'GCP Logging/Monitoring', 'Terraform', 'Jenkins', 'GitHub Actions', 'Secure Coding', 'CVE Remediation'],
    },
    {
      category: 'AI, Vision & Systems',
      items: ['LangChain', 'Google Gemini', 'Moondream', 'OpenCV', 'GenAI/LLM tooling', 'Linux', 'CMake', 'systemd'],
    },
    {
      category: 'Tools & Deployment',
      items: ['Git', 'Postman', 'Firebase', 'Figma', 'Vercel', 'Netlify'],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      degree: 'Bachelor of Engineering in Computer Engineering',
      institution: 'Institute of Engineering and Technology',
      period: 'Oct 2021 — May 2025',
      gpa: '8.56/10.0',
      coursework:
        'OOP, Database Management Systems, Operating Systems, Machine Learning, Computer Architecture, Data Structures & Algorithms, Computer Networks, Software Engineering, Data Mining, Web Technology',
    },
  ] satisfies EducationItem[],
  volunteering: [
    {
      title: "IETians' Diary",
      link: {
        label: 'Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.iet.ietiansdiary&hl=en_IN',
      },
      highlights: [
        'Developed and deployed an Android app (Flutter) used by 250+ users; implemented Google Authentication, state management, and CRUD operations for PDF files.',
        'Built a one-stop platform for past examinations, notes, assignments, experiences, and college society info, with upload/sharing and uploader attribution.',
      ],
    },
    {
      title: 'Software Development Intern',
      organization: 'DAVV University',
      period: 'Aug 2023 — Nov 2023',
      location: 'Indore, India',
      highlights: [
        'Automated creation of and appointments to university committees.',
        'Built a dashboard for real-time updates of reports and notices issued from anywhere.',
        'Enabled auditable circular creation with chronological update tracking.',
        'Decreased time required for committee selection and creation by the university vice-chancellor.',
      ],
    },
  ] satisfies VolunteerItem[],
};
