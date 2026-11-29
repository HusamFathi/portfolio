import { Nav } from "@/components/Nav";
import { RevealObserver } from "@/components/Reveal";
import { About } from "@/components/sections/About";
import { Capabilities } from "@/components/sections/Capabilities";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { navItems, profile, sections } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Nav items={navItems} brand={profile.greetingName} title={profile.title} hireHref={`#${sections.contact.id}`} />
      <RevealObserver />

      <main id="top" className="flex-1">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Capabilities />
        <Contact />
      </main>

      <footer className="border-t border-line">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="t-label">© 2026 {profile.name}</p>
          <a href="#top" className="t-label u-link inline-block py-1.5 hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
