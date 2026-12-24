import { capabilities } from "@/content/capabilities";
import { accents } from "@/lib/accent";
import { Icon } from "../icon";
import { SectionHeading } from "../section-heading";

/** Four bento blocks of what the systems are built with. Deliberately no skill bars or percentages. */
export function Capabilities() {
  return (
    <section id="architecture" aria-labelledby="architecture-title" className="border-y border-line bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="architecture-title"
          eyebrow="Architecture · Core engineering capabilities"
          title="What the systems are built with"
          lead="The layers I work across, from the agent to the queue to the mail server."
        />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {capabilities.map((block) => {
            const a = accents[block.accent];
            return (
              <li key={block.title} className="card reveal bg-paper p-5 sm:p-7">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border bg-white ${a.line} ${a.text}`}>
                    <Icon name={block.icon} size={20} />
                  </span>
                  <h3 className="text-lg font-bold text-ink">{block.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {block.skills.map((skill) => (
                    <li key={skill} className="tag bg-white px-2.5 py-1 text-[0.8125rem]">
                      {skill}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
