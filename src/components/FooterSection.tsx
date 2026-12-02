import { FOOTER_NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { BrandMark, NorthEastIcon } from "./Icons";

export function FooterSection() {
  return (
    <footer
      id="contact"
      className="bg-light-surface-container-lowest border-t border-light-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Mint-Teal Architectural Accent Strip on Desktop */}
        <div className="hidden lg:block lg:col-span-1 bg-mint-rail" />

        {/* Main Footer Content */}
        <div className="lg:col-span-11 px-6 md:px-16 lg:px-20 pt-16 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-14 border-b border-light-outline-variant">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                let&apos;s start a project
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=Project%20Enquiry`}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-teal-brand"
                >
                  <span>contact &gt;</span>
                </a>
                <a
                  href={SITE_CONFIG.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container"
                >
                  <span>hire on upwork</span>
                  <NorthEastIcon className="w-4 h-4" />
                </a>
              </div>
              <p className="font-mono text-label-sm text-light-on-surface-variant text-balance">
                India · Working Globally (USA, UK, Canada, GCC)
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end lg:text-right">
              <div className="flex items-center gap-3">
                <BrandMark className="w-6 h-6" />
                <span className="font-headline text-headline-md text-light-on-surface">
                  {SITE_CONFIG.brandName}.
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-sm text-pretty">
                Lead generation, SEO/AEO, and performance marketing for
                businesses that want predictable pipeline.
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-mono text-label-sm text-teal-brand hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          {/* Horizontal Footer Links */}
          <nav
            aria-label="Footer navigation"
            className="pt-8 flex flex-wrap items-center justify-between gap-6 font-label text-label-lg text-light-on-surface-variant"
          >
            <div className="flex flex-wrap items-center gap-6 md:gap-10">
              {FOOTER_NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-teal-brand transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-6">
              <a
                href={SITE_CONFIG.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-brand transition-colors"
              >
                upwork
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-brand transition-colors"
              >
                linkedin
              </a>
            </div>
          </nav>
        </div>
      </div>

      {/* Bottom Deep Teal Bar */}
      <div className="bg-teal-brand text-light-on-primary px-6 md:px-16 lg:px-24 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-label-sm">
        <span>© 2026 Twinka Singhal. All rights reserved.</span>
        <span>Privacy Policy · Terms of Work</span>
      </div>
    </footer>
  );
}
