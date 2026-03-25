import Image from "next/image";
import {
  Box,
  CircleGauge,
  PackageCheck,
  Route,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { TrackingTimeline } from "@/components/tracking/tracking-timeline";
import { formatCurrency, formatDateTime, getStatusClasses } from "@/lib/utils";
import { Shipment } from "@/types";

interface TrackingResultPanelProps {
  shipment: Shipment;
}

export function TrackingResultPanel({ shipment }: TrackingResultPanelProps) {
  const latestEvent =
    shipment.trackingEvents[shipment.trackingEvents.length - 1] ??
    shipment.trackingEvents[0];

  return (
    <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="panel p-6 sm:p-8">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">Tracking Result</span>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${getStatusClasses(
                  shipment.status,
                )}`}
              >
                {shipment.status}
              </span>
            </div>
            <div>
              <h2 className="font-display text-3xl uppercase tracking-[0.16em] text-white">
                {shipment.waybillNumber}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Reference {shipment.referenceCode} / {shipment.originHub} to{" "}
                {shipment.destinationHub}
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-brand-950/70 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Last Recorded Movement
            </p>
            <p className="mt-2 text-lg font-semibold text-white">
              {latestEvent.location}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {formatDateTime(latestEvent.timestamp)}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3 text-slate-300">
              <Truck className="h-5 w-5 text-success-300" />
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Service Lane
              </p>
            </div>
            <p className="mt-3 text-xl font-semibold text-white">
              {shipment.serviceLevel}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3 text-slate-300">
              <CircleGauge className="h-5 w-5 text-success-300" />
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                ETA
              </p>
            </div>
            <p className="mt-3 text-xl font-semibold text-white">
              {formatDateTime(shipment.eta)}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3 text-slate-300">
              <Box className="h-5 w-5 text-success-300" />
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Package Profile
              </p>
            </div>
            <p className="mt-3 text-xl font-semibold text-white">
              {shipment.package.pieces} pcs / {shipment.package.weightKg} kg
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="h-5 w-5 text-success-300" />
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Declared Value
              </p>
            </div>
            <p className="mt-3 text-xl font-semibold text-white">
              {formatCurrency(shipment.package.declaredValue)}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl uppercase tracking-[0.14em] text-white">
              Shipment Timeline
            </h3>
            <p className="text-sm text-slate-400">
              Driver {shipment.assignedDriver ?? "Dispatch Pending"}
            </p>
          </div>
          <TrackingTimeline
            events={shipment.trackingEvents}
            currentStatus={shipment.status}
          />
        </div>
      </div>

      <div className="space-y-6">
        <div className="panel overflow-hidden">
          <div className="relative h-64">
            <Image
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
              alt="Warehouse associates staging delivery consignments for dispatch"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 30vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="eyebrow text-success-300">Operational Visibility</p>
              <h3 className="mt-2 font-display text-3xl uppercase tracking-[0.16em] text-white">
                Trust-ready proof at every checkpoint
              </h3>
            </div>
          </div>
          <div className="grid gap-4 p-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <Route className="h-5 w-5 text-success-300" />
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Origin to Destination
                </p>
              </div>
              <p className="mt-3 text-lg font-semibold text-white">
                {shipment.originHub}
              </p>
              <p className="text-sm text-slate-400">{shipment.destinationHub}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <PackageCheck className="h-5 w-5 text-success-300" />
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                  Receiver
                </p>
              </div>
              <p className="mt-3 text-lg font-semibold text-white">
                {shipment.receiver.name}
              </p>
              <p className="text-sm text-slate-400">
                {shipment.receiver.address}, {shipment.receiver.city}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
                Shipment Notes
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {shipment.package.description}. Sender {shipment.sender.name} at{" "}
                {shipment.sender.company ?? "direct account"} tendered the
                shipment under {shipment.priority.toLowerCase()} priority service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
