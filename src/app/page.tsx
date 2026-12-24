import { Header } from "@/components/header";
import { Capabilities } from "@/components/sections/capabilities";
import { Contact, Footer } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Systems } from "@/components/sections/systems";
import { capabilities } from "@/content/capabilities";
import { profile } from "@/content/profile";
import { jsonLd, siteUrl } from "@/lib/site";

/** Person and WebSite structured data, built only from the details in the content files. */
function structuredData() {
  const base = siteUrl()?.origin;
  const person = {
    "@type": "Person",
    ...(base ? { "@id": `${base}/#person`, url: base } : {}),
    name: profile.name,
    givenName: "Divya",
    familyName: "Metta",
    jobTitle: profile.title,
    description: profile.description,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: { "@type": "PostalAddress", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "Aaga Tech" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Sri Sivani College of Engineering" },
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: capabilities.flatMap((block) => block.skills),
  };
  const website = {
    "@type": "WebSite",
    ...(base ? { "@id": `${base}/#website`, url: base, author: { "@id": `${base}/#person` } } : {}),
    name: `${profile.name} — Portfolio`,
    description: profile.description,
    inLanguage: "en",
  };
  return { "@context": "https://schema.org", "@graph": [person, website] };
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData()) }} />
      <Header />
      <main id="main">
        <Hero />
        <Systems />
        <Capabilities />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
