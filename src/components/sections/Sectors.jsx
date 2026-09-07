import React from "react";
import { sectors } from "@/data/content";
import { ArrowUpRight } from "lucide-react";

export default function Sectors() {
  return (
    <section id="sectors" className="py-20 md:py-28 border-t border-edge/20">
      <div className="container">
        <div className="max-w-xl">
          <p className="eyebrow">Who it's built for</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            Built for everyone who touches the fibre corridor — and the field.
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((s) => (
            <div
              key={s.title}
              data-cursor-hover
              className="group panel rounded-lg p-6 hover:border-brand/40 transition-colors"
            >
              <ArrowUpRight className="h-4 w-4 text-ink-faint group-hover:text-brand transition-colors" />
              <h3 className="mt-4 font-display text-sm text-ink leading-snug">{s.title}</h3>
              <p className="mt-2 text-xs text-ink-muted leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
