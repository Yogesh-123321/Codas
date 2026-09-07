import React from "react";
import { gnssSpecs } from "@/data/content";
import { Radar } from "lucide-react";

export default function GnssPrecision() {
  return (
    <section id="gnss" className="py-20 md:py-28 border-t border-edge/20 relative overflow-hidden">
      <div className="container relative grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="eyebrow">Supporting technology</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            GNSS precision, behind our communication and fibre platforms.
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed max-w-md">
            The same satellite-positioning discipline that underpins defence
            navigation systems is what makes our fibre survey data
            trustworthy enough to plan trenches and cable runs against —
            down to the centimetre.
          </p>

          <dl className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {gnssSpecs.map((spec) => (
              <div key={spec.label} className="border-l-2 border-edge/25 pl-4">
                <dt className="data-label text-[10px] text-ink-faint uppercase">{spec.label}</dt>
                <dd className="mt-1.5 text-sm text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-square max-w-md mx-auto w-full">
          <div className="absolute inset-0 rounded-full border border-brand/20" />
          <div className="absolute inset-8 rounded-full border border-brand/15" />
          <div className="absolute inset-16 rounded-full border border-brand/10" />

          <div className="absolute inset-0 animate-[spin_18s_linear_infinite]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-brand" />
          </div>
          <div className="absolute inset-0 animate-[spin_26s_linear_infinite_reverse]">
            <div className="absolute top-8 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-copper" />
          </div>
          <div className="absolute inset-0 animate-[spin_13s_linear_infinite]">
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-ink-muted" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl panel-raised">
              <Radar className="h-8 w-8 text-brand" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
