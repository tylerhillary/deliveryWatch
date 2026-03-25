"use client";

import { Suspense } from "react";
import { Bell, Clock3, MapPinned } from "lucide-react";
import { GlobalSearch } from "@/components/dashboard/global-search";
import { MobileNavSheet } from "@/components/dashboard/mobile-nav-sheet";
import { useSession } from "@/hooks/use-session";
import { getInitials } from "@/lib/utils";

function GlobalSearchFallback() {
  return (
    <div className="field-base flex min-h-12 items-center px-4 text-sm text-slate-500">
      Loading shipment search...
    </div>
  );
}

export function DashboardHeader() {
  const { activeHub, currentUser } = useSession();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-brand-950/80 backdrop-blur-xl">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:hidden">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
              Operations
            </p>
            <h1 className="font-display text-2xl uppercase tracking-[0.14em] text-white">
              Command Center
            </h1>
          </div>
          <MobileNavSheet />
        </div>

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <div className="w-full xl:max-w-xl">
            <Suspense fallback={<GlobalSearchFallback />}>
              <GlobalSearch />
            </Suspense>
          </div>

          <div className="flex flex-wrap items-center gap-3 xl:ml-auto xl:justify-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">
              <MapPinned className="h-3.5 w-3.5 text-success-300" />
              {activeHub}
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">
              <Clock3 className="h-3.5 w-3.5 text-success-300" />
              Shift Sync Active
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
              aria-label="Open notifications"
            >
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 rounded-[1.4rem] border border-white/10 bg-white/5 px-3 py-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-success-500/10 font-semibold text-success-300">
                {getInitials(currentUser.name)}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-white">{currentUser.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {currentUser.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
