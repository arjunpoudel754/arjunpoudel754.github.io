export const PORTRAIT_IMAGE_URL = '/portrait.png';
export const RESUME_PDF_URL = '/SoeMyint_Resume.pdf';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'projects', label: 'Projects' },
  { id: 'vision', label: 'Vision' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DESC = 'Crafting responsive web applications, cross-platform Flutter experiences, and practical software built for real-world impact.';

export const HERO_ROLES = [
  'B.Tech, CSE Student',
  'Full Stack Developer',
  'Mobile App Developer',
  'Responsive Site Designer',
  'Data Science Engineer',
];

export const HERO_STATS = [
  { value: '3', desktopLabel: 'months of Experience', mobileLabel: 'months Exp.', accent: 'cyan' },
  { value: '3', desktopLabel: 'Projects Built', mobileLabel: 'Projects', accent: 'violet' },
  { value: '8.3', desktopLabel: 'CGPA', mobileLabel: 'CGPA', accent: 'cyan' },
];

export const PERSONAL_INFO = [
  { icon: 'location_on', title: 'Current Location', value: 'Vadodara, Gujarat, India' },
  { icon: 'home_pin', title: 'Hometown', value: 'Lashio, Shan, Myanmar' },
  { icon: 'public', title: 'Nationality', value: 'Myanmar' },
  { icon: 'school', title: 'Education', value: 'B.Tech CSE, Parul University' },
];

export const LANGUAGES = [
  { name: 'English', level: 'Fluent', progress: 80 },
  { name: 'Hindi', level: 'Fluent', progress: 80 },
  { name: 'Nepali', level: 'Native', progress: 100 },
  { name: 'Burmese', level: 'Native', progress: 100 },
  { name: 'French', level: 'Learning', progress: 20 },
];

export const TECHNICAL_SKILLS = [
  {
    title: 'Programming Languages',
    mobileTitle: 'Programming Languages',
    icon: 'code',
    tone: 'violet',
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'HTML5', 'CSS3', 'Dart'],
  },
  {
    title: 'Frameworks & Tech',
    mobileTitle: 'Frameworks & Technologies',
    icon: 'layers',
    tone: 'cyan',
    skills: ['React', 'Angular', 'Flask', 'Django', 'Node.js', 'Express', 'Flutter'],
  },
  {
    title: 'Databases',
    mobileTitle: 'Databases',
    icon: 'database',
    tone: 'violet',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'SQLite'],
  },
];

export const SOFT_SKILLS = [
  {
    icon: 'forum',
    title: 'Smooth Communication',
    shortTitle: 'Communication',
    description: 'I thrive in presenting or expressing my ideas as well as listening and taking advice that imporves my potential.',
  },
  {
    icon: 'flag',
    title: 'Leadership',
    shortTitle: 'Leadership',
    description: 'Leadership is one of my strong suit. I have lead and managed my team during my college project. And I make sure nobosy on my team feels leftout. My excellent communication skills enchances my leadership skills.',
  },
  {
    icon: 'groups',
    title: 'Team Collaboration',
    shortTitle: 'Collaboration',
    description: 'As much as I like to lead, I do not refuse to work as a collegue. I work better if I have someone to critize my work and find weaknesses which I never take negatively. Most of the time, I combine my leadership and collaboration skills to aquire knowledge even from my juniors.',
  },
  {
    icon: 'co_present',
    title: 'Teaching & Sharing',
    shortTitle: 'Teaching',
    description: 'I am confident that I make an excellent teacher. I mean I can explain concept in the listener\'s point of view. I can tell just by looking whether one is confused or not.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'parul',
    date: '2023 - 2027',
    icon: 'school',
    dotColor: 'violet',
    side: 'right',
    title: 'B.Tech CSE — Parul University',
    mobileTitle: 'B.Tech CSE — Parul University',
    description:
      'Pursuing Computer Science and Engineering with a current CGPA of 8.3, building full-stack and mobile software alongside coursework.',
    mobileDescription:
      'Pursuing Computer Science and Engineering with a current CGPA of 8.3 alongside full-stack and mobile projects.',
  },
  {
    id: 'unlox',
    date: 'JUL 2026',
    icon: 'workspace_premium',
    dotColor: 'cyan',
    side: 'left',
    title: 'Unlox — Mobile App Development Certification',
    mobileTitle: 'Unlox — Mobile App Development',
    description:
      'Completed training and internship experience in Flutter mobile application development. Developed a project called SmartInterestX.',
    mobileDescription: 'Completed Flutter internship and built SmartInterestX.',
    link: 'https://bit.ly/4juX6RM',
    linkLabel: 'View Certificate',
  },
  {
    id: 'be10x',
    date: 'SEP 2025',
    icon: 'auto_awesome',
    dotColor: 'violet',
    side: 'right',
    title: 'Be10X — AI Tools Workshop',
    mobileTitle: 'Be10X — AI Tools Workshop',
    description:
      'I completed a master workshop and learned about how to get most out of the Ai tools without damaging my personal skills.',
    mobileDescription: 'Hands-on AI productivity and automation workflows.',
    link: 'https://bit.ly/4A3ygi2',
    linkLabel: 'View Certificate',
  },
  {
    id: 'paper',
    date: 'SEP 2026',
    icon: 'auto_awesome',
    dotColor: 'cyan',
    side: 'left',
    title: 'Development of a Localized E-Learning Platform for MS Office Tools',
    mobileTitle: 'Paper on Localized E-learning platform for MS Office',
    description:
      'This research shows how I designed and developed a platform for MS office tool in different languages.',
    mobileDescription: 'Research Paper on development of localized platform for MS tools.',
    link: 'https://bit.ly/4A3ygi2https://ijrti.org/viewfull.php?paper=IJRTI2609454',
    linkLabel: 'Verify Paper',
  },  
];

