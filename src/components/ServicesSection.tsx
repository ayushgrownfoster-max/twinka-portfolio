"use client";

import { useRef, useState } from "react";
import {
  PROOF_METRICS,
  SERVICES,
  SITE_CONFIG,
  type ServiceKey,
} from "@/data/portfolio";
import { CloseIcon, NorthEastIcon } from "./Icons";

export function ServicesSection() {
  const [selectedKey, setSelectedKey] = useState<ServiceKey | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const activeService = SERVICES.find((s) => s.key === selectedKey) ?? null;

  const handleSelectService = (key: ServiceKey) => {
    setSelectedKey(key);
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  return (
    <section
      id="services"
      className="bg-light-surface-container-low px-6 md:px-16 lg:px-24 py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* Asymmetric Intro Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14">
          <div className="lg:col-span-6">
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              I don&apos;t just run campaigns. I help businesses grow.
            </h2>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              With 10+ years in digital marketing, I build predictable customer
              acquisition systems—combining Sales Navigator outreach, warmed
              email infrastructure, AI-ready SEO, and verified paid ads.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#workflow"
                className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-lg py-3 rounded-sm font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container"
              >
                <span>about &gt;</span>
              </a>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                {SITE_CONFIG.regionsBanner}
              </span>
            </div>
          </div>
        </div>

        {/* Clean 4-Metric Proof Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 border-y border-light-outline-variant py-6">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-mono text-mono-metric text-light-primary tabular-nums">
                {metric.value}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* 2-Column Service Directory Grid */}
        <ul
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
          aria-label="Core lead generation services"
        >
          {SERVICES.map((service) => {
            const isSelected = service.key === selectedKey;
            return (
              <li key={service.key}>
                <button
                  type="button"
                  onClick={() => handleSelectService(service.key)}
                  aria-expanded={isSelected}
                  className={`w-full group px-gutter-lg py-gutter-lg rounded-sm flex items-center justify-between gap-4 text-left transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? "bg-light-surface-container-highest ring-1 ring-light-primary"
                      : "bg-light-surface-container-high hover:bg-light-surface-container-highest"
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                      {service.eyebrowShort}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface text-balance">
                      {service.label}
                    </span>
                  </div>
                  <NorthEastIcon className="w-5 h-5 shrink-0 text-light-on-surface-variant transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </li>
            );
          })}
        </ul>

        {/* Interactive Service Detail Panel */}
        {activeService && (
          <div
            ref={panelRef}
            className="mt-6 bg-light-surface-container-lowest border border-light-outline-variant p-6 md:p-8 rounded-sm"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="font-mono text-label-sm text-teal-brand uppercase">
                  {activeService.detailEyebrow}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface mt-1">
                  {activeService.detailTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedKey(null)}
                aria-label="Close service details"
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose mb-6">
              {activeService.detailDesc}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeService.projects.map((project) => (
                <div
                  key={project.name}
                  className="bg-light-surface-container-low p-4 rounded-sm border border-light-outline-variant"
                >
                  <p className="font-title text-title-md text-light-on-surface">
                    {project.name}
                  </p>
                  <p className="font-mono text-label-sm text-teal-brand mt-1">
                    {project.metric}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                    {project.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
