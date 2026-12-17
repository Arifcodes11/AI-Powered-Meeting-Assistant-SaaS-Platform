"use client";

import { PanelLeftCloseIcon, PanelLeftIcon, SearchIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { useEffect, useState } from "react";
import { DashboardCommand } from "./dashboard-command";

export const DashboardNavbar = () => {
  const { state, toggleSidebar, isMobile } = useSidebar();
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <DashboardCommand open={commandOpen} setOpen={setCommandOpen} />
      <nav className="sticky top-0 z-30 flex items-center gap-x-3 border-b border-emerald-900/5 bg-white/70 px-4 py-3 backdrop-blur-xl md:px-8 dark:border-white/5 dark:bg-background/70">
        <Button
          className="size-10 shrink-0 rounded-full bg-white shadow-sm ring-1 ring-emerald-900/5 transition-transform hover:bg-emerald-50 motion-safe:hover:scale-105 dark:bg-card dark:hover:bg-accent"
          variant="ghost"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          {state === "collapsed" || isMobile ? (
            <PanelLeftIcon className="size-4.5 text-emerald-800 dark:text-emerald-200" />
          ) : (
            <PanelLeftCloseIcon className="size-4.5 text-emerald-800 dark:text-emerald-200" />
          )}
        </Button>
        <Button
          className="h-10 w-full max-w-xs justify-start rounded-full bg-white font-normal text-muted-foreground shadow-sm ring-1 ring-emerald-900/5 transition-all hover:text-foreground hover:shadow-md hover:ring-emerald-600/20 sm:w-72 dark:bg-card"
          variant="ghost"
          size="sm"
          onClick={() => setCommandOpen((open) => !open)}
        >
          <SearchIcon className="text-emerald-600" />
          Search meetings &amp; agents
          <kbd className="pointer-events-none ml-auto inline-flex h-5 items-center gap-1 rounded-full bg-emerald-50 px-2 font-mono text-[10px] font-semibold text-emerald-700 select-none dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="text-xs">&#8984;</span>K
          </kbd>
        </Button>
        <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-emerald-600/10 px-3 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-600/15 md:inline-flex dark:text-emerald-300">
          <SparklesIcon className="size-3.5" />
          AI ready
        </span>
      </nav>
    </>
  );
};
