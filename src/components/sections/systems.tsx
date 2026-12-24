import { profile } from "@/content/profile";
import { systems, type System } from "@/content/systems";
import { accents } from "@/lib/accent";
import { FlowDiagram } from "../flow-diagram";
import { Icon } from "../icon";
import { SectionHeading } from "../section-heading";

const external = { target: "_blank", rel: "noopener noreferrer" };

/** Live Demo opens the demo when there is a public address; until then it asks for a walkthrough by email. */
function SystemLinks({ system }: { system: System }) {
  const request = `mailto:${profile.email}?subject=${encodeURIComponent(`Live demo request: ${system.name}`)}`;
  return (
    <div className="flex flex-col gap-2.5 min-[420px]:flex-row">
      {system.demoUrl ? (
        <a href={system.demoUrl} {...external} className="btn btn-sm btn-primary">
          <Icon name="play" size={14} />
          Live Demo
          <span className="sr-only"> of {system.name} (opens in a new tab)</span>
        </a>
      ) : (
        <a href={request} className="btn btn-sm btn-primary">
          <Icon name="play" size={14} />
          Live Demo
          <span className="font-mono text-[0.6875rem] font-medium text-gray-300">on request</span>
          <span className="sr-only"> for {system.name}, by email</span>
        </a>
      )}
      <a href={system.repoUrl || profile.github} {...external} className="btn btn-sm btn-outline">
        <Icon name="github" size={16} />
        GitHub
        <span className="sr-only"> for {system.name} (opens in a new tab)</span>
      </a>
    </div>
  );
}

/** One case study: Problem → Architecture flow → Production hardening → links. */
function SystemCard({ system }: { system: System }) {
  const a = accents[system.accent];
  return (
    <article id={system.slug} aria-labelledby={`${system.slug}-title`} className="card reveal p-4 sm:p-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${a.line} ${a.soft} ${a.text}`}>
            <Icon name={system.icon} size={22} />
          </span>
          <div>
            <p className={`eyebrow ${a.text}`}>
              System {system.number} · {system.domain}
            </p>
            <h3 id={`${system.slug}-title`} className="mt-1.5 text-2xl font-bold text-ink">
              {system.name}
            </h3>
            <p className="mt-1 text-[0.9375rem] text-muted">{system.tagline}</p>
          </div>
        </div>
        <p className={`inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 font-mono text-xs font-medium ${a.line} ${a.soft} ${a.text}`}>
          <Icon name="check" size={14} className="shrink-0" />
          {system.proof}
        </p>
      </header>

      <div className="mt-7">
        <h4 className="eyebrow text-muted">Problem</h4>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink">{system.problem}</p>
      </div>

      <div className="mt-7">
        <h4 className="eyebrow mb-3 text-muted">Architecture flow</h4>
        <FlowDiagram name={system.slug} nodes={system.flow.nodes} edges={system.flow.edges} color={a.hex} />
      </div>

      <div className="mt-7">
        <h4 className="eyebrow text-muted">Production hardening</h4>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {system.hardening.map((item) => (
            <li key={item.title} className="rounded-xl border border-line bg-paper p-4">
              <p className="flex items-start gap-2 text-sm font-semibold text-ink">
                <span aria-hidden="true" className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`} />
                {item.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <footer className="mt-7 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {system.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        <SystemLinks system={system} />
      </footer>
    </article>
  );
}

export function Systems() {
  return (
    <section id="systems" aria-labelledby="systems-title" className="py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="systems-title"
          eyebrow="Featured systems"
          title="Three production builds, shown as systems"
          lead="Each one states the problem, shows how a request moves through it, and lists what keeps it safe in production. Select any step in a diagram to see what it does."
        />
        <div className="mt-10 grid gap-5">
          {systems.map((system) => (
            <SystemCard key={system.slug} system={system} />
          ))}
        </div>
      </div>
    </section>
  );
}
