import type { IconName } from "@/components/icon";
import type { Accent } from "@/lib/accent";

export type Capability = { title: string; icon: IconName; accent: Accent; skills: string[] };

/** Four blocks, no percentages. To add a skill, add it to the right list. */
export const capabilities: Capability[] = [
  {
    title: "AI Agents & Automation",
    icon: "bot",
    accent: "ai",
    skills: ["LLM Orchestration", "Vision AI", "Webhook Pipelines", "Prompt Versioning", "Human-in-the-Loop Gates"],
  },
  {
    title: "Backend & Distributed Systems",
    icon: "layers",
    accent: "ai",
    skills: ["Node.js", "TypeScript", "NestJS", "Fastify", "PostgreSQL", "Prisma", "Redis Queues", "Idempotency"],
  },
  {
    title: "Email & Cloud Infrastructure",
    icon: "server",
    accent: "email",
    skills: ["KumoMTA", "SMTP / SPF / DKIM / DMARC", "IP Warmup", "Docker", "Linux Ops", "AWS"],
  },
  {
    title: "Data & Growth Engineering",
    icon: "chart",
    accent: "data",
    skills: ["Technical SEO Audits", "GSC / GA4 APIs", "ETL Pipelines", "Multi-Tenant SaaS"],
  },
];
