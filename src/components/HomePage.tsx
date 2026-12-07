import type { Dict } from "@/content/id";
import { buildJsonLd } from "@/lib/seo";
import type { Lang } from "@/lib/site";
import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { PageEffects } from "./PageEffects";
import { Process } from "./Process";
import { Services } from "./Services";
import { SmoothScroll } from "./SmoothScroll";
import { Work } from "./Work";

export function HomePage({ lang, dict }: { lang: Lang; dict: Dict }) {
  const jsonLd = JSON.stringify(buildJsonLd(lang, dict)).replace(/</g, "\\u003c");

  return (
    <div id="top">
      {/* shared icon sprite, referenced with <use href="#i-..."> */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol id="i-arrow" viewBox="0 0 16 16">
          <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
        <symbol id="i-ext" viewBox="0 0 16 16">
          <path d="M5 11l6-6M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </symbol>
      </svg>

      <a className="skip" href="#main">
        {dict.nav.skip}
      </a>
      <Nav lang={lang} dict={dict.nav} />
      <main id="main">
        <Hero dict={dict.hero} />
        <Services dict={dict.services} />
        <Work dict={dict.work} moreDict={dict.more} />
        <Process dict={dict.process} />
        <About about={dict.about} cc={dict.cc} />
        <Contact dict={dict.contact} />
      </main>
      <Footer dict={dict.footer} />

      <PageEffects />
      <SmoothScroll />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </div>
  );
}
