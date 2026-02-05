export interface Project {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  role: string;
  tech: string[];
  results: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: ('fullstack' | 'backend' | 'frontend' | 'tool' | 'system')[];
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "flowdash-analytics",
    title: "FlowDash Analytics",
    tagline: "Real-time dashboard for e-commerce data visualization",
    description: "A custom analytics platform that aggregates data from multiple sources and provides real-time insights through WebSocket connections.",
    challenge: "E-commerce stores needed instant access to sales data but existing tools had high latency and couldn't handle multi-source aggregation.",
    solution: "Built a microservices-based architecture with Redis caching, WebSocket connections for live updates, and a modular dashboard system.",
    role: "Full-Stack Developer & System Architect",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Docker Compose", "AWS", "Swagger/OpenAPI"],
    results: [
      "Reduced data latency from 8s to <1s",
      "Handled 10,000+ concurrent WebSocket connections",
      "Improved decision-making speed by 40% for clients"
    ],
    demoUrl: "https://demo.flowdash.com",
    githubUrl: "https://github.com/yourusername/flowdash",
    featured: true,
    category: ["fullstack", "system"]
  },
  {
    id: 2,
    slug: "api-gateway-microservice",
    title: "API Gateway System",
    tagline: "Scalable gateway for microservices architecture",
    description: "A custom API gateway with rate limiting, authentication, request routing, and monitoring for a microservices ecosystem.",
    challenge: "Company had 15+ microservices with no unified entry point, leading to inconsistent auth and difficult monitoring.",
    solution: "Designed and implemented an API gateway with JWT validation, rate limiting per service, request/response transformation, and centralized logging.",
    role: "Backend Systems Engineer",
    tech: ["Node.js", "Express.js", "PostgreSQL", "Docker", "AWS", "Swagger/OpenAPI", "Postman", "curl"],
    results: [
      "Reduced unauthorized access attempts by 95%",
      "Improved overall API response time by 30%",
      "Enabled monitoring of 50+ metrics across all services"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/yourusername/api-gateway",
    featured: true,
    category: ["backend", "system"]
  },
  {
    id: 3,
    slug: "task-automation-saas",
    title: "TaskFlow Automation",
    tagline: "SaaS platform for workflow automation",
    description: "A no-code platform that allows businesses to automate repetitive tasks across different applications using a visual workflow builder.",
    challenge: "Small businesses struggled with manual data entry between tools like Google Sheets, Slack, and CRM systems.",
    solution: "Created a visual workflow builder with 50+ app integrations, real-time execution engine, and error handling system.",
    role: "Full-Stack Developer",
    tech: ["React", "Node.js", "PostgreSQL", "Docker", "Swagger/OpenAPI", "Postman"],
    results: [
      "Saved clients 15+ hours/week on manual tasks",
      "Processed 100,000+ automated tasks monthly",
      "Achieved 99.9% uptime over 12 months"
    ],
    demoUrl: "https://taskflow-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/taskflow",
    featured: true,
    category: ["fullstack", "system"]
  },
  {
    id: 4,
    slug: "mercury-inventory",
    title: "Mercury Inventory",
    tagline: "Warehouse ops with real-time stock tracking",
    description: "An inventory platform that syncs barcode scans with a live stock ledger, automated reorders, and audit-ready reports.",
    challenge: "Teams relied on manual spreadsheets that drifted from actual stock levels, creating costly over-orders.",
    solution: "Built a real-time inventory ledger with scan events, reconciliation tools, and automated reorder thresholds.",
    role: "Full-Stack Developer",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Docker Compose"],
    results: [
      "Reduced stock variance by 62%",
      "Cut replenishment lead time by 35%",
      "Improved audit pass rate to 99%"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/yourusername/mercury-inventory",
    featured: true,
    category: ["fullstack", "backend", "system"]
  },
  {
    id: 5,
    slug: "signalops-alerting",
    title: "SignalOps Alerting",
    tagline: "Unified incident response and alert routing",
    description: "A centralized alerting system that normalizes signals from multiple services and routes incidents by ownership and severity.",
    challenge: "On-call teams were flooded with noisy alerts and lacked consistent escalation rules.",
    solution: "Implemented alert normalization, deduplication, and routing with ownership maps and escalation policies.",
    role: "Backend Systems Engineer",
    tech: ["C#", "ASP.NET Core", "PostgreSQL", "Docker", "AWS", "Swagger/OpenAPI"],
    results: [
      "Reduced alert noise by 48%",
      "Improved MTTR by 32%",
      "Consolidated 5 tools into 1 system"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/yourusername/signalops",
    featured: true,
    category: ["backend", "system", "tool"]
  },
  {
    id: 6,
    slug: "atlas-onboarding",
    title: "Atlas Onboarding",
    tagline: "Guided onboarding that converts trials to paid",
    description: "A product onboarding experience with progressive steps, in-app checklists, and behavioral analytics.",
    challenge: "Trial users churned before reaching key activation milestones.",
    solution: "Designed a guided onboarding funnel with contextual tips, completion tracking, and personalized milestones.",
    role: "Frontend Engineer",
    tech: ["React", "TypeScript", "Node.js", "Chrome DevTools"],
    results: [
      "Increased activation rate by 28%",
      "Raised trial-to-paid conversion by 17%",
      "Reduced time-to-value by 41%"
    ],
    demoUrl: "https://atlas-onboarding-demo.vercel.app",
    githubUrl: "https://github.com/yourusername/atlas-onboarding",
    featured: false,
    category: ["frontend", "fullstack"]
  },
  {
    id: 7,
    slug: "carbon-ops",
    title: "Carbon Ops",
    tagline: "Emissions tracking for mid-market logistics",
    description: "A reporting suite for calculating shipment emissions and generating compliant sustainability reports.",
    challenge: "Logistics teams needed transparent carbon accounting without expensive enterprise tools.",
    solution: "Built an emissions engine with route modeling, factor libraries, and automated report exports.",
    role: "Full-Stack Developer",
    tech: ["Next.js", "TypeScript", "Python", "PostgreSQL", "Docker", "Swagger/OpenAPI"],
    results: [
      "Processed 2M+ shipments per month",
      "Generated compliant reports in minutes",
      "Cut manual reporting time by 70%"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/yourusername/carbon-ops",
    featured: false,
    category: ["fullstack", "system"]
  },
  {
    id: 8,
    slug: "vector-search-platform",
    title: "Vector Search Platform",
    tagline: "Semantic search for internal knowledge bases",
    description: "A retrieval system that ingests documents, generates embeddings, and powers semantic search with filters.",
    challenge: "Teams could not find critical documentation quickly across fragmented tools.",
    solution: "Built a vector pipeline with chunking, embeddings, and hybrid search for high relevance.",
    role: "Backend Engineer",
    tech: ["Python", "PostgreSQL", "SQLite", "Docker", "Swagger/OpenAPI"],
    results: [
      "Improved search relevance by 44%",
      "Cut average query time to 120ms",
      "Indexed 500k+ documents"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/yourusername/vector-search-platform",
    featured: false,
    category: ["backend", "tool", "system"]
  },
  {
    id: 9,
    slug: "pulse-payments",
    title: "Pulse Payments",
    tagline: "Subscription billing with smart dunning",
    description: "A billing engine with retries, smart dunning, and real-time revenue dashboards.",
    challenge: "Payment failures and manual invoicing created revenue leakage.",
    solution: "Implemented automated retries, dunning workflows, and a unified billing dashboard.",
    role: "Backend Engineer",
    tech: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "Swagger/OpenAPI"],
    results: [
      "Recovered 21% of failed payments",
      "Reduced manual invoicing by 80%",
      "Improved MRR visibility in real time"
    ],
    demoUrl: "",
    githubUrl: "https://github.com/yourusername/pulse-payments",
    featured: false,
    category: ["backend", "system"]
  }
];
