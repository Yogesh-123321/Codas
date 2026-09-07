import React from "react";

const stats = [
  { label: "Founded", value: "2012", suffix: "" },
  { label: "Proposed SMT capacity", value: "10,000", suffix: "PCBAs/mo" },
  { label: "VoIP trunk, SIP trunk, Sip Gateway", value: "VoIP", suffix: "" },
  { label: "GNSS route survey accuracy", value: "< 30", suffix: "cm" },
];

export default function MetricsStrip() {
  return (
    <section className="relative -mt-2 pb-16 md:pb-24">
      <div className="container">
        <div className="panel rounded-xl2 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-edge/20">
          {stats.map((s) => (
            <div key={s.label} className="px-5 py-6 md:px-8 md:py-7">
              <p className="font-display text-2xl md:text-3xl text-ink">
                {s.value}
                <span className="text-copper text-sm align-top ml-1">{s.suffix}</span>
              </p>
              <p className="mt-1.5 text-xs text-ink-muted leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