export const PROJECTS = [
  {
    id: 'smartinterestx',
    title: 'SmartInterestX',
    stack: 'Flutter • Dart • Firebase',
    shortDesc:
      'Mobile app to lend and borrow money with automated interest calculation and transaction history.',
    fullDesc:
      'SmartInterestX is a Flutter-based mobile application designed to simplify and organize financial transaction and payment management. It provides users with a centralized platform to manage contacts, maintain transaction records, record payments, and track outstanding balances. The application focuses on making financial recordkeeping more efficient by replacing manual tracking with a structured digital solution. With an intuitive user interface, organized data management, and visual payment tracking, SmartInterestX helps users maintain better control over their financial activities.',
    highlights: [
      'Automated simple & compound interest accrual engine',
      'Real-time Firebase Firestore sync with transaction audit log',
      'Receipt & payment screenshot attachment support',
    ],
    image: '/SmartInterestX.png',
    badges: ['Flutter', 'Dart', 'Firebase', 'FinTech'],
    github: 'https://github.com/arjunpoudel754',
    demo: '#projects',
  },
  {
    id: 'officeease',
    title: 'OfficeEase',
    stack: 'Python • Django • SQLite • JS',
    shortDesc:
      'Localized e-learning platform for MS Office tools translated into Hindi and Burmese.',
    fullDesc:
      'OfficeEase empowers non-English speakers to master MS Office tools for daily accounting and record keeping, featuring localized interfaces and tutorials in Hindi and Burmese backed by Django and SQLite.',
    highlights: [
      'Full multilingual curriculum in Hindi and Burmese',
      'Interactive Excel & Word practical exercises',
      'Django backend with SQLite progress persistence',
    ],
    image:
      '/OfficeEase.png',
    badges: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript', 'SQLite'],
    github: 'https://github.com/arjunpoudel754',
    demo: '#projects',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    stack: 'React • Tailwind CSS • Motion',
    shortDesc:
      'Futuristic dark-themed developer portfolio with interactive orbital showcase and animations.',
    fullDesc:
      'An interactive digital identity designed to showcase full-stack engineering, mobile app projects, multilingual background, and long-term vision through smooth scroll reveals and orbital project navigation.',
    highlights: [
      'Interactive 3D-feel orbital project carousel & mobile swipe deck',
      'Scroll-linked timeline progress & language proficiency indicators',
      'Built-in resume previewer with instant PDF export',
    ],
    image:
      '/portfolio_thumbnail.png',
    badges: ['React', 'Tailwind CSS', 'JavaScript', 'UI/UX'],
    github: 'https://github.com/arjunpoudel754',
    demo: '#home',
  },
];

export const VISION_MILESTONES = [
  {
    horizon: 'After 5 Years',
    icon: 'terminal',
    tone: 'primary',
    description:
      'I will try to become a skilled software engineer who handles large scale industry projects building solutions to the real world problems.',
  },
  {
    horizon: 'After 10 Years',
    icon: 'architecture',
    tone: 'secondary',
    description:
      'An experience technology professional who is reliable for leading projects, mentoring young developers and creating innovative products to take daily life to the next level.',
  },
  {
    horizon: 'After 20 Years',
    icon: 'rocket_launch',
    tone: 'primary',
    description:
      'A renowned technology professional and an owner of a really successful startup creating job opportunities for many developers and fufilling my dream lifestyle.',
  },
  {
    horizon: 'After Retirement',
    icon: 'volunteer_activism',
    tone: 'secondary',
    description:
      'I will have built a successful lifestyle and made enough money that now I will start a non-profit school for those unfortunate minds to help them reach their dream easily.',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/soe-myint-860b6b350/',
    external: true,
    iconType: 'linkedin',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/arjunpoudel754',
    external: true,
    iconType: 'github',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/cant_find_arjun?bqrl=MXc3NmN5dmd4dWIxZA%3D%3D&utm_source=qr',
    external: true,
    iconType: 'instagram',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:arjunpoudel754@gmail.com',
    external: false,
    iconType: 'mail',
  },
];
