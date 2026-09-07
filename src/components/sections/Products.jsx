import React from "react";
import { productGroups, domainSummary } from "@/data/content";

export default function Products() {
  return (
    <section id="products" className="py-20 md:py-28 border-t border-edge/20">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-xl">
            <p className="eyebrow">Products & domains</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
              Communication hardware built end to end.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ink-muted leading-relaxed">{domainSummary}</p>
        </div>

        <div className="mt-14 space-y-12">
          {productGroups.map((group) => (
            <div key={group.group}>
              <h3 className="font-display text-sm text-ink-muted uppercase tracking-wide">
                {group.group}
              </h3>
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {group.items.map((p) => (
                  <div
                    key={p.name}
                    data-cursor-hover
                    className="panel rounded-lg p-6 hover:border-brand/40 hover:-translate-y-0.5 transition-all"
                  >
                    <h4 className="font-display text-sm text-ink leading-snug">{p.name}</h4>
                    <p className="mt-2 text-xs text-ink-muted leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
