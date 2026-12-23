export const services = [
  {
    icon: 'code',
    number: '01',
    title: 'Web & SaaS development',
    description: 'From product definition to production release: responsive web applications, SaaS dashboards, internal tools, and customer portals.',
    tags: ['Vue 3', 'TypeScript', 'REST APIs', 'SaaS platforms'],
  },
  {
    icon: 'layers',
    number: '02',
    title: 'Backend engineering',
    description: 'Maintainable services and data models built around clear business rules, secure authentication, and predictable integrations.',
    tags: ['Java', 'Spring Boot', 'SQL', 'System integration'],
  },
  {
    icon: 'cloud',
    number: '03',
    title: 'Cloud & infrastructure',
    description: 'Deployment environments that are repeatable, observable, and documented—using managed platforms where they make sense.',
    tags: ['Cloudflare', 'CloudBase', 'Linux', 'Docker'],
  },
  {
    icon: 'bot',
    number: '04',
    title: 'AI agents & automation',
    description: 'Focused AI workflows and assistants for support, knowledge retrieval, and repetitive operations, with human oversight built in.',
    tags: ['AI agents', 'Ollama', 'Private models', 'Workflows'],
  },
  {
    icon: 'phone',
    number: '05',
    title: 'WeChat Mini Programs',
    description: 'Mobile experiences for service booking, customer engagement, and business workflows within the WeChat ecosystem.',
    tags: ['Mini Programs', 'WeChat', 'API integration'],
  },
  {
    icon: 'terminal',
    number: '06',
    title: 'DevOps & automation',
    description: 'Reliable delivery pipelines, containerized environments, and automation that reduces manual work and deployment friction.',
    tags: ['CI/CD', 'Docker', 'Linux', 'Scripting'],
  },
]

export const capabilities = [
  { group: 'Frontend', items: ['Vue 3', 'TypeScript', 'Vite', 'Responsive UI', 'Component systems', 'Accessibility basics'] },
  { group: 'Backend', items: ['Java', 'Spring Boot', 'REST APIs', 'Authentication', 'Data modeling', 'Third-party integrations'] },
  { group: 'Cloud & delivery', items: ['Cloudflare Pages', 'CloudBase', 'Linux', 'Docker', 'CI/CD', 'Release automation'] },
  { group: 'AI & automation', items: ['AI agents', 'Ollama', 'Local inference', 'Knowledge retrieval', 'Workflow automation', 'Human-in-the-loop design'] },
  { group: 'WeChat', items: ['WeChat Mini Programs', 'Native UI patterns', 'API integration', 'Service workflows'] },
  { group: 'Ways of working', items: ['Technical discovery', 'Clear documentation', 'Incremental delivery', 'Remote collaboration', 'Code review', 'Handover'] },
]

export const solutions = [
  {
    icon: 'layers',
    title: 'New product build',
    description: 'Turn a defined requirement into a working web product with a focused architecture, clear milestones, and a production-ready foundation.',
    points: ['Product scope and technical plan', 'Frontend and backend implementation', 'Deployment and handover'],
  },
  {
    icon: 'workflow',
    title: 'SaaS modernization',
    description: 'Improve an existing application without a risky rewrite: strengthen the interface, simplify services, and make delivery more predictable.',
    points: ['Codebase and architecture review', 'Incremental refactoring', 'Performance and maintainability improvements'],
  },
  {
    icon: 'bot',
    title: 'AI enablement',
    description: 'Add AI where it solves a concrete problem, using controlled inputs, clear outputs, and fallback paths instead of hype-driven complexity.',
    points: ['Use-case validation', 'Agent and retrieval workflows', 'Ollama and managed-model integration'],
  },
  {
    icon: 'cloud',
    title: 'Cloud & operations',
    description: 'Move from manual server work to documented, repeatable environments with practical monitoring and safer releases.',
    points: ['Container and environment setup', 'Cloudflare or CloudBase deployment', 'Backup and recovery planning'],
  },
  {
    icon: 'globe',
    title: 'Cross-border delivery',
    description: 'Support teams operating across China and international markets with English-first communication and region-appropriate platform choices.',
    points: ['Remote collaboration', 'Domestic and overseas platform guidance', 'Clear documentation and ownership'],
  },
  {
    icon: 'shield',
    title: 'Ongoing technical support',
    description: 'Keep an existing system healthy with scoped maintenance, dependency updates, incident investigation, and automation improvements.',
    points: ['Defined support scope', 'Issue diagnosis and fixes', 'Documentation and preventative maintenance'],
  },
]

export const projects = [
  {
    label: 'SaaS product concept',
    title: 'Operations Console',
    description: 'A reference dashboard concept for monitoring projects, service health, and recurring operational tasks.',
    stack: ['Vue 3', 'TypeScript', 'Java', 'REST API'],
    visual: 'dashboard',
  },
  {
    label: 'AI workflow concept',
    title: 'Knowledge Assistant',
    description: 'A grounded assistant pattern that retrieves approved documentation and presents source-aware responses for review.',
    stack: ['AI agent', 'Ollama', 'Retrieval', 'Docker'],
    visual: 'ai',
  },
  {
    label: 'WeChat experience concept',
    title: 'Service Mini Program',
    description: 'A mobile service journey concept covering discovery, booking, status updates, and customer follow-up.',
    stack: ['WeChat', 'Mini Program', 'API integration'],
    visual: 'mobile',
  },
  {
    label: 'Infrastructure concept',
    title: 'Container Delivery Blueprint',
    description: 'A repeatable delivery pattern for building, testing, and deploying containerized services on Linux infrastructure.',
    stack: ['Docker', 'Linux', 'CI/CD', 'Cloudflare'],
    visual: 'pipeline',
  },
]
