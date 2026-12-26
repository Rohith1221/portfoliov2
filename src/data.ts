export const profile = {
  name: 'Margani Rohith',
  role: 'Software Development Engineer',
  company: 'Jio Platforms',
  location: 'Mumbai, India',
  email: 'marganirohith2000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/margani-rohith/',
  github: 'https://github.com/Rohith1221',
  summary:
    'Backend engineer with 3.2 years at Jio Platforms specializing in high-performance APIs, real-time systems, and distributed architectures. Built scalable services and an LLM gateway with caching and security guardrails. Skilled in Node.js, Redis, Docker, Kubernetes, and ELK Stack.',
}

export const heroStats = [
  { value: '94%', label: 'faster p95 response (50s to 3s)' },
  { value: '20+', label: 'concurrent WebRTC camera streams' },
  { value: '50K+', label: 'daily transactions served' },
]

export type TimelineItem = {
  period: string
  title: string
  org: string
  place: string
  kind: 'work' | 'education'
}

export const career: TimelineItem[] = [
  {
    period: 'Aug 2019 – May 2023',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'Indian Institute of Information Technology Kottayam',
    place: 'Kerala, India',
    kind: 'education',
  },
  {
    period: 'Jan 2023 – Mar 2023',
    title: 'React Developer',
    org: 'TGH Tech',
    place: 'Kochi, Kerala',
    kind: 'work',
  },
  {
    period: 'Oct 2023 – Present',
    title: 'Software Development Engineer',
    org: 'Jio Platforms Limited',
    place: 'Mumbai, India',
    kind: 'work',
  },
]

export type Experience = {
  role: string
  company: string
  org: string
  period: string
  place: string
  tracks: { name: string; period: string; points: string[] }[]
}

export const experience: Experience[] = [
  {
    role: 'Software Development Engineer',
    company: 'Jio',
    org: 'Jio Platforms Limited',
    period: 'Oct 2023 – Present',
    place: 'Mumbai, India',
    tracks: [
      {
        name: 'AnyTrac – Real-Time Inventory Platform',
        period: 'Jan 2024 – Present',
        points: [
          'Architected high-throughput RESTful APIs serving MySQL and Oracle backends, enabling real-time stock tracking for 10+ business units processing 50K+ daily transactions.',
          'Deployed Node.js microservices on RHEL servers with PM2 and NGINX; optimized SQL queries and indexing strategies, reducing p95 response time by 94% (50s to 3s) and integrated ELK Stack observability that cut mean time to resolution by 50–60%.',
        ],
      },
      {
        name: 'Real-Time Video Analytics Pipeline',
        period: 'Jan 2026 – Present',
        points: [
          'Orchestrated a low-latency video streaming pipeline using MediaMTX and Docker, converting RTSP feeds to WebRTC with sub-second end-to-end latency for 20+ concurrent camera streams.',
          'Engineered a fault-tolerant persistence layer that auto-recovers camera streams across container and server restarts, maintaining 99.5%+ uptime in production.',
        ],
      },
      {
        name: 'Scholarship Evaluation System – Reliance Foundation',
        period: 'Sept 2025 – Present',
        points: [
          'Delivered RESTful APIs for multi-category student scoring via UI forms and bulk Excel ingestion handling 500+ evaluations per cycle; diagnosed and resolved critical Forcepoint proxy issues, achieving zero-downtime deployment on production Linux VMs.',
        ],
      },
      {
        name: 'HR Buddy – Internal HR Platform',
        period: 'Jan 2026 – Present',
        points: [
          'Developed backend services using Python and FastAPI, building RESTful wrapper APIs to integrate and simplify access to underlying enterprise services.',
          'Implemented request validation, error handling, authentication, and response transformation across APIs, improving consistency and maintainability for consuming applications.',
        ],
      },
    ],
  },
  {
    role: 'React Developer',
    company: 'TGH Tech',
    org: 'TGH Tech',
    period: 'Jan 2023 – Mar 2023',
    place: 'Kochi, Kerala',
    tracks: [
      {
        name: 'Forms & CMS-driven pages',
        period: 'Jan 2023 – Mar 2023',
        points: [
          'Streamlined form rendering using Formik and RegEx, reducing client-side errors by 40% and improving submission throughput by 25%; integrated Storyblok CMS API for dynamic blog pages, boosting organic traffic by 20%.',
        ],
      },
    ],
  },
]

