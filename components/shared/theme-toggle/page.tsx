"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Check, ChevronDown, Monitor, Moon, Sun } from "lucide-react";

import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

const themeOptions = [
  { value: "light", label: "Light Mode", icon: Sun },
  { value: "dark", label: "Dark Mode", icon: Moon },
  { value: "system", label: "System Default", icon: Monitor },
];

// These three helpers tell us if we are in the browser.
// The server sees false, the browser sees true, so the first render always matches.
const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const tooltip = isDark ? "Switch to light mode" : "Switch to dark mode";

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark");
  }

  return (
    <div
      ref={containerRef}
      className={cn("relative flex items-center gap-1", className)}
    >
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

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        title="Choose theme"
        aria-label="Choose theme"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="inline-flex size-7 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-muted hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-4 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Theme options"
          className="absolute right-0 bottom-full z-50 mb-2 w-44 rounded-xl border border-border bg-popover p-1.5 shadow-xl lg:bottom-auto lg:top-full lg:mt-2 lg:mb-0"
        >
          {themeOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = mounted && theme === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  setTheme(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors duration-200 hover:bg-muted",
                  isSelected ? "text-[#2563EB]" : "text-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                <span className="flex-1">{option.label}</span>
                {isSelected && <Check aria-hidden="true" className="size-4" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
