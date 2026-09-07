import React from "react";
import { companyMeta } from "@/data/content";

const links = [
  { href: "#products", label: "Products" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#platform", label: "Fibre platform" },
  { href: "#sectors", label: "Sectors" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-edge/25 py-12">
      <div className="container flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex shrink-0 items-center rounded-md bg-white p-2">
              <img
                src="/logo-full.png"
                alt="Codas Innovations — Defence & Aerospace"
                className="h-9 sm:h-10 w-auto"
              />
            </span>
            <p className="text-xs text-ink-faint data-label max-w-[220px] leading-relaxed">
              {companyMeta.legalName}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink-muted">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-ink transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-ink-faint data-label border-t border-edge/20 pt-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>CIN {companyMeta.cin}</span>
            <span>Founded {companyMeta.founded}</span>
            <span>{companyMeta.address}</span>
          </div>
          <span>&copy; 2012–{new Date().getFullYear()} Codas Innovations Pvt. Ltd.</span>
        </div>
      </div>
    </footer>
  );
}
