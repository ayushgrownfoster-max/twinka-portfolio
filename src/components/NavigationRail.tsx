"use client";

import { useEffect, useState } from "react";
import { DRAWER_NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { AppsIcon, BrandMark, CloseIcon, NorthEastIcon } from "./Icons";

export function NavigationRail() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen]);

  return (
    <>
      {/* Left Architectural Rail (Desktop) & Top Bar (Mobile) */}
      <aside
        aria-label="Primary rail navigation"
        className="fixed top-0 left-0 z-40 w-full h-14 md:w-14 md:min-h-screen md:h-auto bg-light-surface-container-lowest border-b md:border-b-0 md:border-r border-light-outline-variant flex md:flex-col items-center justify-between px-4 md:px-0 md:py-5"
      >
        {/* Top Brand Mark */}
        <a
          href="#top"
          aria-label="Twinka Singhal Home"
          className="flex items-center justify-center w-9 h-9 rounded-sm hover:bg-light-surface-container-low transition-colors duration-state-change"
        >
          <BrandMark className="w-6 h-6" />
        </a>

        {/* Middle Vertical Ticker (Desktop Only) */}
        <div
          className="hidden md:flex flex-1 overflow-hidden items-center justify-center my-6 select-none"
          aria-hidden="true"
        >
          <div className="rail-marquee-track font-mono text-label-sm text-light-on-surface-variant tracking-wider">
            <span>{SITE_CONFIG.tickerText}</span>
            <span>{SITE_CONFIG.tickerText}</span>
          </div>
        </div>

        {/* Mobile Brand Label */}
        <span className="md:hidden font-headline text-title-md text-light-primary">
          {SITE_CONFIG.brandName}.
        </span>

        {/* Bottom 9-Dot Menu Trigger */}
        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isDrawerOpen}
          aria-controls="nav-drawer"
          className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
        >
          <AppsIcon className="w-5 h-5" />
        </button>
      </aside>

      {/* Slide-out Navigation Drawer */}
      {isDrawerOpen && (
        <div
          id="nav-drawer"
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div
            onClick={() => setIsDrawerOpen(false)}
            className="absolute inset-0 bg-charcoal-case/50 transition-opacity duration-surface-enter"
            aria-hidden="true"
          />
          <nav className="relative w-full max-w-sm min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant p-8 flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-headline text-headline-md text-light-primary">
                {SITE_CONFIG.brandName}.
              </span>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant transition-colors duration-state-change hover:bg-light-surface-container cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <ul className="flex flex-col gap-4 my-8">
              {DRAWER_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setIsDrawerOpen(false)}
                    className="block font-headline text-headline-lg-mobile text-light-on-surface hover:text-teal-brand transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-6 border-t border-light-outline-variant">
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                {SITE_CONFIG.regionsShort}
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-body text-body-md text-light-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-label-lg text-teal-brand hover:underline"
              >
                <span>Hire me on Upwork</span>
                <NorthEastIcon className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
