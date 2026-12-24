import type { IconName } from "@/components/icon";
import type { Accent } from "@/lib/accent";

export type Role = {
  company: string;
  title: string;
  period: string;
  current?: boolean;
  accent?: Accent;
  /** Problem → System built → Outcome. Short roles can leave the problem out. */
  problem?: string;
  built: string;
  outcome: string;
};

/** Newest first. To add a role, add an entry at the top. */
export const experience: Role[] = [
  {
    company: "Aaga Tech",
    title: "Software Engineer · Email Infrastructure & Deliverability",
    period: "Apr 2025 – Present",
    current: true,
    accent: "email",
    problem:
      "Outbound email ran on self-hosted servers where every sending IP, domain and DNS record had to be right, and deferrals and bounces were only visible in raw logs.",
    built:
      "Configured and maintain KumoMTA on Linux: sending IPs and pools, SMTP settings, SPF, DKIM, DMARC and PTR, IP warm-up with traffic controls, and feedback-loop and suppression handling.",
    outcome:
      "Sending domains and IPs are authenticated end to end, warm-up runs under controlled traffic, and bounces and complaints are investigated from logs and fed into suppression.",
  },
  {
    company: "Aaga Tech",
    title: "Software Engineer · Automation, Data & SEO Operations",
    period: "Apr 2025 – Present",
    current: true,
    accent: "data",
    problem:
      "Lead and email data arrived in inconsistent formats, and indexing checks, CRM lead routing and reporting were repeated by hand.",
    built:
      "AWS Lambda and S3 workflows that clean and normalise lead and email data, Snowflake reporting, Google Search Console indexing checks, and Zoho CRM lead workflows across WordPress and Shopify sites.",
    outcome:
      "Repeated manual steps in campaigns, lead handling and reporting now run as workflows, integrated across CRM, e-commerce and POS processes.",
  },
  {
    company: "Aaga Tech",
    title: "Software Developer Intern",
    period: "Jan 2025 – Mar 2025",
    built: "REST APIs in Spring Boot and Node.js with JWT authentication and role-based access control.",
    outcome: "Shipped backend work through Git, GitHub and Agile sprints, and optimised slow SQL queries.",
  },
  {
    company: "Bluestock Fintech",
    title: "Software Development Engineer Intern",
    period: "Jan 2025 – Feb 2025",
    built: "REST APIs and database models in Python, Django and PostgreSQL.",
    outcome: "Supported authentication, debugging and sprint delivery.",
  },
];

export const principles: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Ship Fast with Guardrails",
    icon: "zap",
    text: "Small releases behind tests, idempotent handlers and fail-closed defaults, so speed does not depend on luck.",
  },
  {
    title: "Observability by Default",
    icon: "activity",
    text: "Request ids, structured logs and smoke checks go in with the first endpoint, not after the first incident.",
  },
  {
    title: "Business ROI First",
    icon: "trending",
    text: "Start from the bottleneck that costs time or revenue, then build the smallest system that removes it.",
  },
];
