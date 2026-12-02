import { FAQS, WORKFLOW_STEPS } from "@/data/portfolio";
import { PlusIcon } from "./Icons";

export function WorkflowFaqSection() {
  return (
    <section
      id="workflow"
      className="bg-light-surface-container-low px-6 md:px-16 lg:px-24 py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* 6-Step Workflow */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-sm text-teal-brand uppercase">
              MY WORKFLOW
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              From first message to steady leads
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-light-surface-container-lowest p-5 rounded-sm border border-light-outline-variant flex flex-col gap-2"
              >
                <span className="font-mono text-label-sm text-teal-brand">
                  {item.step}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion Group */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-sm text-teal-brand uppercase">
              FAQ
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Questions I get asked
            </h2>
          </div>

          <div className="border-t border-light-outline-variant">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                name="faq-group"
                open={faq.defaultOpen}
                className="group bg-light-surface-container-lowest border-b border-light-outline-variant"
              >
                <summary className="flex items-center justify-between gap-4 px-gutter-lg py-gutter-md cursor-pointer list-none hover:bg-light-surface-container-low transition-colors duration-state-change">
                  <span className="font-title text-title-md text-light-on-surface">
                    {faq.question}
                  </span>
                  <PlusIcon className="w-5 h-5 shrink-0 text-light-on-surface-variant transition-transform duration-state-change group-open:rotate-45" />
                </summary>
                <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs">
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
