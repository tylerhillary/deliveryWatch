"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { useSession } from "@/hooks/use-session";
import { dashboardNavigation } from "@/lib/dashboard-nav";

export function MobileNavSheet() {
  const { currentUser, activeHub } = useSession();

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400 lg:hidden"
          aria-label="Open dashboard navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-brand-950/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[90vw] max-w-sm flex-col border-r border-white/10 bg-brand-950 px-5 py-5 shadow-card focus:outline-none">
          <div className="flex items-center justify-between">
            <BrandMark />
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
                aria-label="Close dashboard navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Title className="sr-only">Dashboard navigation</Dialog.Title>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Active Command Hub
            </p>
            <p className="mt-3 text-lg font-semibold text-white">{activeHub}</p>
            <p className="mt-1 text-sm text-slate-400">
              {currentUser.name} · {currentUser.role}
            </p>
          </div>

          <nav className="mt-6 flex-1 space-y-3">
            {dashboardNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <Dialog.Close asChild key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 transition hover:border-success-400/30 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
                  >
                    <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-success-500/10 text-success-300">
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
                </Dialog.Close>
              );
            })}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
