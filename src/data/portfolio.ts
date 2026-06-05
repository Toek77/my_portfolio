export interface Personal {
  name: string
  title: string
  tagline: string
  bio: string
  email: string
  location: string
  timezone: string
  github: string
  linkedin: string
  telegram: string
  instagram: string
  roles: string[]
  stats: { value: string; label: string }[]
  tags: string[]
}

export interface Service {
  icon: string
  title: string
  color: 'primary' | 'secondary' | 'accent'
  desc: string
}

export interface Project {
  id: number
  title: string
  type: string
  desc: string
  tags: string[]
  tagColors: string[]
  github?: string
  live?: string
  figma?: string
  featured: boolean
  mockup: string
}

export interface SkillCategory {
  color: 'primary' | 'secondary' | 'accent'
  label: string
  items: { name: string; level: number }[]
}

export interface Experience {
  period: string
  title: string
  org: string
  side: 'left' | 'right'
  color: 'primary' | 'secondary' | 'accent'
  points: string[]
}

export interface NavLink {
  to: string
  label: string
}

export const navLinks: NavLink[] = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const personal: Personal = {
  name: 'Tak Toek',
  title: 'Full-Stack Web Developer Intern',
  tagline: 'Building real-world apps one commit at a time.',
  bio: "I'm a web development student at the Institute of Technology of Cambodia, passionate about building complete applications from database to UI. I work mainly with Vue 3 on the frontend and NestJS on the backend. Currently looking for a frontend or full-stack internship.",
  email: 'toek@email.com',
  location: 'Phnom Penh, Cambodia',
  timezone: 'GMT+7',
  github: 'https://github.com/toek',
  linkedin: 'https://linkedin.com/in/toek',
  telegram: 'https://t.me/toek',
  instagram: 'https://instagram.com/toek',
  roles: [
    'Full-Stack Web Developer',
    'Vue.js Frontend Dev',
    'NestJS Backend Dev',
    'UI/UX with Figma',
    'Open to Internships',
  ],
  stats: [
    { value: '5+', label: 'Projects Built' },
    { value: '10+', label: 'Technologies' },
    { value: '3+', label: 'Year Learning' },
  ],
  tags: ['Vue.js Intern Track', 'Open to Opportunities', 'Phnom Penh 🇰🇭'],
}

export const services: Service[] = [
  {
    icon: 'layers',
    title: 'Frontend Development',
    color: 'primary',
    desc: 'Vue 3, TypeScript, Tailwind CSS, responsive SPAs with smooth animations.',
  },
  {
    icon: 'server',
    title: 'Backend Development',
    color: 'secondary',
    desc: 'NestJS, Node.js, PostgreSQL, TypeORM, REST API design and GraphQL.',
  },
  {
    icon: 'terminal',
    title: 'DevOps & Hosting',
    color: 'accent',
    desc: 'Docker, Git, Linux server hosting, Nginx, domain configuration.',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'Cambodia Tour Booking System',
    type: 'fullstack',
    desc: 'Full-stack tour booking platform. Vue 3 frontend with Tailwind CSS, NestJS REST API, TypeORM, and PostgreSQL. Features booking management, admin dashboard, and role-based access control.',
    tags: ['Vue.js 3', 'NestJS', 'PostgreSQL', 'TypeORM', 'Docker'],
    tagColors: ['primary', 'secondary', 'accent', 'primary', 'secondary'],
    github: '#',
    featured: true,
    mockup: 'dashboard',
  },
  {
    id: 2,
    title: 'Star Tech Shop',
    type: 'fullstack',
    desc: 'Full-stack ecommerce for electronic devices. Vue 3 frontend, NestJS + PostgreSQL backend. UI designed in Figma before development.',
    tags: ['Vue.js 3', 'NestJS', 'PostgreSQL', 'Figma'],
    tagColors: ['primary', 'secondary', 'accent', 'secondary'],
    github: '#',
    figma: '#',
    featured: true,
    mockup: 'shop',
  },
  {
    id: 3,
    title: 'Online Bakery Shop',
    type: 'frontend',
    desc: 'Frontend-only ecommerce for a bakery. Product browsing, cart, clean responsive UI with pure HTML, CSS, and vanilla JavaScript.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Frontend Only'],
    tagColors: ['accent', 'primary', 'secondary', 'muted'],
    github: '#',
    live: '#',
    featured: false,
    mockup: 'bakery',
  },
  {
    id: 4,
    title: 'Kampot Trip Booking App',
    type: 'design',
    desc: 'Mobile app UI/UX for HCI course. High-fidelity Figma prototype for a trip booking app exploring Kampot, Cambodia.',
    tags: ['Figma', 'UI/UX', 'HCI', 'Mobile Design'],
    tagColors: ['secondary', 'primary', 'accent', 'secondary'],
    figma: '#',
    featured: false,
    mockup: 'mobile',
  },
  {
    id: 5,
    title: 'Live Portfolio Deployment',
    type: 'devops',
    desc: 'Deployed static HTML portfolio on a live domain server. Linux SSH, SCP file transfer, domain config, and Nginx setup.',
    tags: ['HTML', 'CSS', 'Linux', 'Nginx', 'SSH'],
    tagColors: ['accent', 'primary', 'secondary', 'accent', 'primary'],
    live: '#',
    featured: false,
    mockup: 'terminal',
  },
]

