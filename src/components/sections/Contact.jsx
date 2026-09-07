import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SelectPill } from "@/components/ui/select-pill";
import { companyMeta } from "@/data/content";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  interest: "bharatnet-platform",
  message: "",
};

const interestLabels = {
  "bharatnet-platform": "BharatNet fibre platform",
  "gnss-hardware": "GNSS technology",
  manufacturing: "SMT manufacturing / EMS",
  products: "Telecom or defence communication products",
  partnership: "Partnership",
  careers: "Careers",
  other: "Something else",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = `Enquiry: ${interestLabels[form.interest] || "General"} — ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      form.organization && `Organization: ${form.organization}`,
      `Reason: ${interestLabels[form.interest] || form.interest}`,
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${companyMeta.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
    setForm(initialForm);
  }

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-edge/20 relative">
      <div className="container relative grid lg:grid-cols-[0.85fr_1.15fr] gap-14">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl text-ink leading-tight text-balance">
            Talk to us about your rollout, or your next build.
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed max-w-sm">
            Whether it's a BharatNet segment, a GNSS positioning question, or
            a manufacturing enquiry for VoIP, gateway or defence
            communication hardware — tell us where you're stuck.
          </p>

          <div className="mt-10 space-y-4 text-sm">
            <a
              href={`mailto:${companyMeta.email}`}
              data-cursor-hover
              className="flex items-center gap-3 text-ink-muted hover:text-ink transition-colors"
            >
              <Mail className="h-4 w-4 text-brand" /> {companyMeta.email}
            </a>
            <a
              href={`tel:${companyMeta.phone.replace(/\s/g, "")}`}
              data-cursor-hover
              className="flex items-center gap-3 text-ink-muted hover:text-ink transition-colors"
            >
              <Phone className="h-4 w-4 text-brand" /> {companyMeta.phone}
            </a>
            <div className="flex items-start gap-3 text-ink-muted">
              <MapPin className="h-4 w-4 text-brand mt-0.5 shrink-0" />
              <span>{companyMeta.address}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="panel rounded-xl2 p-6 md:p-8 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your full name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="Optional"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="organization">Organization</Label>
              <Input
                id="organization"
                value={form.organization}
                onChange={(e) => update("organization", e.target.value)}
                placeholder="Company / department"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="interest">What are you reaching out about</Label>
            <SelectPill
              id="interest"
              value={form.interest}
              onChange={(e) => update("interest", e.target.value)}
            >
              {Object.entries(interestLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </SelectPill>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              required
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder="Tell us about the route, product or scope you're working on."
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button type="submit" data-cursor-hover>Send message</Button>

            {sent && (
              <span className="flex items-center gap-1.5 text-xs text-ok data-label">
                <CheckCircle2 className="h-4 w-4" /> Opening your email client…
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
