"use client";

import Link from "next/link";
import Image from "next/image";
import { Boxes, CheckCircle2, PackageSearch, Truck } from "lucide-react";
import { CreateShipmentForm } from "@/components/dashboard/create-shipment-form";
import { ShipmentTable } from "@/components/dashboard/shipment-table";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { useShipments } from "@/hooks/use-shipments";

export function DashboardOverview() {
  const { shipments, hasHydrated, resetShipments } = useShipments();
  const activeShipments = shipments.filter(
    (shipment) =>
      shipment.status !== "Delivered" && shipment.status !== "Exception",
  ).length;
  const pendingPickups = shipments.filter(
    (shipment) => shipment.status === "Pending Pickup",
  ).length;
  const delivered = shipments.filter(
    (shipment) => shipment.status === "Delivered",
  ).length;

  return (
    <div className="space-y-6">
      <section className="panel-strong overflow-hidden">
        <div className="grid gap-8 px-6 py-8 sm:px-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div>
              <p className="eyebrow">Enterprise Delivery Operations</p>
              <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.16em] text-white md:text-5xl">
                Main dashboard for waybilling, dispatch, and service confidence.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                The command layer is structured around a typed shipment model:
                shipment identity, route hubs, sender and receiver records,
                package dimensions, service level, current status, and a
                time-stamped tracking event ledger. That schema keeps the public
                tracking page, dispatch tools, and management reporting aligned on
                the same operational truth.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={resetShipments}
                  className="button-secondary"
                >
                  Reset Demo Data
                </button>
                <Link href="/tracking" className="button-primary">
                  Open Tracking Portal
                </Link>
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                  {hasHydrated ? "Persisted locally" : "Syncing persisted state"}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <SummaryCard
                title="Active Shipments"
                value={String(activeShipments)}
                detail="Open consignments moving through pickup, linehaul, and final-mile lanes."
                icon={Truck}
                tone="brand"
              />
              <SummaryCard
                title="Pending Pickups"
                value={String(pendingPickups)}
                detail="Waybills waiting for courier assignment or collection confirmation."
                icon={PackageSearch}
                tone="warning"
              />
              <SummaryCard
                title="Delivered"
                value={String(delivered)}
                detail="Completed deliveries with proof-ready milestones captured in the ledger."
                icon={CheckCircle2}
                tone="success"
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-brand-950/60">
            <Image
              src="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=1400&q=80"
              alt="Delivery van staged at a warehouse loading area ready for dispatch"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 space-y-4 p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-success-400/30 bg-success-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-success-300">
                <Boxes className="h-3.5 w-3.5" />
                Dispatch Brief
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    On-Time Release
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">97%</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    Route Visibility
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">Live</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                    POD Compliance
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">94%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 2xl:grid-cols-[1.2fr_0.8fr]">
        <CreateShipmentForm />
        <section className="panel overflow-hidden">
          <div className="relative h-72">
            <Image
              src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80"
              alt="Warehouse inventory aisles with pallets prepared for delivery operations"
              fill
              className="object-cover"
              sizes="(max-width: 1536px) 100vw, 30vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="eyebrow">Operational Notes</p>
              <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
                Designed for warehouse speed and dispatch clarity
              </h2>
            </div>
          </div>
          <div className="space-y-4 p-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Mobile-first navigation
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Drivers and dock staff get a large-target drawer navigation on
                smaller screens, while desktop teams keep a persistent command rail.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Global shipment access
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                The header lookup routes users directly into the tracking portal so
                service teams can answer customer calls without leaving operations.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Functional operations
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                New waybills persist in the browser, progress through operational
                statuses, and immediately appear in tracking lookups and dashboard counts.
              </p>
            </div>
          </div>
        </section>
      </div>

      <ShipmentTable shipments={shipments} />
    </div>
  );
}
