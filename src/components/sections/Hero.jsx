import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Radio } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function CoordinateTicker() {
  const [coord, setCoord] = useState({ lat: 28.6472, lng: 77.3021 });

  useEffect(() => {
    const id = setInterval(() => {
      setCoord({
        lat: 28.6472 + Math.sin(Date.now() / 4000) * 0.004,
        lng: 77.3021 + Math.cos(Date.now() / 5000) * 0.004,
      });
    }, 150);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-4 data-label text-[11px] text-ink-muted">
      <span>LAT {coord.lat.toFixed(6)}</span>
      <span>LNG {coord.lng.toFixed(6)}</span>
      <span className="flex items-center gap-1.5 text-ok">
        <span className="h-1.5 w-1.5 rounded-full bg-ok animate-pulseDot" />
        FIX
      </span>
    </div>
  );
}

function RoutePanel() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg">
      <svg viewBox="0 0 480 360" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="hsl(var(--edge) / 0.35)" strokeWidth="1" />
          </pattern>
          <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(var(--brand))" />
            <stop offset="100%" stopColor="hsl(var(--copper))" />
          </linearGradient>
        </defs>
        <rect width="480" height="360" fill="url(#grid)" />

        <path
          d="M0 260 C 80 230, 140 280, 220 250 S 380 230, 480 260 L480 360 L0 360 Z"
          fill="hsl(var(--brand) / 0.06)"
        />

        <path
          d="M40 300 C 100 260, 130 200, 190 190 S 270 140, 320 110 S 400 70, 450 55"
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="900"
          className="animate-drawLine"
        />

        {[[40, 300], [190, 190], [320, 110], [450, 55]].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="4.5" fill="hsl(var(--surface))" stroke="hsl(var(--brand))" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="10" fill="none" stroke="hsl(var(--brand) / 0.3)" strokeWidth="1" />
          </g>
        ))}

        {[[110, 250], [250, 150], [380, 85]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill="hsl(var(--copper))" />
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 trace-backdrop" aria-hidden="true" />

      <div className="container relative grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <Badge>
              <Radio className="mr-1.5 h-3 w-3" />
              Communication & defence electronics, since 2012
            </Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-4xl md:text-5xl lg:text-[3.3rem] leading-[1.1] font-semibold text-ink text-balance"
          >
            Communication systems, fibre
            <br className="hidden sm:block" />
            operations and precision
            <br className="hidden sm:block" />
            positioning, under one roof.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base md:text-lg text-ink-muted leading-relaxed">
            Codas Innovations manufactures VoIP, gateway, IoT and specialised
            defence communication hardware from our own SMT line, builds the
            fibre operations platform behind BharatNet, and applies
            high-precision GNSS technology wherever exact positioning
            matters.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" asChild>
              <a href="#contact" data-cursor-hover>
                Request a walkthrough
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#manufacturing" data-cursor-hover>See manufacturing capacity</a>
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-faint data-label">
            <span>CIN U32200DL2012PTC239206</span>
            <span className="h-1 w-1 rounded-full bg-ink-faint" />
            <span>New Delhi, India</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="panel-raised rounded-xl2 p-4 md:p-5"
        >
          <div className="flex items-center justify-between px-1 pb-3">
            <div>
              <p className="data-label text-[11px] text-ink-faint">ACTIVE SURVEY</p>
              <p className="font-display text-sm text-ink">Route CDS-DL-0417 · Segment 3/6</p>
            </div>
            <CoordinateTicker />
          </div>
          <div className="h-72 md:h-80 rounded-lg border border-edge/25 bg-surface2/40">
            <RoutePanel />
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { label: "Planned length", value: "18.4 km" },
              { label: "Surveyed", value: "76%" },
              { label: "Est. accuracy", value: "±28 cm" },
            ].map((s) => (
              <div key={s.label} className="rounded-md border border-edge/25 bg-surface2/60 px-3 py-2.5">
                <p className="data-label text-[10px] text-ink-faint uppercase">{s.label}</p>
                <p className="font-display text-sm text-ink mt-0.5">{s.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
