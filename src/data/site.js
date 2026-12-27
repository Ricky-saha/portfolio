export const site = {
  name: 'Ricky Saha',
  role: 'SDE 1',
  company: 'Thirty Signals',
  base: 'Gurugram, IN',
  email: 'saharicky20@gmail.com',
  phone: { label: '+91 93547 25916', href: 'tel:+919354725916' },
  github: { label: 'github.com/Ricky-saha', href: 'https://github.com/Ricky-saha' },
  linkedin: { label: 'linkedin.com/in/ricky-saha', href: 'https://linkedin.com/in/ricky-saha' },
  x: { label: 'x.com/rickysahaaaa', href: 'https://x.com/rickysahaaaa' },
  substack: { label: 'substack.com/@rickysaha', href: 'https://substack.com/@rickysaha' },
};

// `section` is the id tracked by the scroll spy on the home page.
export const navLinks = [
  { label: 'Home', to: '/', section: 'top' },
  { label: 'Work', to: '/#work', section: 'work' },
  { label: 'About', to: '/#about', section: 'about' },
  { label: 'Notes', to: '/#notes', section: 'notes' },
  { label: 'Résumé', to: '/resume' },
  { label: 'Contact', to: '/#contact', section: 'contact' },
];

export const runtimeNodes = {
  client: {
    label: 'Client',
    copy: 'Next.js SSR, Astro, and React interfaces, shipped through OIDC-authenticated GitHub Actions pipelines.',
  },
  microvm: {
    label: 'MicroVM',
    copy: 'Every user’s agent runs in an isolated Firecracker sandbox. Pre-warmed root disks cut cold boots by up to 2 minutes.',
  },
  litellm: {
    label: 'LiteLLM',
    copy: 'Issues temporary, usage-capped keys so raw provider API keys never enter user VMs.',
  },
  temporal: {
    label: 'Temporal · MCP',
    copy: 'Durable workflows with a 2 MB cap on every payload, paired with MCP over Streamable HTTP.',
  },
};

export const disciplines = [
  {
    label: 'Sandboxed runtimes',
    title: 'MicroVMs & Edge Agents',
    copy: 'Multi-tenant execution in isolated Firecracker microVMs with pre-warmed root disks and idle-stop lifecycles, and serverless Durable Objects on Cloudflare Workers.',
  },
  {
    label: 'Durable orchestration',
    title: 'Temporal & LangGraph Pipelines',
    copy: 'Fault-tolerant Temporal workflows with bounded, chunked payloads, paired with multi-node LangGraph agents, parallel API calls, and Langfuse tracing.',
  },
  {
    label: 'MCP & model security',
    title: 'Tool Calling & Key Governance',
    copy: 'Model Context Protocol over Streamable HTTP, LiteLLM proxies issuing short-lived capped keys, and AES-GCM encrypted secrets so credentials stay protected.',
  },
  {
    label: 'Cloud & CI/CD',
    title: 'Terraform, OIDC & Observability',
    copy: '1,100+ GitHub Actions deployments (130+ to production) using OIDC, IAM, and SSM. Four products on AWS and Azure with Terraform, Certbot SSL, S3 backups, and Grafana/Loki.',
  },
];

export const experiments = [
  {
    title: 'Drops — AI Flight Deals Pipeline',
    copy: 'Fastify, MongoDB, and AdminJS, with Azure OpenAI and SerpAPI turning raw text, screenshots, and flight links into structured deals.',
    stack: 'Fastify · Azure AI',
  },
  {
    title: 'Centralized Email Management Package',
    copy: 'One abstraction across 7+ providers (SMTP, Zoho, Gmail) with dynamic placeholders, retry logic, TLS compliance, Winston, and Jest.',
    stack: 'Node.js · Jest',
  },
  {
    title: 'P2P Crypto Trading Platform',
    copy: 'Trade lifecycle management, escrow logic, wallet integration, and real-time chat via Socket.io.',
    stack: 'React · Socket.io',
  },
];

export const notes = [
  {
    title: 'Firecracker microVM cold-boot optimization',
    copy: 'Pre-warmed root disks, idle-stop reclamation, and LiteLLM key governance.',
  },
  {
    title: 'Temporal 2 MB payload chunking',
    copy: 'Eliminating 40-minute O(n²) gRPC failures in multi-service fraud pipelines.',
  },
  {
    title: 'MCP over Streamable HTTP on Durable Objects',
    copy: 'Lessons from building Iris Lite on Cloudflare Workers with AES-GCM secrets.',
  },
];
