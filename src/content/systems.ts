import type { IconName } from "@/components/icon";
import type { Accent } from "@/lib/accent";

/**
 * A box in an architecture diagram. `col` runs along the request path and
 * `row` 0 is the main path; row 1 holds supporting stores and feedback loops.
 * Keep `label` to 16 characters and `sub` to 17 so they fit the box.
 */
export type FlowNode = { id: string; label: string; sub: string; detail: string; col: number; row: 0 | 1 };

/** An arrow between two boxes. `support` draws it dashed (a lookup or feedback, not the request path). */
export type FlowEdge = { from: string; to: string; support?: boolean };

export type System = {
  slug: string;
  number: string;
  accent: Accent;
  icon: IconName;
  domain: string;
  name: string;
  tagline: string;
  /** The test and QA counts, exactly as measured. */
  proof: string;
  problem: string;
  flow: { nodes: FlowNode[]; edges: FlowEdge[] };
  hardening: { title: string; text: string }[];
  tags: string[];
  /** Leave empty until there is a public address; the button then asks for a walkthrough by email. */
  demoUrl?: string;
  /** Leave empty to link to the GitHub profile. */
  repoUrl?: string;
};

/** In display order. To add a system, append an entry; the page lays it out by itself. */
export const systems: System[] = [
  {
    slug: "seo-automation-platform",
    number: "01",
    accent: "data",
    icon: "search",
    domain: "Technical SEO · Data pipelines",
    name: "Technical SEO & Marketing Automation Platform",
    tagline: "Audits, search data and fixes as one reviewed pipeline",
    proof: "2,427 passing tests",
    problem:
      "A technical SEO audit is hundreds of checks across crawl exports and search data, usually stitched together by hand in spreadsheets. This platform runs those checks as code and keeps a person in charge of every change.",
    flow: {
      nodes: [
        { id: "crawl", label: "Screaming Frog", sub: "crawl exports", col: 0, row: 0, detail: "Crawl exports from Screaming Frog are the starting point for a site audit." },
        { id: "ingest", label: "Ingest & parse", sub: "normalised rows", col: 1, row: 0, detail: "Crawl files and search data are parsed into one consistent shape." },
        { id: "domains", label: "56 SEO domains", sub: "modular checks", col: 2, row: 0, detail: "Each SEO area is its own module, so a check can be added or changed without touching the rest." },
        { id: "gate", label: "Approval gate", sub: "human-in-the-loop", col: 3, row: 0, detail: "Proposed changes stop here until a person approves them." },
        { id: "output", label: "Fixes & reports", sub: "approved only", col: 4, row: 0, detail: "Only approved changes go out, alongside the audit report." },
        { id: "search", label: "GSC · GA4", sub: "API pipelines", col: 0, row: 1, detail: "Google Search Console and GA4 data are pulled in through their APIs." },
        { id: "reviewer", label: "Reviewer", sub: "approve · reject", col: 3, row: 1, detail: "A person reviews each proposal and approves or rejects it." },
      ],
      edges: [
        { from: "crawl", to: "ingest" },
        { from: "ingest", to: "domains" },
        { from: "domains", to: "gate" },
        { from: "gate", to: "output" },
        { from: "search", to: "ingest", support: true },
        { from: "reviewer", to: "gate", support: true },
      ],
    },
    hardening: [
      { title: "56 modular SEO domains", text: "Each audit area is isolated and tested as its own module." },
      { title: "Screaming Frog crawl parsing", text: "Crawl exports are parsed into structured records, not read by eye." },
      { title: "GSC / GA4 pipelines", text: "Search and analytics data arrive through repeatable API pipelines." },
      { title: "Human-in-the-loop gates", text: "Nothing is changed on a site without an explicit approval." },
    ],
    tags: ["Screaming Frog", "Search Console", "GA4", "ETL", "Approval gates"],
  },
  {
    slug: "mobius-mailer",
    number: "02",
    accent: "email",
    icon: "server",
    domain: "Email infrastructure · KumoMTA",
    name: "Mobius Mailer",
    tagline: "Self-hosted KumoMTA email infrastructure",
    proof: "2,103 unit + 17 live smoke tests",
    problem:
      "Sending at volume from your own IPs fails quietly: a cold IP gets throttled, a bounced address gets mailed again, a slow DNS lookup stalls a worker. Mobius Mailer puts guardrails and visibility around a self-hosted KumoMTA stack.",
    flow: {
      nodes: [
        { id: "api", label: "Send API", sub: "X-Request-Id", col: 0, row: 0, detail: "Every request gets an X-Request-Id that follows it through each later step." },
        { id: "gate", label: "Suppression gate", sub: "fail-closed check", col: 1, row: 0, detail: "Each recipient is checked against suppression. If the check cannot answer, the send is blocked, not let through." },
        { id: "warmup", label: "Warmup scheduler", sub: "IP warmup ramp", col: 2, row: 0, detail: "New sending IPs are ramped up gradually instead of being opened to full volume." },
        { id: "mta", label: "KumoMTA", sub: "SMTP delivery", col: 3, row: 0, detail: "The self-hosted MTA queues the message and delivers it over SMTP." },
        { id: "inbox", label: "Inbox providers", sub: "remote MX", col: 4, row: 0, detail: "The receiving mail servers accept, defer or bounce the message." },
        { id: "log", label: "Request log", sub: "structured logs", col: 0, row: 1, detail: "Structured log lines carry the X-Request-Id, so one send can be traced end to end." },
        { id: "list", label: "Suppression list", sub: "blocked addresses", col: 1, row: 1, detail: "Addresses that bounced or complained and must not be mailed again." },
        { id: "bounce", label: "Bounce handler", sub: "bounces · FBL", col: 3, row: 1, detail: "Bounces and complaints are processed and fed back into the suppression list." },
      ],
      edges: [
        { from: "api", to: "gate" },
        { from: "gate", to: "warmup" },
        { from: "warmup", to: "mta" },
        { from: "mta", to: "inbox" },
        { from: "api", to: "log", support: true },
        { from: "mta", to: "bounce", support: true },
        { from: "bounce", to: "list", support: true },
        { from: "list", to: "gate", support: true },
      ],
    },
    hardening: [
      { title: "SMTP / IP warmup", text: "Sending IPs ramp up on a schedule rather than all at once." },
      { title: "Fail-closed suppression", text: "If bounce or suppression state is uncertain, the message is not sent." },
      { title: "DNS / IMAP timeouts", text: "Network calls are bounded, so a slow resolver or mailbox cannot hang a worker." },
      { title: "X-Request-Id observability", text: "Structured logs tie every line to the request that caused it." },
    ],
    tags: ["KumoMTA", "SMTP", "IP warmup", "Bounce / FBL", "Structured logs"],
  },
  {
    slug: "quotering",
    number: "03",
    accent: "ai",
    icon: "bot",
    domain: "AI agents · Voice & Vision",
    name: "QuoteRing",
    tagline: "AI receptionist & Vision photo-to-quote SaaS",
    proof: "1,141 passing tests + 46 live QA checks",
    problem:
      "Service businesses lose jobs when a call goes unanswered or a quote has to wait for a site visit. QuoteRing answers the phone, collects photos of the job, and turns them into a priced quote for each business on the platform.",
    flow: {
      nodes: [
        { id: "inbound", label: "Inbound call/SMS", sub: "Twilio webhook", col: 0, row: 0, detail: "A call or text reaches a tenant's number and Twilio posts the event to the webhook." },
        { id: "idempotency", label: "Idempotency gate", sub: "dedupe on retry", col: 1, row: 0, detail: "Twilio retries webhooks. A repeated delivery is recognised and handled once, so nobody gets a duplicate reply or quote." },
        { id: "receptionist", label: "AI receptionist", sub: "LLM conversation", col: 2, row: 0, detail: "The agent runs the conversation using only that tenant's settings and data." },
        { id: "vision", label: "Vision AI", sub: "photo → findings", col: 3, row: 0, detail: "Photos sent by the customer are inspected by Vision AI and turned into structured findings." },
        { id: "quote", label: "Quote", sub: "priced line items", col: 4, row: 0, detail: "Findings are priced into line items and the quote goes back to the customer." },
        { id: "dedupe", label: "Dedupe store", sub: "seen event keys", col: 1, row: 1, detail: "Remembers which webhook events were already processed." },
        { id: "tenant", label: "Tenant isolation", sub: "per-tenant data", col: 2, row: 1, detail: "Every read and write is scoped to one tenant, so one business never sees another's calls, photos or prices." },
        { id: "pricebook", label: "Pricebook engine", sub: "rates · rules", col: 4, row: 1, detail: "Prices come from each tenant's pricebook rules." },
      ],
      edges: [
        { from: "inbound", to: "idempotency" },
        { from: "idempotency", to: "receptionist" },
        { from: "receptionist", to: "vision" },
        { from: "vision", to: "quote" },
        { from: "dedupe", to: "idempotency", support: true },
        { from: "tenant", to: "receptionist", support: true },
        { from: "pricebook", to: "quote", support: true },
      ],
    },
    hardening: [
      { title: "Multi-tenant isolation", text: "Data access is scoped per tenant on every request." },
      { title: "Twilio webhook idempotency", text: "Retried webhook deliveries are processed exactly once." },
      { title: "Vision AI photo inspection", text: "Job photos become structured findings before any pricing happens." },
      { title: "Pricebook engine", text: "Quotes are priced from each tenant's own rates and rules." },
    ],
    tags: ["Twilio", "Vision AI", "LLM agents", "Multi-tenant SaaS", "Webhooks"],
  },
];
