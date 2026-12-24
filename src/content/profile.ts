/**
 * Who the site is about. Change a fact here and it changes everywhere
 * (the page, the metadata, the share image and the structured data).
 */
export const profile = {
  name: "Metta Divya",
  monogram: "MD",
  title: "Forward Deployed & AI Automation Engineer",
  availability: "Available Immediately (Jan 2027)",
  headline: "I build reliable AI agents, email infrastructure, and automated workflows that solve real business bottlenecks.",
  intro: [
    "2+ years of end-to-end production ownership across APIs, webhooks, KumoMTA deliverability, and Vision/LLM systems.",
    "Every system ships with tests, observability and guardrails, because it has to keep working after launch.",
  ],
  description:
    "Metta Divya builds AI agents, self-hosted KumoMTA email infrastructure and automated SEO and data workflows, with 2+ years of end-to-end production ownership.",
  email: "divyametta2000@gmail.com",
  phone: "+91 9346797547",
  linkedin: "https://linkedin.com/in/mettadivya",
  github: "https://github.com/Divya528",
  location: "Andhra Pradesh, India",
  /**
   * A scheduling link (Calendly, Cal.com, Google Calendar…) for the
   * "Book 15-Min Call" buttons. While it is empty, those buttons open an email
   * with the subject filled in instead.
   */
  bookingUrl: "",
  /** The file in /public that the Download Resume buttons serve. */
  resumePath: "/resume/Metta_Divya_Resume.pdf",
  resumeFileName: "Metta_Divya_Resume.pdf",
} as const;

/** Where the "Book 15-Min Call" buttons go, and whether that is another site. */
export function booking(): { href: string; external: boolean } {
  if (profile.bookingUrl) return { href: profile.bookingUrl, external: true };
  return { href: `mailto:${profile.email}?subject=${encodeURIComponent("15-minute intro call")}`, external: false };
}

export const navigation = [
  { id: "systems", label: "Systems" },
  { id: "architecture", label: "Architecture" },
  { id: "experience", label: "Experience" },
] as const;
