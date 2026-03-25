"use client";

import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Building2, Truck } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { TrackingResultPanel } from "@/components/tracking/tracking-result-panel";
import { TrackingSearchHero } from "@/components/tracking/tracking-search-hero";
import { useShipments } from "@/hooks/use-shipments";
import { formatShortDate, getStatusClasses } from "@/lib/utils";

interface TrackingWorkspaceProps {
  lookup: string;
}

export function TrackingWorkspace({ lookup }: TrackingWorkspaceProps) {
  const { shipments, hasHydrated, findShipment } = useShipments();
  const recentShipments = [...shipments].sort(
    (leftShipment, rightShipment) =>
      new Date(rightShipment.createdAt).getTime() -
      new Date(leftShipment.createdAt).getTime(),
  );
  const selectedShipment = lookup ? findShipment(lookup) : undefined;

  return (
    <main className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8 lg:pb-16">
      <header className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <BrandMark />
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/dashboard" className="button-secondary gap-2">
            Operations Dashboard
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-400">
            Customer Tracking Portal
          </div>
        </div>
      </header>

      <div className="space-y-6 pt-4">
        <Suspense
          fallback={
            <section className="panel-strong px-6 py-8 text-sm text-slate-400 sm:px-8 lg:px-10">
              Loading tracking workspace...
            </section>
          }
        >
          <TrackingSearchHero
            sampleWaybills={recentShipments
              .slice(0, 3)
              .map((shipment) => shipment.waybillNumber)}
          />
        </Suspense>

        {selectedShipment ? (
          <TrackingResultPanel shipment={selectedShipment} />
        ) : lookup && !hasHydrated ? (
          <section className="panel p-8">
            <p className="eyebrow">Syncing Shipment Ledger</p>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
              Loading shipment details for {lookup}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Reading the latest persisted dispatch state before rendering the
              waybill timeline.
            </p>
          </section>
        ) : lookup ? (
          <section className="panel p-8">
            <p className="eyebrow">No Match Found</p>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
              We could not find {lookup}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Confirm the waybill number or internal reference and try again. If
              the shipment was created just now, give the browser a moment to
              complete local persistence and refresh the tracking lookup.
            </p>
          </section>
        ) : (
          <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="panel p-6 sm:p-8">
              <p className="eyebrow">Tracking Architecture</p>
              <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
                Shipment schema built for proof, routing, and customer trust.
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <Truck className="h-5 w-5 text-success-300" />
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-white">
                    Operational Ledger
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Waybills, references, route hubs, package dimensions, and
                    milestone events all live in one persisted shipment record.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <Building2 className="h-5 w-5 text-success-300" />
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-white">
                    Live Customer Lookup
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Shipments created in the dashboard immediately become available
                    here for tracking and proof-of-movement review.
                  </p>
                </div>
              </div>
            </div>

            <div className="panel p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">Live Network Snapshot</p>
                  <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
                    Recent active shipments
                  </h2>
                </div>
                <Link href="/dashboard" className="button-secondary gap-2">
                  Open Dashboard
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-6 space-y-4">
                {recentShipments.slice(0, 5).map((shipment) => (
                  <div
                    key={shipment.id}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
                            {shipment.waybillNumber}
                          </p>
                          <span
                            className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${getStatusClasses(
                              shipment.status,
                            )}`}
                          >
                            {shipment.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">
                          {shipment.originHub} to {shipment.destinationHub}
                        </p>
                      </div>
                      <div className="text-sm text-slate-400 sm:text-right">
                        <p>ETA {formatShortDate(shipment.eta)}</p>
                        <p className="mt-1">{shipment.serviceLevel}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
