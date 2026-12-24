import { booking, navigation, profile } from "@/content/profile";
import { ContactForm } from "../contact-form";
import { CopyEmail } from "../copy-email";
import { Icon } from "../icon";
import { SectionHeading } from "../section-heading";

const external = { target: "_blank", rel: "noopener noreferrer" };

function SocialLinks() {
  return (
    <>
      <a href={profile.github} {...external} className="btn btn-outline">
        <Icon name="github" size={18} />
        GitHub
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a href={profile.linkedin} {...external} className="btn btn-outline">
        <Icon name="linkedin" size={18} />
        LinkedIn
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </>
  );
}

export function Contact() {
  const call = booking();
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading id="contact-title" eyebrow="Contact" title="Two ways to work together" />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="card flex flex-col bg-paper p-5 sm:p-8">
            <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl border border-ai-line bg-ai-soft text-ai-ink">
              <Icon name="briefcase" size={22} />
            </span>
            <p className="eyebrow mt-5 text-ai-ink">FDE / Backend / AI roles</p>
            <h3 className="mt-1.5 text-2xl font-bold text-ink">For hiring managers</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              Hiring for a forward deployed, backend or AI engineering role? The resume has the details and the systems above are the proof. I can start in
              January 2027.
            </p>
            <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:flex-wrap">
              <a href={profile.resumePath} download={profile.resumeFileName} className="btn btn-primary">
                <Icon name="download" size={18} />
                Download Resume
              </a>
              <SocialLinks />
            </div>
          </article>

          <article className="card flex flex-col bg-paper p-5 sm:p-8">
            <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl border border-email-line bg-email-soft text-email-ink">
              <Icon name="trending" size={22} />
            </span>
            <p className="eyebrow mt-5 text-email-ink">Custom AI &amp; automation pilots</p>
            <h3 className="mt-1.5 text-2xl font-bold text-ink">For business owners</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              Missed calls, manual quoting, email that does not land, reporting done by hand? Start with a 15-minute call and a small, scoped pilot for one
              bottleneck.
            </p>
            <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row sm:flex-wrap">
              <a href={call.href} {...(call.external ? external : {})} className="btn btn-primary">
                <Icon name="calendar" size={18} />
                Book 15-Min Call
              </a>
              <SocialLinks />
            </div>
          </article>
        </div>

        <div className="card mt-5 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-[0.9375rem] font-semibold text-ink">Prefer email?</p>
            <p className="mt-0.5 text-sm text-muted">One click copies the address. Based in {profile.location}, working remotely.</p>
          </div>
          <CopyEmail email={profile.email} />
        </div>

        <div className="mt-5">
          <ContactForm to={profile.email} />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-8 text-sm text-muted">
      <div className="container-page flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display font-bold text-ink">{profile.name}</p>
          <p className="mt-0.5">{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="py-1 hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="py-1 hover:text-ink">
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
