"use client";

import Link from "next/link";
import { ArrowUpDown, Search } from "lucide-react";
import {
  ShipmentSortKey,
  ShipmentStatusFilter,
  useShipmentFilters,
} from "@/hooks/use-shipment-filters";
import { useSession } from "@/hooks/use-session";
import { useShipments } from "@/hooks/use-shipments";
import {
  canAdvanceShipment,
  canFlagException,
  getShipmentPrimaryActionLabel,
} from "@/lib/shipment-operations";
import { formatShortDate, getStatusClasses } from "@/lib/utils";
import { Shipment } from "@/types";

interface ShipmentTableProps {
  shipments: Shipment[];
}

const sortOptions: Array<{ label: string; value: ShipmentSortKey }> = [
  { label: "ETA", value: "eta" },
  { label: "Created Date", value: "createdAt" },
  { label: "Destination Hub", value: "destinationHub" },
  { label: "Weight", value: "weightKg" },
  { label: "Status", value: "status" },
];

const statusOptions: ShipmentStatusFilter[] = [
  "All",
  "Pending Pickup",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
  "Exception",
];

export function ShipmentTable({ shipments }: ShipmentTableProps) {
  const {
    filteredShipments,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    sortKey,
    setSortKey,
    sortDirection,
    setSortDirection,
    toggleSort,
  } = useShipmentFilters(shipments);
  const { currentUser } = useSession();
  const { advanceShipment, flagException, resumeShipment } = useShipments();

  const handlePrimaryAction = (shipment: Shipment) => {
    if (shipment.status === "Exception") {
      resumeShipment(
        shipment.waybillNumber,
        currentUser.name,
        "Operations resumed shipment after exception review.",
      );
      return;
    }

    if (!canAdvanceShipment(shipment.status)) {
      return;
    }

    advanceShipment(
      shipment.waybillNumber,
      currentUser.name,
      "Status advanced from the command center dispatch board.",
    );
  };

  const handleSecondaryAction = (shipment: Shipment) => {
    if (!canFlagException(shipment.status)) {
      return;
    }

    flagException(
      shipment.waybillNumber,
      currentUser.name,
      "Flagged for manual intervention from the dashboard control tower.",
    );
  };

  return (
    <section id="pending-pickups" className="panel overflow-hidden">
      <div className="border-b border-white/10 px-6 py-6 sm:px-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="eyebrow">Logistics Dashboard</p>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
              Shipment control tower
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
              Filter active work by status, search any waybill, and execute live
              dispatch actions from the same table.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_180px_180px]">
            <label className="relative block">
              <span className="sr-only">Filter shipments by search term</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Filter by waybill, receiver, or route"
                className="field-base min-h-12 pl-11"
              />
            </label>
            <label>
              <span className="sr-only">Filter shipments by status</span>
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as ShipmentStatusFilter)
                }
                className="field-base min-h-12"
              >
                {statusOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex gap-2">
              <label className="flex-1">
                <span className="sr-only">Select shipment sort column</span>
                <select
                  value={sortKey}
                  onChange={(event) => setSortKey(event.target.value as ShipmentSortKey)}
                  className="field-base min-h-12"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      Sort by {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                onClick={() =>
                  setSortDirection((current) =>
                    current === "asc" ? "desc" : "asc",
                  )
                }
                className="inline-flex min-h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
                aria-label={`Toggle sort direction. Current direction ${sortDirection}`}
              >
                <ArrowUpDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div className="space-y-4 p-6">
          {filteredShipments.length > 0 ? (
            filteredShipments.map((shipment) => (
              <article
                key={shipment.id}
                className="rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                      {shipment.waybillNumber}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      {shipment.originHub} to {shipment.destinationHub}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${getStatusClasses(
                      shipment.status,
                    )}`}
                  >
                    {shipment.status}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-slate-300">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Receiver
                    </p>
                    <p className="mt-2">{shipment.receiver.name}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      ETA
                    </p>
                    <p className="mt-2">{formatShortDate(shipment.eta)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Weight
                    </p>
                    <p className="mt-2">{shipment.package.weightKg} kg</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      Service
                    </p>
                    <p className="mt-2">{shipment.serviceLevel}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handlePrimaryAction(shipment)}
                    disabled={!canAdvanceShipment(shipment.status)}
                    className="button-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {getShipmentPrimaryActionLabel(shipment.status)}
                  </button>
                  {canFlagException(shipment.status) ? (
                    <button
                      type="button"
                      onClick={() => handleSecondaryAction(shipment)}
                      className="button-secondary"
                    >
                      Flag Exception
                    </button>
                  ) : null}
                  <Link
                    href={`/tracking?waybill=${shipment.waybillNumber}`}
                    className="button-secondary"
                  >
                    View Tracking
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-6 text-sm leading-7 text-slate-300">
              No shipments match the current search and filter combination.
            </div>
          )}
        </div>
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="px-8 py-4">
                <button
                  type="button"
                  onClick={() => toggleSort("createdAt")}
                  className="table-header-button"
                >
                  Waybill
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="px-8 py-4">
                <button
                  type="button"
                  onClick={() => toggleSort("destinationHub")}
                  className="table-header-button"
                >
                  Route
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="px-8 py-4">
                <button
                  type="button"
                  onClick={() => toggleSort("status")}
                  className="table-header-button"
                >
                  Status
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="px-8 py-4">
                <button
                  type="button"
                  onClick={() => toggleSort("weightKg")}
                  className="table-header-button"
                >
                  Package
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="px-8 py-4">
                <button
                  type="button"
                  onClick={() => toggleSort("eta")}
                  className="table-header-button"
                >
                  ETA
                  <ArrowUpDown className="h-3.5 w-3.5" />
                </button>
              </th>
              <th className="px-8 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredShipments.length > 0 ? (
              filteredShipments.map((shipment) => (
                <tr
                  key={shipment.id}
                  className="border-b border-white/10 align-top transition hover:bg-white/5"
                >
                  <td className="px-8 py-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                      {shipment.waybillNumber}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      Ref {shipment.referenceCode}
                    </p>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-medium text-slate-100">
                      {shipment.originHub}
                    </p>
                    <p className="mt-2 text-sm text-slate-400">
                      to {shipment.destinationHub}
                    </p>
                  </td>
                  <td className="px-8 py-5">
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${getStatusClasses(
                        shipment.status,
                      )}`}
                    >
                      {shipment.status}
                    </span>
                    <p className="mt-3 text-sm text-slate-400">
                      {shipment.receiver.name}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">
                      Updated {formatShortDate(shipment.lastUpdatedAt)}
                    </p>
                  </td>
                  <td className="px-8 py-5 text-sm text-slate-300">
                    <p>{shipment.package.pieces} pcs</p>
                    <p className="mt-2">{shipment.package.weightKg} kg</p>
                  </td>
                  <td className="px-8 py-5 text-sm text-slate-300">
                    <p>{formatShortDate(shipment.eta)}</p>
                    <p className="mt-2">{shipment.serviceLevel}</p>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={() => handlePrimaryAction(shipment)}
                        disabled={!canAdvanceShipment(shipment.status)}
                        className="button-primary disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {getShipmentPrimaryActionLabel(shipment.status)}
                      </button>
                      {canFlagException(shipment.status) ? (
                        <button
                          type="button"
                          onClick={() => handleSecondaryAction(shipment)}
                          className="button-secondary"
                        >
                          Flag Exception
                        </button>
                      ) : null}
                      <Link
                        href={`/tracking?waybill=${shipment.waybillNumber}`}
                        className="button-secondary"
                      >
                        View Tracking
                      </Link>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-8 py-10 text-center text-sm text-slate-300"
                >
                  No shipments match the current search and filter combination.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
