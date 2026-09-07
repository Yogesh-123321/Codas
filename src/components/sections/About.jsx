import React from "react";
import { Radio, Cable, Satellite } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const pillars = [
  {
    icon: Radio,
    title: "Communication & defence electronics",
    body:
      "Our own double-sided SMT line manufactures VoIP, gateway, IoT and specialised defence communication hardware — including rugged watch-keeper and tactical communication systems — and takes on third-party contract electronics manufacturing.",
  },
  {
    icon: Cable,
    title: "BharatNet fibre operations",
    body:
      "A specialised software product for the national BharatNet program, covering optical fibre survey, planning and maintenance — backed by high-precision positioning data.",
  },
  {
    icon: Satellite,
    title: "GNSS positioning technology",
    body:
      "High-precision GNSS positioning underpins our fibre survey accuracy and select defence applications — the same discipline used in navigation systems, applied in support of our communication and infrastructure work.",
  },
];

export default function About() {
  return (
    <section className="py-20 md:py-28 border-t border-edge/20">
      <div className="container">
        <div className="max-w-2xl">
          <p className="eyebrow">About</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            Three disciplines, one engineering core.
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed">
            Codas Innovations Private Limited manufactures telecom and
            defence communication electronics, builds national fibre
            infrastructure software, and applies GNSS positioning technology
            — three practices that share the same precision engineering
            discipline.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <Card key={p.title}>
              <CardContent className="p-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 border border-brand/25">
                  <p.icon className="h-5 w-5 text-brand" />
                </div>
                <h3 className="mt-6 font-display text-lg text-ink">{p.title}</h3>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">{p.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
