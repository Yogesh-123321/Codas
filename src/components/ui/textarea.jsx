import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[120px] w-full rounded-md border border-edge/35 bg-surface2/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint",
      "focus-visible:outline-none focus-visible:border-brand/60 focus-visible:bg-surface transition-colors resize-none",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
