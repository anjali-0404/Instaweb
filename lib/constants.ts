export interface Connector {
  id: string;
  name: string;
  category: string;
  iconName: string;
  status: "Active" | "Syncing" | "Connected";
  syncRate: string;
  color: string;
}

export interface FeatureModule {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string; change: string }[];
  highlights: string[];
}

export interface BentoItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  colSpan?: string;
  rowSpan?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export const INTEGRATION_CONNECTORS: Connector[] = [
  { id: "fb", name: "Facebook Ads", category: "Social Marketing", iconName: "Facebook", status: "Active", syncRate: "< 1s sync", color: "#1877F2" },
  { id: "indiamart", name: "IndiaMART", category: "B2B Marketplace", iconName: "Store", status: "Connected", syncRate: "Real-time", color: "#FF6F00" },
  { id: "acres", name: "99acres", category: "Real Estate", iconName: "Building", status: "Active", syncRate: "< 2s sync", color: "#0078DB" },
  { id: "housing", name: "Housing.com", category: "Property Portal", iconName: "Home", status: "Active", syncRate: "Instant", color: "#E03B52" },
  { id: "magicbricks", name: "MagicBricks", category: "Real Estate Portal", iconName: "Building2", status: "Connected", syncRate: "< 1s sync", color: "#D32F2F" },
  { id: "justdial", name: "JustDial", category: "Local Directory", iconName: "PhoneCall", status: "Active", syncRate: "Instant", color: "#0072BB" },
  { id: "gforms", name: "Google Forms", category: "Survey & Forms", iconName: "FileSpreadsheet", status: "Active", syncRate: "Instant", color: "#0F9D58" },
  { id: "webforms", name: "Website Forms", category: "Inbound Leads", iconName: "Globe", status: "Connected", syncRate: "< 0.5s sync", color: "#6366F1" },
  { id: "whatsapp", name: "WhatsApp Business", category: "Messaging API", iconName: "MessageSquare", status: "Active", syncRate: "Live Webhook", color: "#25D366" },
  { id: "csv", name: "CSV / Excel Engine", category: "Data Import", iconName: "FileText", status: "Syncing", syncRate: "Batch Parser", color: "#107C41" },
  { id: "api", name: "REST & GraphQL APIs", category: "Custom Dev", iconName: "Code2", status: "Active", syncRate: "10k req/min", color: "#06B6D4" },
  { id: "webhooks", name: "Real-time Webhooks", category: "Automation", iconName: "Webhook", status: "Active", syncRate: "0.2ms latency", color: "#7C3AED" },
];


export const CRM_MODULES: FeatureModule[] = [
  {
    id: "leads",
    title: "Lead Management 360°",
    subtitle: "Turn Raw Prospects into Loyal High-Value Customers",
    description: "Capture leads from 12+ automated connectors instantly. Track custom pipelines, auto-assign leads by AI scoring, and trigger automated follow-ups across WhatsApp & Email.",
    metrics: [
      { label: "Avg Conversion Boost", value: "+48%", change: "vs manual CRM" },
      { label: "Lead Response Time", value: "< 30s", change: "Automated instant reply" },
      { label: "Pipelines Managed", value: "100K+", change: "Active deals track" },
    ],
    highlights: [
      "AI-driven lead scoring & prioritization engine",
      "Dynamic Kanban & List pipeline views",
      "Multi-channel automated follow-up workflows",
      "Omnichannel communication timeline",
    ],
  },
  {
    id: "hrms",
    title: "Enterprise HRMS Engine",
    subtitle: "Empower Your Workforce with Automated Operations",
    description: "Streamline employee onboarding, automated biometric attendance, leave approvals, performance tracking, and payroll-ready audit workflows.",
    metrics: [
      { label: "Payroll Processing Time", value: "5 Mins", change: "95% time saved" },
      { label: "Attendance Accuracy", value: "99.9%", change: "Geo-fence & Biometric" },
      { label: "Active Employees", value: "250K+", change: "Across 40+ countries" },
    ],
    highlights: [
      "Automated attendance & leave management",
      "One-click payroll calculations with tax breakdown",
      "KPI & OKR performance appraisal meters",
      "Self-service employee portal & mobile check-in",
    ],
  },
  {
    id: "invoicing",
    title: "Smart Invoicing & Revenue OS",
    subtitle: "Get Paid Faster with Automated Billing Pipelines",
    description: "Generate professional GST & international compliant invoices automatically. Track receivables, set up automated payment reminders, and view real-time revenue analytics.",
    metrics: [
      { label: "DSO Reduction", value: "-14 Days", change: "Faster payment collection" },
      { label: "Automated Reminders", value: "100%", change: "Zero overdue oversight" },
      { label: "Revenue Invoiced", value: "$1.4B+", change: "Processed securely" },
    ],
    highlights: [
      "Automated recurring subscriptions & retainer invoices",
      "Multi-currency & GST/Tax compliant calculation",
      "Integrated payment gateways (Stripe, Razorpay, UPI)",
      "Real-time cash flow forecasting dashboards",
    ],
  },
];

export const BENTO_FEATURES: BentoItem[] = [
  {
    id: "analytics",
    title: "Real-time Operations Analytics",
    description: "Live interactive telemetry showing revenue growth, conversion velocity, and team performance metrics.",
    tag: "Intelligence",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: "automation",
    title: "Autonomous Trigger Workflows",
    description: "Drag-and-drop workflow builder that executes multi-step actions across marketing, HR, and sales.",
    tag: "Automation",
    colSpan: "col-span-1",
  },
  {
    id: "security",
    title: "Bank-Grade Encryption",
    description: "SOC2 Type II certified, end-to-end 256-bit AES data encryption with strict field-level security.",
    tag: "Security",
    colSpan: "col-span-1",
  },
  {
    id: "cloud",
    title: "Global Multi-Region Cloud",
    description: "99.99% uptime guarantee powered by distributed edge infrastructure with automatic instant failover.",
    tag: "Infrastructure",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: "rbac",
    title: "Role-Based Access Control",
    description: "Granular hierarchy controls, permission matrixes, and audit trails for enterprise compliance.",
    tag: "Governance",
    colSpan: "col-span-1",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "OmniSync unified our lead response team across 4 Indian metros. Our response time dropped from 2 hours to 20 seconds, doubling our real estate conversions.",
    author: "Vikram Malhotra",
    role: "VP of Sales & Growth",
    company: "Apex Infra Realty",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 5,
  },
  {
    id: "2",
    quote: "Managing 400+ employees and our invoicing in separate tools was a nightmare. OmniSync HRMS and Billing brought everything into one single tab.",
    author: "Ananya Sharma",
    role: "Chief Operating Officer",
    company: "NexGen Logistics",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    rating: 5,
  },
  {
    id: "3",
    quote: "The instant WhatsApp lead capture from Housing.com and 99acres is game-changing. Our sales reps never miss a single qualified lead now.",
    author: "Rohan Deshmukh",
    role: "Director of Digital Marketing",
    company: "MetroSpaces",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
  },
];

export const HERO_STATS = [
  { label: "Uptime SLA", value: "99.99%", suffix: "" },
  { label: "Pipeline Managed", value: "$4.8B", suffix: "+" },
  { label: "Leads Processed", value: "50M", suffix: "+" },
  { label: "Active Enterprise Teams", value: "12,500", suffix: "+" },
];
