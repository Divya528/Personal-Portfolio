import { profile } from "@/content/profile";
import { systems } from "@/content/systems";
import { accents } from "@/lib/accent";
import { Icon } from "../icon";

/** The dark readout beside the headline: the three systems and their measured test counts, each linking to its case study. */
function SystemsReadout() {
  return (
    <div className="panel-dark on-dark overflow-hidden">
      <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5 font-mono text-xs text-gray-400">
        <Icon name="terminal" size={14} />
        production-systems.log
      </div>
      <ul className="divide-y divide-hairline">
        {systems.map((system) => (
          <li key={system.slug}>
            <a href={`#${system.slug}`} className="group flex items-start gap-3 px-4 py-4 transition-colors hover:bg-surface">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: accents[system.accent].hex }} />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9375rem] font-semibold text-white">{system.name}</span>
                <span className="mt-1 flex items-start gap-1.5 font-mono text-xs leading-relaxed" style={{ color: accents[system.accent].hex }}>
                  <Icon name="check" size={13} className="mt-0.5 shrink-0" />
                  {system.proof}
                </span>
              </span>
              <Icon name="arrow" size={16} className="mt-1 shrink-0 text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="border-b border-line">
      <div className="container-page grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14 lg:py-24">
        <div>
          <p className="inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2 text-[0.8125rem] leading-snug font-medium text-ink sm:items-center sm:rounded-full">
            <span aria-hidden="true" className="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-email opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-email" />
            </span>
            <span>
              {profile.availability} <span className="text-gray-400">•</span> {profile.title}
            </span>
          </p>

          <h1 id="hero-title" className="mt-6 text-[2.125rem] leading-[1.1] font-extrabold text-ink sm:text-5xl lg:text-[3.25rem]">
            {profile.headline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro.join(" ")}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#systems" className="btn btn-primary">
              Explore Live Systems
              <Icon name="arrow" size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              <Icon name="github" size={18} />
              View GitHub &amp; Resume
            </a>
          </div>
        </div>

        <SystemsReadout />
      </div>
    </section>
  );
}
