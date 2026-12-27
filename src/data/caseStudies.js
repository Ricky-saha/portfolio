export const caseStudies = [
  {
    slug: 'iris-cloud',
    index: '01',
    category: 'Agentic infrastructure',
    shortTitle: 'Iris Cloud',
    // Word joiners (\u2060) keep “Multi-tenant” on one line.
    title: 'Iris Cloud: Multi\u2060-\u2060tenant Firecracker MicroVM Platform',
    intro:
      'An isolated execution environment where every user’s AI agent runs in its own Firecracker microVM, with pre-warmed cold boots and zero raw LLM keys inside the sandbox.',
    facts: [
      { label: 'Role', value: 'Architect & SDE 1' },
      { label: 'Organization', value: 'Thirty Signals' },
      { label: 'Timeline', value: 'Apr 2026 – Present' },
      { label: 'Impact', value: 'Up to 2 min faster cold boot', accent: true },
    ],
    figure: {
      caption: 'Isolation boundary: orchestrator, microVM, LiteLLM proxy',
      aside: 'Production architecture',
    },
    challenge: {
      title: 'Isolation without cold-boot drag',
      lead: 'Autonomous agents that run shell commands, edit files, and install packages cannot safely share a multi-tenant container runtime. Each tenant needed hardware-virtualized isolation, without forcing users to wait minutes after every deployment.',
      body: 'At the same time, passing raw provider API keys into user-accessible virtual machines creates an unacceptable credential-exposure surface.',
    },
    design: {
      title: 'Orchestrator, snapshots & LiteLLM proxy',
      parts: [
        {
          label: 'Lifecycle orchestrator',
          title: 'Boot, idle-stop & snapshots',
          copy: 'A dedicated orchestrator manages microVM boot, automatic idle-stop reclamation, and state snapshots. Pre-warmed root disks reduced post-deploy cold boots by up to 2 minutes.',
        },
        {
          label: 'Key governance',
          title: 'Scoped LiteLLM proxy',
          copy: 'Model traffic goes through a LiteLLM proxy that keeps real provider keys strictly outside user VMs and issues temporary, usage-capped keys instead.',
        },
      ],
    },
  },
  {
    slug: 'healthcare-fraud-platform',
    index: '02',
    category: 'Distributed systems',
    shortTitle: 'Healthcare Payments Fraud Detection',
    title: 'Healthcare Fraud Platform: Durable Workflows Under a Payload Limit',
    intro:
      'A healthcare payments fraud detection platform on Next.js SSR, 6 Node.js microservices, and 12 durable Temporal workflows, and the fix for its hardest production failure.',
    facts: [
      { label: 'Role', value: 'SDE 1' },
      { label: 'Organization', value: 'Thirty Signals' },
      { label: 'Year', value: '2026' },
      { label: 'Impact', value: '2 MB hard cap per payload', accent: true },
    ],
    figure: {
      caption: 'Payload path: services, chunker, Temporal workflows',
      aside: 'Production architecture',
    },
    challenge: {
      title: 'Workflows failing after 40 minutes',
      lead: 'Production Temporal workflows kept failing around the 40-minute mark. The cause was O(n²) growth in the data they carried, which eventually ran into gRPC payload limits.',
      body: 'Because the growth was quadratic, larger inputs reached the limit much sooner. The payload itself had to be bounded.',
    },
    design: {
      title: 'Bounded payloads across durable workflows',
      parts: [
        {
          label: 'Payload chunking',
          title: 'A hard 2 MB limit',
          copy: 'Data moving through a workflow is split into chunks, each with a hard limit of 2 MB, so no single payload can reach the gRPC ceiling.',
        },
        {
          label: 'Topology',
          title: '6 services, 12 workflows',
          copy: 'A server-rendered Next.js front end sits on 6 Node.js microservices, with long-running work handled by 12 durable Temporal workflows.',
        },
      ],
    },
  },
];
