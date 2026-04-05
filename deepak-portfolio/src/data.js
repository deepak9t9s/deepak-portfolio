// ============================================
// PORTFOLIO DATA — Edit this file to update content
// ============================================

export const personal = {
  name: 'Deepak Sharma',
  title: 'Full Stack Developer',
  tagline: 'Building modern web experiences',
  bio1: `Hey! I'm Deepak Sharma, a Computer Science diploma student at Ambekeshwer Institute & Technology Management, Kathwara, with a strong CGPA of 7.5/10.`,
  bio2: `I build web applications that are practical, clean, and thoughtfully designed. My stack spans from PHP & MySQL backends to modern React frontends — and I love bridging those two worlds.`,
  bio3: `During my internship I developed a full Movie Booking System from scratch. Currently building an IoT smart-lighting dashboard with React & Firebase.`,
  quote: '"Continuously learning, constantly building — one commit at a time."',
  email: 'deepaksharma99187@gmail.com',
  phone: '+91 9918760496',
  linkedin: 'https://linkedin.com/in/deepak-sharma-429998339',
  github: 'https://github.com/deepaksharma',
  location: 'Uttar Pradesh, India',
  available: true,
};

export const stats = [
  { num: '7.5', suffix: '/10', label: 'CGPA' },
  { num: '2',   suffix: '+',   label: 'Projects' },
  { num: '4',   suffix: '+',   label: 'Languages' },
  { num: '1',   suffix: '',    label: 'Internship' },
];

export const education = [
  {
    degree: 'Diploma — Computer Science & Engineering',
    school: 'Ambekeshwer Institute & Technology Management, Kathwara',
    affiliation: 'Affiliated to Board of Technical Education (UP)',
    grade: 'CGPA 7.5 / 10',
    year: '2022 – 2026',
    icon: '🎓',
  },
  {
    degree: 'Intermediate — Class XII',
    school: 'NIC Patherwa, Kushinagar',
    grade: '56.5%',
    year: '2022',
    icon: '📘',
  },
  {
    degree: 'High School — Class X',
    school: 'NIC Patherwa, Kushinagar',
    grade: '64.5%',
    year: '2020',
    icon: '📗',
  },
];

export const skills = [
  {
    category: 'Languages',
    color: 'accent',
    items: ['C', 'Java', 'Python', 'JavaScript', 'PHP'],
  },
  {
    category: 'Web Technologies',
    color: 'accent2',
    items: ['HTML5', 'CSS3', 'React', 'Vite'],
  },
  {
    category: 'Databases',
    color: 'accent3',
    items: ['MySQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'Tools & Platforms',
    color: 'accent',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Excel', 'PowerPoint'],
  },
  {
    category: 'Operating Systems',
    color: 'accent2',
    items: ['Windows', 'Linux (Basic)'],
  },
  {
    category: 'Soft Skills',
    color: 'accent3',
    items: ['Problem Solving', 'Team Collaboration', 'Project Management', 'Analytical Thinking', 'Quick Learner'],
  },
];

export const projects = [
  {
    id: '001',
    title: 'Smart Street Light Control System',
    date: 'Jun 2025 – Aug 2025',
    featured: true,
    description: 'A web-based IoT dashboard for monitoring and controlling SmartLight devices in real time. Features secure user authentication, live voltage/current/power/energy readings from IoT devices, responsive scheduling & alerts interface, and full device management — all powered by Firebase and React (Vite).',
    points: [
      'Developed a web-based dashboard for monitoring and controlling SmartLight IoT devices using React (Vite).',
      'Implemented secure user authentication and device management features using Firebase.',
      'Designed real-time dashboards to display voltage, current, power, and energy data from IoT devices.',
      'Built a responsive interface with scheduling, alerts, and device control functionality.',
    ],
    tech: ['React', 'Vite', 'Firebase', 'IoT', 'Real-time DB', 'Auth'],
    github: '#',
    live: '#',
  },
  {
    id: '002',
    title: 'Movie Booking System',
    date: 'Aug 2024 – Sep 2024',
    featured: false,
    description: 'Full-featured movie ticket booking platform built during internship at Analyze Infotech, Lucknow. Handles movie listings, seat selection, and ticket booking with a robust MySQL backend.',
    points: [
      'Developed using PHP, HTML, CSS, and MySQL during training at Analyze Infotech, Lucknow.',
      'Designed web pages for movie listing, seat selection, and ticket booking.',
      'Implemented database functionality to store user and booking details.',
      'Gained practical experience in web development, database integration, and backend programming.',
    ],
    tech: ['PHP', 'HTML', 'CSS', 'MySQL'],
    github: '#',
    live: '#',
  },
];

export const experience = [
  {
    role: 'Web Development Intern (PHP)',
    company: 'Analyze Infotech, Lucknow',
    duration: '2-Month Program · 2024',
    type: 'Internship',
    points: [
      'Completed intensive summer training in web development using PHP and MySQL.',
      'Developed a complete Movie Booking System using HTML, CSS, PHP, and MySQL from scratch.',
      'Gained hands-on experience building dynamic web pages with database integration.',
      'Improved problem-solving skills through real-world web development project challenges.',
    ],
  },
];

export const navLinks = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact',    href: '#contact' },
];
