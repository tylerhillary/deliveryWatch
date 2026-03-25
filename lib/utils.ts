import { ShipmentStatus } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDateTime(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateString));
}

export function formatShortDate(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusClasses(status: ShipmentStatus) {
  switch (status) {
    case "Delivered":
      return "border-success-400/40 bg-success-500/15 text-success-300";
    case "Out for Delivery":
      return "border-sky-400/40 bg-sky-500/15 text-sky-300";
    case "In Transit":
      return "border-amber-400/40 bg-amber-500/15 text-amber-300";
    case "Pending Pickup":
      return "border-slate-400/30 bg-slate-500/10 text-slate-200";
    case "Picked Up":
      return "border-cyan-400/40 bg-cyan-500/15 text-cyan-300";
    case "Exception":
      return "border-rose-400/40 bg-rose-500/15 text-rose-300";
    default:
      return "border-white/10 bg-white/5 text-slate-200";
  }
}

export function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
