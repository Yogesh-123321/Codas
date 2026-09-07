import React from "react";
import { workflowSteps } from "@/data/content";

export default function Workflow() {
  return (
    <section id="workflow" className="py-20 md:py-28 border-t border-edge/20">
      <div className="container">
        <div className="max-w-xl">
          <p className="eyebrow">Workflow</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            From first survey point to last SLA report.
          </h2>
        </div>

        <div className="mt-14 relative">
          <div className="hidden md:block absolute top-6 left-0 right-0 h-px bg-edge/25" />
          <div className="grid md:grid-cols-6 gap-8 md:gap-4">
            {workflowSteps.map((s) => (
              <div key={s.step} className="relative">
                <div className="hidden md:block h-3 w-3 rounded-full bg-brand mb-6" />
                <span className="eyebrow">{s.step}</span>
                <h3 className="mt-2 font-display text-base text-ink">{s.title}</h3>
                <p className="mt-2 text-xs text-ink-muted leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
