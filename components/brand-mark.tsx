import Link from "next/link";
import { Boxes } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Link
      href="/dashboard"
      className="inline-flex items-center gap-3 rounded-2xl px-2 py-1 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-success-400/30 bg-success-500/10 text-success-300">
        <Boxes className="h-5 w-5" />
      </span>
      <span className={cn("flex flex-col", compact && "sr-only")}>
        <span className="font-display text-2xl uppercase tracking-[0.2em] text-white">
          Delivery
        </span>
        <span className="-mt-1 text-xs uppercase tracking-[0.32em] text-slate-400">
          Command Logistics
        </span>
      </span>
    </Link>
  );
}