export const skills: Record<string, SkillCategory> = {
  frontend: {
    color: 'primary',
    label: 'Frontend',
    items: [
      { name: 'Vue.js 3', level: 80 },
      { name: 'JavaScript', level: 75 },
      { name: 'TypeScript', level: 60 },
      { name: 'HTML5 & CSS3', level: 85 },
      { name: 'Tailwind CSS', level: 75 },
      { name: 'Figma', level: 65 },
    ],
  },
  backend: {
    color: 'secondary',
    label: 'Backend',
    items: [
      { name: 'NestJS', level: 70 },
      { name: 'Node.js', level: 65 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'TypeORM', level: 65 },
      { name: 'REST API', level: 72 },
      { name: 'GraphQL', level: 45 },
    ],
  },
  devops: {
    color: 'accent',
    label: 'DevOps & Tools',
    items: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'Docker', level: 40 },
      { name: 'Linux & SSH', level: 50 },
      { name: 'Nginx', level: 40 },
      { name: 'Jenkins', level: 35 },
      { name: 'VS Code', level: 85 },
    ],
  },
}

export const hobbies = [
  { icon: '🔬', label: 'Tech Research', desc: 'Always exploring new frameworks, tools, and dev trends.' },
  { icon: '🎵', label: 'Music', desc: 'Listening to music while coding is non-negotiable.' },
  { icon: '🎮', label: 'Gaming', desc: 'Unwinding with video games after long sessions.' },
  { icon: '📺', label: 'YouTube', desc: 'Tech channels, tutorials, and the occasional rabbit hole.' },
  { icon: '💻', label: 'Vibe Coding', desc: 'Building random experiments just for fun.' },
]

export const experience: Experience[] = [
  {
    period: '2023–Present',
    title: 'Web Development Student',
    org: 'Institute of Technology of Cambodia',
    side: 'right',
    color: 'primary',
    points: [
      'Full-stack program: Vue.js, NestJS, PostgreSQL, GraphQL, DevOps basics, HCI.',
      'Building real-world capstone projects each semester.',
      'Team projects covering frontend + backend + Figma design workflows.',
    ],
  },
  {
    period: '2024',
    title: 'Cambodia Tour Booking System',
    org: 'Capstone Project (Solo)',
    side: 'left',
    color: 'secondary',
    points: [
      'Designed schema, built NestJS API, developed Vue 3 admin dashboard.',
      'Role-based access, booking management, tour listing features.',
      'TypeORM migrations, Docker deployment.',
    ],
  },
  {
    period: '2024',
    title: 'Star Tech Shop',
    org: 'Team Project',
    side: 'right',
    color: 'primary',
    points: [
      'Frontend and backend contribution.',
      'Figma prototype before Vue 3 + NestJS implementation.',
      'Product listing, cart, checkout, admin panel.',
    ],
  },
  {
    period: '2024',
    title: 'Kampot Trip Booking App',
    org: 'HCI Course',
    side: 'left',
    color: 'accent',
    points: [
      'User research, wireframes, high-fidelity Figma prototype.',
      'Applied HCI principles: accessibility, user flow, usability testing.',
    ],
  },
  {
    period: '2024',
    title: 'Server Deployment',
    org: 'DevOps Practice',
    side: 'right',
    color: 'secondary',
    points: [
      'Hosted portfolio on live domain server.',
      'Linux SSH, SCP, domain config, Nginx setup.',
    ],
  },
]
