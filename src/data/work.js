export const featured = [
  {
    slug: 'iris-cloud',
    index: '01',
    category: 'Agentic infrastructure',
    year: '2026',
    title: 'Iris Cloud',
    summary:
      'Multi-tenant AI agent platform running every user inside an isolated Firecracker microVM, governed by a custom orchestrator for boot, idle-stop, and snapshots.',
    outcomeLabel: 'Key outcomes',
    outcome:
      'Pre-warmed root disks cut post-deploy cold boots by up to 2 minutes. A LiteLLM proxy issues temporary, capped keys so real API keys never enter user VMs.',
    stack: 'Firecracker · LiteLLM · Terraform',
    figure: {
      caption: 'Fig 01 — Multi-tenant microVM orchestration',
      aside: 'Thirty Signals',
      specs: [
        { label: 'Isolation', value: 'Dedicated Firecracker microVM per user' },
        { label: 'Cold boot', value: 'Up to 2 min faster via pre-warm', accent: true },
        { label: 'Key security', value: 'Temporary, capped LiteLLM keys' },
      ],
    },
  },
  {
    slug: 'healthcare-fraud-platform',
    index: '02',
    category: 'Distributed systems',
    year: '2026',
    title: 'Healthcare Fraud Platform',
    summary:
      'Healthcare payments fraud detection platform spanning Next.js SSR, 6 Node.js microservices, and 12 durable Temporal workflows.',
    outcomeLabel: 'Reliability fix',
    outcome:
      'Diagnosed recurring 40-minute production Temporal failures caused by O(n²) data growth and gRPC limits, then built payload chunking with a hard 2 MB cap.',
    stack: 'Next.js SSR · Temporal · Node.js',
    figure: {
      caption: 'Fig 02 — Temporal payload chunking',
      aside: '6 services · 12 workflows',
      specs: [
        { label: 'Failure mode', value: '40-min failures from O(n²) payload growth' },
        { label: 'Resolution', value: 'Hard 2 MB limit per payload', accent: true },
        { label: 'Topology', value: 'Next.js SSR + 6 microservices' },
      ],
    },
  },
];

export const products = [
  {
    index: '03',
    category: 'Open source agent',
    meta: 'Serverless',
    title: 'Iris Lite',
    stack: 'Cloudflare Workers · Durable Objects · MCP',
    summary:
      'Co-developed an open-source serverless AI agent running on Cloudflare Workers and Durable Objects, adding MCP over Streamable HTTP, AES-GCM encrypted secrets, and a one-command installer.',
    footnote: 'Apache 2.0 · Thirty Signals',
    link: { label: 'View the repository', href: 'https://github.com/irisworks/iris-lite' },
  },
  {
    index: '04',
    category: 'Agentic product',
    meta: '2025–2026',
    title: 'Gotixi & 12-Node Travel Agent',
    stack: 'LangGraph · FastAPI · Astro · TypeScript',
    summary:
      'Designed a 12-node LangGraph travel-planning agent in Python and FastAPI with parallel API calls, automatic retries, multi-provider LLM fallback, and Langfuse tracing, paired with the server-rendered gotixi.com web app.',
    footnote: 'Production SSR + agent graph',
    link: { label: 'Visit gotixi.com', href: 'https://gotixi.com' },
  },
];

export const independent = [
  {
    index: '05',
    category: 'Healthcare product',
    title: 'JeevanCare — Telemedicine Platform',
    summary:
      'Patient, doctor, and admin portals for appointment booking, video consultations, and prescriptions in React.js, Node.js, and MongoDB, secured with JWT role-based access and Razorpay HMAC verification.',
    href: 'https://github.com/Ricky-saha/JeevanCare',
  },
  {
    index: '06',
    category: 'HackInvoverse 1st runner-up',
    title: 'PII Detection & Protection System',
    summary:
      'Flask and EasyOCR pipeline detecting Aadhaar, PAN, and passport IDs at 95% accuracy with selective blurring, IPFS storage using AES-encrypted CIDs, and email OTP two-factor login. Placed 2nd among 900+ teams.',
    href: 'https://github.com/Ricky-saha/PII_DETECTION_AND_PROTECTION_SYSTEM',
  },
];

export const earlierBuilds = [
  { title: 'Welth', copy: 'Personal finance manager with AI receipt scanning', stack: 'Next.js · Gemini · Prisma', repo: 'Welth' },
  { title: 'PropertyPlus', copy: 'Real estate platform with real-time buyer–owner chat', stack: 'MERN', repo: 'PropertyPlus' },
  { title: 'StudyNotion', copy: 'Ed-tech platform for creating and rating courses', stack: 'MERN', repo: 'StudyNotion' },
  { title: 'Blog Application', copy: 'Publishing platform with a rich text editor', stack: 'React · Appwrite', repo: 'Blog-Application' },
  { title: 'Messenger', copy: 'Two-way real-time chat', stack: 'React · Firebase', repo: 'Messenger' },
  { title: 'Gemini Clone', copy: 'Chat interface for Google’s Gemini API', stack: 'React · Gemini API', repo: 'Gemini-Clone' },
  { title: 'Tax Calculator', copy: 'India income tax under the old and new regimes', stack: 'React', repo: 'TaxCalculator' },
].map((build) => ({ ...build, href: `https://github.com/Ricky-saha/${build.repo}` }));
