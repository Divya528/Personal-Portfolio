/** The mono label, heading and optional lead paragraph that open every section. */
export function SectionHeading({ eyebrow, title, lead, id }: { eyebrow: string; title: string; lead?: string; /** Used by the section's aria-labelledby. */ id: string }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow text-muted">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-bold text-ink sm:text-4xl">
        {title}
      </h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}