export type ProjectTag = 'Personal' | 'Professional' | 'AI' | 'Real-time' | 'Observability' | 'APIs'

export type Project = {
  id: string
  title: string
  tagline: string
  context: string
  date: string
  tags: ProjectTag[]
  stack: string[]
  contributions: string[]
  highlight: string
  links: { label: string; href: string; kind: 'github' | 'demo' }[]
}

export const projects: Project[] = [
  {
    id: 'llmshield',
    title: 'LLMShield',
    tagline: 'OpenAI-compatible AI gateway with PII guardrails, semantic caching and cost-aware routing.',
    context: 'Personal project',
    date: 'Mar 2026',
    tags: ['Personal', 'AI', 'Real-time', 'APIs'],
    stack: ['Fastify', 'Redis', 'PostgreSQL', 'Prisma', 'Next.js', 'Socket.io'],
    highlight: 'sub-50ms P99 on cache hits',
    contributions: [
      'Architected an OpenAI-compatible API gateway that intercepts, sanitizes, and routes LLM requests, enforcing PII guardrails to block sensitive data exfiltration to external providers.',
      'Implemented Redis-based semantic caching with SHA-256 content hashing, achieving sub-50ms P99 latency on cache hits and reducing downstream API costs by up to 100% for repeated queries.',
      'Designed a cost-aware model routing engine that dynamically selects optimal LLM providers based on prompt token count and complexity, reducing average inference cost by 30%.',
      'Built a real-time observability dashboard using Socket.io and Next.js, streaming token usage, latency percentiles, cache hit ratios, and per-request cost metrics to operators.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Rohith1221/LLMShield', kind: 'github' }],
  },
  {
    id: 'devtrack',
    title: 'DevTrack Cloud',
    tagline: 'Plug-and-play logging SDK and multi-tenant ELK ingestion pipeline for Node.js services.',
    context: 'Personal project',
    date: 'Aug 2025',
    tags: ['Personal', 'Observability', 'APIs'],
    stack: ['Node.js', 'Express', 'ELK', 'Docker', 'React', 'Linux VPS'],
    highlight: 'tenant-isolated Elasticsearch indices',
    contributions: [
      'Engineered a plug-and-play logging SDK and backend ingestion pipeline to centralize structured logs and metrics from distributed Node.js services.',
      'Designed multi-tenant architecture with ELK-based observability, tenant-isolated Elasticsearch indices, and Dockerized microservices for horizontally scalable deployment on Linux VMs.',
    ],
    links: [{ label: 'Live demo', href: 'https://preview--devtrack-stellar-view.lovable.app/', kind: 'demo' }],
  },
  {
    id: 'anytrac',
    title: 'AnyTrac',
    tagline: 'Real-time inventory platform tracking stock for 10+ business units.',
    context: 'Jio Platforms',
    date: 'Jan 2024 – Present',
    tags: ['Professional', 'Real-time', 'Observability', 'APIs'],
    stack: ['Node.js', 'MySQL', 'Oracle', 'PM2', 'NGINX', 'RHEL', 'ELK Stack'],
    highlight: 'p95 cut from 50s to 3s',
    contributions: experience[0].tracks[0].points,
    links: [],
  },
  {
    id: 'video-pipeline',
    title: 'Real-Time Video Analytics Pipeline',
    tagline: 'RTSP to WebRTC streaming with sub-second latency and self-healing streams.',
    context: 'Jio Platforms',
    date: 'Jan 2026 – Present',
    tags: ['Professional', 'Real-time'],
    stack: ['MediaMTX', 'Docker', 'RTSP', 'WebRTC'],
    highlight: '99.5%+ uptime in production',
    contributions: experience[0].tracks[1].points,
    links: [],
  },
  {
    id: 'scholarship',
    title: 'Scholarship Evaluation System',
    tagline: 'Multi-category scoring APIs for Reliance Foundation with bulk Excel ingestion.',
    context: 'Jio Platforms · Reliance Foundation',
    date: 'Sept 2025 – Present',
    tags: ['Professional', 'APIs'],
    stack: ['REST APIs', 'Excel ingestion', 'Linux VMs'],
    highlight: '500+ evaluations per cycle',
    contributions: experience[0].tracks[2].points,
    links: [],
  },
  {
    id: 'hr-buddy',
    title: 'HR Buddy',
    tagline: 'Internal HR platform with FastAPI wrapper services over enterprise systems.',
    context: 'Jio Platforms',
    date: 'Jan 2026 – Present',
    tags: ['Professional', 'APIs'],
    stack: ['Python', 'FastAPI', 'REST APIs'],
    highlight: 'validation, auth & response shaping',
    contributions: experience[0].tracks[3].points,
    links: [],
  },
]

