export interface Personal {
  name: string
  title: string
  tagline: string
  bio: string
  email: string
  phone: string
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
  date: string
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
  title: 'Web Developer — Intern Candidate',
  tagline: 'Turning ideas into real, functional web products.',
  bio: "I'm Tak Toek, a Year 4 Computer Science student at the Institute of Technology of Cambodia (ITC), passionate about turning ideas into real, functional web products. I enjoy building clean interfaces and connecting them to solid backends — from Vue 3 frontends to NestJS APIs and PostgreSQL databases. Currently seeking a web development internship.",
  email: 'toektak77@gmail.com',
  phone: '(+855) 098 952 323',
  location: 'Phnom Penh, Cambodia',
  timezone: 'GMT+7',
  github: 'https://github.com/Toek77',
  linkedin: 'https://www.linkedin.com/in/toek-tak-849049417/',
  telegram: 'https://t.me/+855098952323',
  instagram: 'https://instagram.com/tak.toek.7',
  roles: [
    'Vue 3 Frontend Developer',
    'NestJS Backend Developer',
    'Computer Science Student @ ITC',
    'UI/UX Enthusiast',
    'Open to Internships',
  ],
  stats: [
    { value: '3', label: 'Projects Built' },
    { value: '10+', label: 'Technologies' },
    { value: '4', label: 'Years Learning' },
  ],
  tags: ['Web Developer Intern', 'Open to Opportunities', 'Phnom Penh'],
}

// About page data
export const aboutStats = [
  { value: '3', label: 'Projects Built' },
  { value: '10+', label: 'Technologies Learned' },
  { value: '4', label: 'Years Learning' },
]

export const aboutQuickInfo = {
  education: 'B.Eng. Computer Science @ ITC (2022–2027)',
  status: 'Open to Internship',
  languages: 'Khmer (Native) — English (Proficiency)',
  coursework:
    'Web & App Dev, Software Engineering, Database Systems, DevOps, Mobile Development, Computer Networks',
}

export const services: Service[] = [
  {
    icon: 'layers',
    title: 'Frontend Development',
    color: 'primary',
    desc: 'Vue 3, TypeScript, Tailwind CSS, Pinia, Vue Router — building clean, responsive SPAs with smooth animations.',
  },
  {
    icon: 'server',
    title: 'Backend Development',
    color: 'secondary',
    desc: 'NestJS, REST API design, PostgreSQL + TypeORM, MongoDB — solid server-side foundations.',
  },
  {
    icon: 'terminal',
    title: 'Tools & Workflow',
    color: 'accent',
    desc: 'Docker, Git, GitHub, Supabase, Postman, Figma — productive dev workflows from design to deployment.',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'Cambodia Tour Booking System',
    type: 'Team Project · Full-Stack Developer',
    date: 'Mar 2026 – Present',
    desc: 'A full-stack tour booking platform with Vue 3 frontend, NestJS REST API secured with JWT guards, PostgreSQL via TypeORM, and an admin panel with role-based access control, revenue tracking, and provider verification.',
    tags: ['Vue 3', 'NestJS', 'PostgreSQL', 'TypeORM', 'Tailwind CSS'],
    tagColors: ['primary', 'secondary', 'accent', 'primary', 'secondary'],
    github: 'https://github.com/Toek77',
    featured: true,
    mockup: 'dashboard',
  },
  {
    id: 2,
    title: 'Startech Electronic Shop Website',
    type: 'Team Project · Frontend Developer',
    date: 'Nov 2025 – Jan 2026',
    desc: 'An e-commerce website for electronics. Built homepage, product listing, product detail, and search pages with dynamic filtering and responsive UI, and integrated all pages with backend REST API for real-time product data rendering.',
    tags: ['Vue.js', 'Tailwind CSS', 'MongoDB', 'REST API'],
    tagColors: ['primary', 'secondary', 'accent', 'secondary'],
    github: 'https://github.com/Toek77',
    featured: true,
    mockup: 'shop',
  },
  {
    id: 3,
    title: 'Bakery Shop Website',
    type: 'Individual Project',
    date: 'Feb 2025',
    desc: 'A responsive static website for a local bakery with product catalog, menu layout, contact section, and localStorage-based cart. Fully responsive across mobile and desktop.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    tagColors: ['accent', 'primary', 'secondary'],
    github: 'https://github.com/Toek77',
    featured: false,
    mockup: 'bakery',
  },
]

