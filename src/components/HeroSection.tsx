import { SITE_CONFIG } from "@/data/portfolio";
import { ArrowDownIcon, NorthEastIcon } from "./Icons";

export function HeroSection() {
  return (
    <section className="hero-mesh text-light-on-primary px-6 md:px-16 lg:px-24 py-20 md:py-28 min-h-[620px] flex flex-col justify-between">
      <div className="max-w-5xl flex flex-col gap-6">
        <p className="font-mono text-label-sm text-light-on-primary/95 uppercase tracking-widest">
          B2B Lead Generation · SEO / AEO · Performance Marketing
        </p>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance max-w-4xl">
          Lead generation that fills your sales calendar.
        </h1>
        <p className="font-body text-body-lg text-light-on-primary/95 text-pretty max-w-2xl">
          I generate qualified leads through LinkedIn, email, SEO, local search,
          and paid ads—handing your team warm enquiries across the USA, Canada,
          UK, India, and the GCC.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-on-primary"
          >
            <span>see my work &gt;</span>
          </a>

          <a
            href={SITE_CONFIG.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary border border-light-on-primary/30 px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-teal-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-on-primary"
          >
            <span>Hire me on Upwork</span>
            <NorthEastIcon className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-light-on-primary/20 pt-6">
        <a
          href="#services"
          aria-label="Scroll to services"
          className="inline-flex items-center gap-2 text-light-on-primary hover:opacity-85 transition-opacity"
        >
          <ArrowDownIcon className="w-6 h-6 animate-bounce" />
          <span className="font-mono text-label-sm">scroll to explore</span>
        </a>
        <span className="font-mono text-label-sm text-light-on-primary/95 tabular-nums">
          10+ yrs · 200+ meetings · 34 client projects
        </span>
      </div>
    </section>
  );
}
