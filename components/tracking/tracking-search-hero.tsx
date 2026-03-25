"use client";

import Image from "next/image";
import { ArrowRight, MapPinned, Search, X } from "lucide-react";
import { useTrackingSearch } from "@/hooks/use-tracking-search";

interface TrackingSearchHeroProps {
  sampleWaybills: string[];
}

export function TrackingSearchHero({
  sampleWaybills,
}: TrackingSearchHeroProps) {
  const { query, setQuery, submitSearch, clearSearch, isPending } =
    useTrackingSearch("/tracking");

  return (
    <section className="panel-strong overflow-hidden">
      <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-10">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="eyebrow">Waybilling Intelligence</p>
            <h1 className="section-heading max-w-2xl">
              Track every movement with a customer-facing shipment cockpit.
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Search by waybill or internal reference to surface proof-ready
              milestones, ETA confidence, and handling context across your
              delivery network.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              submitSearch();
            }}
          >
            <label htmlFor="tracking-waybill" className="sr-only">
              Search shipment by waybill number or reference code
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  id="tracking-waybill"
                  value={query}
                  onChange={(event) => setQuery(event.target.value.toUpperCase())}
                  placeholder="Enter waybill e.g. WB-2026-10482"
                  className="field-base min-h-14 pl-12 pr-12 text-base"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
                    aria-label="Clear tracking search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              <button
                type="submit"
                className="button-primary min-h-14 gap-2 px-6"
                disabled={isPending}
              >
                {isPending ? "Searching..." : "Track Shipment"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Live samples
            </span>
            {sampleWaybills.map((waybill) => (
              <button
                key={waybill}
                type="button"
                onClick={() => submitSearch(waybill)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-success-400/40 hover:bg-success-500/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
              >
                {waybill}
              </button>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-brand-950/70">
          <Image
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
            alt="Cargo aircraft being loaded beside warehouse logistics equipment"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 space-y-4 p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-success-400/30 bg-success-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-success-300">
              <MapPinned className="h-3.5 w-3.5" />
              Route Confidence
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Milestone Sync
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">99.2%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Proof-Ready POD
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">94%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Checkpoint Alerts
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">Zero</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
