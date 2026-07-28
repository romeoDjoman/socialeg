"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  return (
    <div className="flex flex-col gap-2 items-center">
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className={cn(
          "p-2 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10",
          "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
        )}
        aria-label="Toggle theme"
      >
        {theme === "dark" ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </div>
  );
}
