import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "bg-brand/10 text-brand border-brand/30",
    copper: "bg-copper/10 text-copper border-copper/35",
    neutral: "bg-surface2 text-ink-muted border-edge/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium data-label",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
