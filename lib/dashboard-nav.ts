import {
  ClipboardPlus,
  LayoutDashboard,
  PackageSearch,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

export interface DashboardNavItem {
  label: string;
  description: string;
  href: string;
  icon: typeof LayoutDashboard;
}

export const dashboardNavigation: DashboardNavItem[] = [
  {
    label: "Command Center",
    description: "Monitor active lanes, hub pressure, and fulfillment throughput.",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Create Shipment",
    description: "Generate and validate new waybills with operational guardrails.",
    href: "/dashboard#create-shipment",
    icon: ClipboardPlus,
  },
  {
    label: "Tracking Lookup",
    description: "Jump directly into public-facing tracking and status verification.",
    href: "/tracking",
    icon: ScanSearch,
  },
  {
    label: "Pending Pickups",
    description: "Review collection commitments and dispatch readiness for the day.",
    href: "/dashboard#pending-pickups",
    icon: PackageSearch,
  },
  {
    label: "Compliance",
    description: "Keep proof-of-delivery quality and checkpoint controls in view.",
    href: "/dashboard#dispatch-discipline",
    icon: ShieldCheck,
  },
];
