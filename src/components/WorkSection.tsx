import {
  CASE_STUDIES,
  PARTNER_LOGOS_LINE,
  type CaseStudyTheme,
} from "@/data/portfolio";
import { NorthEastIcon } from "./Icons";

const CASE_THEME_CLASSES: Record<
  CaseStudyTheme,
  {
    card: string;
    category: string;
    title: string;
    icon: string;
    metric: string;
    summary: string;
    footer: string;
  }
> = {
  charcoal: {
    card: "bg-charcoal-case text-light-on-primary",
    category: "text-light-inverse-primary",
    title: "text-light-on-primary",
    icon: "text-light-on-primary/80",
    metric: "text-light-on-primary",
    summary: "text-light-on-primary/90",
    footer: "text-light-inverse-primary",
  },
  cobalt: {
    card: "bg-cobalt-case text-light-on-primary",
    category: "text-light-on-primary/90",
    title: "text-light-on-primary",
    icon: "text-light-on-primary/80",
    metric: "text-light-on-primary",
    summary: "text-light-on-primary/90",
    footer: "text-light-on-primary/90",
  },
  plum: {
    card: "bg-plum-brand text-light-on-secondary",
    category: "text-light-on-secondary/90",
    title: "text-light-on-secondary",
    icon: "text-light-on-secondary/80",
    metric: "text-light-on-secondary",
    summary: "text-light-on-secondary/90",
    footer: "text-light-on-secondary/90",
  },
  stone: {
    card: "bg-light-surface-container-high text-light-on-surface",
    category: "text-light-on-surface-variant",
    title: "text-light-on-surface",
    icon: "text-light-on-surface-variant",
    metric: "text-light-primary",
    summary: "text-light-on-surface-variant",
    footer: "text-light-on-surface-variant",
  },
  terracotta: {
    card: "bg-light-tertiary-container text-light-on-tertiary",
    category: "text-light-on-tertiary/90",
    title: "text-light-on-tertiary",
    icon: "text-light-on-tertiary/85",
    metric: "text-light-on-tertiary",
    summary: "text-light-on-tertiary/95",
    footer: "text-light-on-tertiary/90",
  },
  teal: {
    card: "bg-light-surface-variant text-light-on-surface",
    category: "text-light-on-surface-variant",
    title: "text-light-on-surface",
    icon: "text-light-on-surface-variant",
    metric: "text-light-primary",
    summary: "text-light-on-surface-variant",
    footer: "text-light-on-surface-variant",
  },
};

export function WorkSection() {
  return (
    <section
      id="work"
      className="bg-light-surface-container-lowest px-6 md:px-16 lg:px-24 py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-teal-brand text-balance">
            proven across industries
          </h2>
          <span className="font-mono text-label-sm text-light-on-surface-variant">
            SELECTED OUTCOMES · 2016–2026
          </span>
        </div>

        {/* 3x2 Color-Blocked Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {CASE_STUDIES.map((item) => {
            const styles = CASE_THEME_CLASSES[item.theme];
            return (
              <article
                key={item.id}
                className={`h-full p-gutter-xl rounded-sm flex flex-col justify-between min-h-64 transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-1 ${styles.card}`}
              >
                <header className="flex items-start justify-between gap-gutter-md">
                  <div>
                    <span
                      className={`font-mono text-label-sm uppercase ${styles.category}`}
                    >
                      {item.category}
                    </span>
                    <h3
                      className={`font-headline text-headline-md mt-gutter-xs ${styles.title}`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <NorthEastIcon className={`w-5 h-5 shrink-0 ${styles.icon}`} />
                </header>

                <div className="my-gutter-lg">
                  <p
                    className={`font-mono text-mono-metric tabular-nums ${styles.metric}`}
                  >
                    {item.metric}
                  </p>
                  <p
                    className={`font-body text-body-md mt-gutter-xs text-balance ${styles.summary}`}
                  >
                    {item.summary}
                  </p>
                </div>

                <footer>
                  <span className={`font-label text-label-lg ${styles.footer}`}>
                    {item.regionIndustry}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Client Partners Strip */}
        <div className="mt-12 pt-8 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-label-sm text-light-on-surface-variant">
            {PARTNER_LOGOS_LINE}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-teal-brand"
          >
            <span>all work &amp; enquiry &gt;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
