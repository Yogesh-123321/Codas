import * as React from "react";
import { cn } from "@/lib/utils";

const SelectPill = React.forwardRef(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "flex h-11 w-full rounded-md border border-edge/35 bg-surface2/60 px-4 text-sm text-ink",
      "focus-visible:outline-none focus-visible:border-brand/60 transition-colors appearance-none",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
SelectPill.displayName = "SelectPill";

export { SelectPill };
