export const experience = [
  {
    company: 'Thirty Signals',
    role: 'SDE 1',
    period: 'Apr 2026 – Present',
    location: 'Gurugram, Haryana',
    points: [
      'Architected Iris Cloud, a multi-tenant AI agent platform running each user in an isolated Firecracker microVM, with pre-warmed root disks that cut post-deploy cold boots by up to 2 minutes.',
      'Secured LLM access with a LiteLLM proxy that keeps real API keys out of user VMs and issues temporary, capped keys.',
      'Built a healthcare payments fraud detection platform on Next.js SSR, 6 Node.js microservices, and 12 durable Temporal workflows, and fixed recurring 40-minute failures with 2 MB payload chunking.',
      'Built GitHub Actions pipelines behind 1,100+ successful deployments (130+ to production), replacing SSH keys with OIDC, scoped IAM roles, and SSM.',
      'Deployed 4 products on AWS and Azure with Terraform, Docker, and Nginx, with daily PostgreSQL backups to S3 and 15-minute disk snapshots to Azure Blob (~20 min RTO).',
      'Co-developed Iris Lite, an open-source serverless AI agent on Cloudflare Workers and Durable Objects.',
    ],
  },
  {
    company: 'Thirty Signals',
    role: 'SDE Intern',
    period: 'Dec 2025 – Mar 2026',
    location: 'Gurugram, Haryana',
    points: [
      'Designed a 12-node LangGraph travel-planning agent in Python and FastAPI that turns one request into flights, hotels, and a day-by-day itinerary.',
      'Built the gotixi.com website with server-side rendered pages in Astro, React, and TypeScript.',
      'Developed Drops, a flight deals product, end to end with Fastify, MongoDB, and AdminJS, plus an AI pipeline on Azure OpenAI and SerpAPI.',
    ],
  },
  {
    company: 'Itio Innovex Pvt Ltd',
    role: 'Node.js Developer Intern',
    period: 'Sept 2025 – Nov 2025',
    location: 'Ghaziabad, India',
    points: [
      'Built a centralized Email Management Package integrating 7+ providers with provider abstraction, template management, retry logic, and TLS compliance.',
      'Implemented logging, monitoring, and unit testing using Winston and Jest.',
      'Built a P2P crypto trading platform with trade lifecycle management, escrow logic, wallet integration, and real-time chat via Socket.io.',
    ],
  },
];

export const education = [
  {
    title: 'Maharaja Surajmal Institute of Technology',
    copy: 'B.Tech in Electronics and Communication Engineering · 8.51 CGPA',
    meta: '2022 – 2026',
  },
  {
    title: 'Modern School',
    copy: 'CBSE Class XII: 82.6% · Class X: 90.5%',
    meta: '2018 – 2021',
  },
];

export const recognition = [
  {
    title: 'Performance Bonus FY26, Thirty Signals',
    copy: 'The only intern awarded, for ownership and quality of product work',
    meta: 'Apr 2026',
  },
  {
    title: '1st Runner-up, HackInvoverse',
    copy: 'Hansraj College, University of Delhi · 900+ teams',
    meta: 'Mar 2025',
  },
  {
    title: 'Top 10, HackWithMAIT 6.0',
    copy: 'Maharaja Agrasen Institute of Technology · 3,000+ teams',
    meta: 'Mar 2025',
  },
];

export const skills = [
  { label: 'Backend', items: 'Node.js, Express.js, Fastify, FastAPI, REST APIs, Socket.io, Temporal, PostgreSQL, MySQL, MongoDB' },
  { label: 'Infra / DevOps', items: 'AWS (EC2, S3, IAM, SSM, RDS), Azure, Terraform, Docker, Nginx, GitHub Actions, Grafana, Prometheus, Loki' },
  { label: 'AI', items: 'LangGraph, LiteLLM, Langfuse, Azure OpenAI, MCP' },
  { label: 'Frontend', items: 'React.js, Next.js, Astro' },
  { label: 'Languages', items: 'C++, JavaScript, TypeScript, Python, SQL' },
];