export const projectFilters: ('All' | ProjectTag)[] = [
  'All',
  'Personal',
  'Professional',
  'AI',
  'Real-time',
  'Observability',
  'APIs',
]

export const skillGroups = [
  { name: 'Languages', icon: 'code', items: ['C', 'C++', 'Python', 'JavaScript', 'SQL'] },
  {
    name: 'Frameworks & Libraries',
    icon: 'layers',
    items: ['React', 'Redux', 'Node.js', 'Express.js', 'FastAPI', 'Next.js', 'Socket.io'],
  },
  { name: 'Databases & Caching', icon: 'database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'Redis'] },
  {
    name: 'Messaging & DevOps',
    icon: 'cloud',
    items: [
      'Apache Kafka',
      'Docker',
      'Kubernetes',
      'PM2',
      'NGINX',
      'Linux (RHEL)',
      'Git',
      'ELK Stack',
      'Microsoft Azure',
    ],
  },
  { name: 'Security & Auth', icon: 'shield', items: ['JWT', 'OAuth 2.0'] },
] as const

export const achievements: { text: string; link?: { label: string; href: string } }[] = [
  {
    text: 'Secured 1st Place at the HackVision Hackathon by Hacker’s Unity, earning a Certificate of Excellence and outperforming 400+ participants across 100+ projects (Apr 2026).',
  },
  {
    text: 'Co-authored a published book chapter on decentralized file sharing using IPFS and blockchain; later cited in the conference paper “BlockCrate: A Blockchain-Based Asset Sharing and Management Solution”.',
    link: {
      label: 'Read the chapter',
      href: 'https://www.researchgate.net/publication/380326159_Decentralized_file_sharing_system_based_on_IPFS_and_blockchain',
    },
  },
  { text: 'Awarded A+ performance rating for two consecutive years at Jio Platforms Limited.' },
  { text: 'Achieved 5-star Problem Solving rating on HackerRank.' },
  { text: 'Ranked 2,227 out of 17,519 participants in Newton’s Coding Challenge (Jan 2022).' },
  { text: 'Selected among top 8 out of 156 participants in Internathon 6.0 by HarbourX (Nov 2021).' },
  { text: 'Secured rank 3,652 (240/300) in Code Kaze 2021; qualified Round 1 of TCS CodeVita Season 9 (2020).' },
]

export const blogStubs = [
  {
    title: 'Semantic caching for LLM gateways',
    blurb: 'Notes from building LLMShield: hashing prompts, cache hit ratios and where caching stops paying off.',
  },
  {
    title: 'From 50 seconds to 3: tuning a p95',
    blurb: 'Query plans, indexes and the observability that made the slow paths visible.',
  },
  {
    title: 'RTSP to WebRTC without the drama',
    blurb: 'Running MediaMTX in Docker and keeping camera streams alive across restarts.',
  },
]