export const skills: Record<string, SkillCategory> = {
  frontend: {
    color: 'primary',
    label: 'Frontend',
    items: [
      { name: 'Vue 3', level: 82 },
      { name: 'TypeScript', level: 65 },
      { name: 'Tailwind CSS', level: 78 },
      { name: 'Pinia', level: 60 },
      { name: 'Vue Router', level: 70 },
      { name: 'HTML & CSS', level: 88 },
      { name: 'JavaScript', level: 78 },
    ],
  },
  backend: {
    color: 'secondary',
    label: 'Backend',
    items: [
      { name: 'NestJS', level: 72 },
      { name: 'REST API', level: 75 },
      { name: 'PostgreSQL', level: 68 },
      { name: 'TypeORM', level: 65 },
      { name: 'MongoDB', level: 55 },
    ],
  },
  tools: {
    color: 'accent',
    label: 'Tools',
    items: [
      { name: 'Docker', level: 42 },
      { name: 'Git & GitHub', level: 82 },
      { name: 'Supabase', level: 55 },
      { name: 'Postman', level: 68 },
      { name: 'Figma', level: 62 },
    ],
  },
}

export const hobbies = [
  { icon: 'tech', label: 'Tech Research', desc: 'Always exploring new frameworks, tools, and dev trends.' },
  { icon: 'music', label: 'Music', desc: 'Listening to music while coding is non-negotiable.' },
  { icon: 'gaming', label: 'Gaming', desc: 'Unwinding with video games after long sessions.' },
  { icon: 'youtube', label: 'YouTube', desc: 'Tech channels, tutorials, and the occasional rabbit hole.' },
  { icon: 'code', label: 'Vibe Coding', desc: 'Building random experiments just for fun.' },
]

export const experience: Experience[] = [
  {
    period: '2026',
    title: 'Year 4 — Present',
    org: 'Targeting Internships & Master\'s',
    side: 'right',
    color: 'primary',
    points: [
      'Seeking web development internship opportunities in frontend or full-stack roles.',
      'Exploring master\'s degree programs abroad for continued growth.',
    ],
  },
  {
    period: '2026',
    title: 'Portfolio + CV — Internship Ready',
    org: 'Personal Branding',
    side: 'left',
    color: 'secondary',
    points: [
      'Built this 6-theme sky portfolio with Vue 3 to showcase projects and skills.',
      'Prepared CV targeting web development internships.',
    ],
  },
  {
    period: '2026',
    title: 'Souvenir Shop — Flutter App',
    org: 'Mobile Development',
    side: 'right',
    color: 'accent',
    points: [
      'Built a Khmer Heritage Gifts browsing app with Flutter and go_router.',
      'Explored cross-platform mobile development and state management.',
    ],
  },
  {
    period: '2025',
    title: 'Year 4 — Backend & DevOps',
    org: 'ITC · GIC Department',
    side: 'left',
    color: 'primary',
    points: [
      'Hands-on with Docker, Jenkins, Ansible, and NestJS API development.',
      'Configured OpenLDAP directories and Cisco Packet Tracer network labs.',
    ],
  },
  {
    period: '2025',
    title: 'Startech Electronic Shop',
    org: 'Team Project · Frontend Developer',
    side: 'right',
    color: 'secondary',
    points: [
      'Built e-commerce frontend with Vue 3, component-driven design, and MongoDB.',
      'Integrated dynamic filtering, responsive UI, and REST API data rendering.',
    ],
  },
  {
    period: '2024',
    title: 'Cambodia Tour Booking System',
    org: 'Team Project · Full-Stack Developer',
    side: 'left',
    color: 'accent',
    points: [
      'Full-stack: Vue 3, NestJS, PostgreSQL — JWT auth, admin panel, TypeORM.',
      'Role-based access control, revenue tracking, and provider verification.',
    ],
  },
  {
    period: '2024',
    title: 'Year 3 — Joined GIC Department',
    org: 'ITC · Computer Science',
    side: 'right',
    color: 'primary',
    points: [
      'Selected Génie Informatique et Communication (GIC) as major.',
      'Picked up Vue 3 and Tailwind CSS for modern frontend development.',
    ],
  },
  {
    period: '2023',
    title: 'Year 2 — CS Fundamentals',
    org: 'ITC · Foundation Year',
    side: 'left',
    color: 'secondary',
    points: [
      'Studied advanced mathematics, data structures, and basic CS architecture.',
      'Built proficiency with C, C++, Python, and development tools like VS Code.',
    ],
  },
  {
    period: '2022',
    title: 'Year 1 — Engineering Foundations',
    org: 'ITC · Foundation Year',
    side: 'right',
    color: 'accent',
    points: [
      'Built foundations in C programming, mathematics, and algorithms.',
      'Adapted to university life and engineering problem-solving.',
    ],
  },
  {
    period: '2022',
    title: 'Entered ITC',
    org: 'Graduated High School',
    side: 'left',
    color: 'primary',
    points: [
      'Enrolled in the Institute of Technology of Cambodia.',
      'Started the journey toward a B.Eng. in Computer Science.',
    ],
  },
]
