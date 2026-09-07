import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowUpRight } from "lucide-react";

const event = {
  title: "IMC 2025 — India Mobile Congress",
  description:
    "Showcasing the BharatNet fibre survey and planning platform, alongside our telecom and defence communication hardware line, under the ASPIRE, TiE Delhi-NCR and TCOE India pavilion.",
  location: "New Delhi",
  podNumber: "ZC 17",
  ctaLabel: "Meet the team",
  ctaLink: "#contact",
};

export default function EventShowcase() {
  return (
    <section className="py-20 md:py-28 border-t border-edge/20">
      <div className="container">
        <p className="eyebrow mb-8">Upcoming</p>

        <div className="panel-raised rounded-xl2 p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <Badge variant="copper">Live event</Badge>
            <h3 className="mt-4 font-display text-2xl md:text-3xl text-ink text-balance">
              {event.title}
            </h3>
            <p className="mt-3 text-sm md:text-base text-ink-muted leading-relaxed max-w-xl">
              {event.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-ink-faint data-label">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {event.location}
              </span>
              <span>POD {event.podNumber}</span>
            </div>
          </div>

          <Button asChild>
            <a href={event.ctaLink} data-cursor-hover>
              {event.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
