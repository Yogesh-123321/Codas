import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#products", label: "Products" },
  { href: "#manufacturing", label: "Manufacturing" },
  { href: "#platform", label: "Fibre platform" },
  { href: "#sectors", label: "Sectors" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur border-b border-edge/25" : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2.5 shrink-0" data-cursor-hover>
          <img
            src="/logo-mark.png"
            alt="Codas Innovations"
            className="h-6 w-auto sm:h-7"
          />
          <span className="font-display text-sm font-semibold tracking-tight text-ink whitespace-nowrap">
            Codas Innovations
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor-hover
              className="text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Button size="sm" asChild>
            <a href="#contact" data-cursor-hover>Talk to us</a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            className="text-ink-muted h-9 w-9 inline-flex items-center justify-center"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-bg border-t border-edge/25">
          <div className="container flex flex-col py-4 gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-ink-muted hover:text-ink py-1.5"
              >
                {l.label}
              </a>
            ))}
            <Button size="sm" className="mt-2" asChild>
              <a href="#contact" onClick={() => setOpen(false)}>Talk to us</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}