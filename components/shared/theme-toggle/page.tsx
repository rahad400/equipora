"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

// These three helpers tell us if we are in the browser.
// The server sees false, the browser sees true, so the first render always matches.
const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot,
  );

  const isDark = mounted && resolvedTheme === "dark";
  const tooltip = isDark ? "Switch to light mode" : "Switch to dark mode";

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <div className={cn("relative flex items-center gap-1", className)}>
      <button
        type="button"
        onClick={toggleTheme}
        title={tooltip}
        aria-label={tooltip}
        className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        {isDark ? (
          <Sun
            aria-hidden="true"
            className="size-[18px] transition-transform duration-300"
          />
        ) : (
          <Moon
            aria-hidden="true"
            className="size-[18px] transition-transform duration-300"
          />
        )}
      </button>

    </div>
  );
}
