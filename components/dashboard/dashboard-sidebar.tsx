"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { useSession } from "@/hooks/use-session";
import { dashboardNavigation } from "@/lib/dashboard-nav";
import { cn, getInitials } from "@/lib/utils";

export function DashboardSidebar() {
  const pathname = usePathname();
  const { activeHub, currentUser } = useSession();

  return (
    <aside className="sticky top-0 hidden h-screen flex-col border-r border-white/10 bg-brand-950/80 px-5 py-6 backdrop-blur lg:flex">
      <BrandMark />

      <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/5 p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success-500/10 text-lg font-semibold text-success-300">
            {getInitials(currentUser.name)}
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
              {currentUser.name}
            </p>
            <p className="mt-1 text-sm text-slate-400">{currentUser.role}</p>
          </div>
        </div>
        <div className="mt-5 rounded-2xl border border-success-400/20 bg-success-500/10 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.22em] text-success-300">
            Active Hub
          </p>
          <p className="mt-2 text-sm font-semibold text-white">{activeHub}</p>
        </div>
      </div>

      <nav className="mt-6 space-y-3">
        {dashboardNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === "/dashboard" ? pathname === "/dashboard" : false;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-start gap-4 rounded-[1.75rem] border px-4 py-4 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400",
                isActive
                  ? "border-success-400/30 bg-success-500/10"
                  : "border-white/10 bg-white/5 hover:border-success-400/20 hover:bg-white/10",
              )}
            >
              <span
                className={cn(
                  "mt-1 flex h-10 w-10 items-center justify-center rounded-2xl",
                  isActive
                    ? "bg-success-500/15 text-success-300"
                    : "bg-brand-950/70 text-slate-400",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-white">
                  {item.label}
                </span>
                <span className="mt-1 block text-sm leading-6 text-slate-400">
                  {item.description}
                </span>
              </span>
            </Link>
          );
        })}
      </nav>

      <div
        id="dispatch-discipline"
        className="mt-auto rounded-[2rem] border border-white/10 bg-white/5 p-5"
      >
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-success-300" />
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Dispatch Discipline
          </p>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-400">
          Proof-of-delivery scans, manifest compliance, and route deviations are
          under target for the current operating window.
        </p>
        <Link
          href="/tracking"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-success-300 transition hover:text-success-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
        >
          Open tracking portal
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </aside>
  );
}
