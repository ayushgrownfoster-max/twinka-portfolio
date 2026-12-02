import { TESTIMONIALS } from "@/data/portfolio";

export function VoicesSection() {
  return (
    <section
      id="voices"
      className="bg-plum-brand text-light-on-secondary px-6 md:px-16 lg:px-24 py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-secondary max-w-xl text-balance">
            what client partners say
          </h2>
          <p className="font-mono text-label-sm text-light-on-secondary/90">
            TRUSTED BY 21+ GLOBAL TEAMS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.companyTag}
              className="h-full bg-light-secondary/35 border border-light-on-secondary/15 p-gutter-xl rounded-sm flex flex-col justify-between gap-gutter-lg"
            >
              <div>
                <span
                  className="font-display text-headline-lg text-light-on-secondary/75 leading-none block mb-3"
                  aria-hidden="true"
                >
                  “
                </span>
                <p className="font-body text-body-md text-light-on-secondary text-pretty">
                  {item.quote}
                </p>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-secondary">
                  {item.role}
                </h3>
                <p className="font-body text-label-lg text-light-on-secondary/90">
                  {item.segment}
                </p>
                <a
                  href="#work"
                  className="inline-block w-fit mt-gutter-xs bg-light-surface-container-lowest text-light-on-surface px-gutter-sm py-gutter-xs rounded-sm font-mono text-label-sm hover:bg-light-surface-container"
                >
                  {item.companyTag}
                </a>
              </header>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
