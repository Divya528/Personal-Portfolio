import { experience, principles, type Role } from "@/content/experience";
import { accents } from "@/lib/accent";
import { Icon } from "../icon";
import { SectionHeading } from "../section-heading";

function Step({ label, text }: { label: string; text: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
      <dt className="eyebrow pt-0.5 text-muted">{label}</dt>
      <dd className="text-[0.9375rem] leading-relaxed text-ink">{text}</dd>
    </div>
  );
}

function RoleItem({ role }: { role: Role }) {
  const dot = role.accent ? accents[role.accent].dot : "bg-gray-400";
  return (
    <li className="relative pb-8 pl-7 last:pb-0">
      {/* The rail and its marker. */}
      <span aria-hidden="true" className="absolute top-2 bottom-0 left-[5px] w-px bg-line" />
      <span aria-hidden="true" className={`absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full ring-4 ring-paper ${dot}`} />

      <article className="card reveal p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="text-base font-bold text-ink">{role.title}</h3>
          <p className="shrink-0 font-mono text-xs text-muted">{role.period}</p>
        </div>
        <p className="mt-1 text-sm font-medium text-muted">{role.company}</p>
        <dl className="mt-4 grid gap-3 border-t border-line pt-4">
          {role.problem && <Step label="Problem" text={role.problem} />}
          <Step label="Built" text={role.built} />
          <Step label="Outcome" text={role.outcome} />
        </dl>
      </article>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="experience-title"
          eyebrow="Experience & ownership"
          title="2+ years of hands-on startup engineering"
          lead="What was broken, what I built, and what changed."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
          <ol>
            {experience.map((role) => (
              <RoleItem key={`${role.company}-${role.title}`} role={role} />
            ))}
          </ol>

          <aside aria-labelledby="how-i-work-title" className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-5 sm:p-6">
              <h3 id="how-i-work-title" className="text-lg font-bold text-ink">
                How I work
              </h3>
              <ol className="mt-5 grid gap-5">
                {principles.map((principle, index) => (
                  <li key={principle.title} className="flex gap-3.5">
                    <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-paper text-ink">
                      <Icon name={principle.icon} size={18} />
                    </span>
                    <div>
                      <p className="text-[0.9375rem] font-semibold text-ink">
                        <span className="mr-2 font-mono text-xs font-medium text-muted">{String(index + 1).padStart(2, "0")}</span>
                        {principle.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{principle.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
