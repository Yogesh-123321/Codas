import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext.jsx";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to day mode" : "Switch to night mode"}
      aria-pressed={isDark}
      data-cursor-hover
      className={cn(
        "relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-edge/35",
        "text-ink-muted hover:text-brand hover:border-brand/50 transition-colors",
        className
      )}
    >
      <Sun className={cn("h-4 w-4 transition-all", isDark ? "scale-0 opacity-0 absolute" : "scale-100 opacity-100")} />
      <Moon className={cn("h-4 w-4 transition-all", isDark ? "scale-100 opacity-100" : "scale-0 opacity-0 absolute")} />
    </button>
  );
}
