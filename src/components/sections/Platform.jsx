import React from "react";
import { platformFeatures } from "@/data/content";

export default function Platform() {
  return (
    <section id="platform" className="py-20 md:py-28 border-t border-edge/20 relative">
      <div className="container relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-xl">
            <p className="eyebrow">The fibre platform</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
              Every stage of a fibre rollout, in one system.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted leading-relaxed">
            Built for BharatNet-scale rollouts — where a planning error found
            on-site costs more than the survey itself.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-px bg-edge/20 rounded-xl2 overflow-hidden border border-edge/20">
          {platformFeatures.map((f) => (
            <div key={f.code} className="bg-surface p-8 md:p-10 hover:bg-surface2/50 transition-colors">
              <div className="flex items-start justify-between">
                <span className="data-label text-3xl text-ink-faint/50">{f.code}</span>
                <span className="data-label text-[10px] text-ink-faint uppercase text-right leading-tight">
                  {f.metric.label}
                  <br />
                  <span className="text-brand text-xs normal-case">{f.metric.value}</span>
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl text-ink">{f.title}</h3>
              <p className="mt-3 text-sm text-ink-muted leading-relaxed max-w-md">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
