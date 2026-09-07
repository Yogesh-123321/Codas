import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type = "text", ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={cn(
      "flex h-11 w-full rounded-md border border-edge/35 bg-surface2/60 px-4 text-sm text-ink placeholder:text-ink-faint",
      "focus-visible:outline-none focus-visible:border-brand/60 focus-visible:bg-surface transition-colors",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
