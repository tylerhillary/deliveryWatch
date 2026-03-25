import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SummaryCardProps {
  title: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone: "brand" | "success" | "warning";
}

const toneStyles: Record<SummaryCardProps["tone"], string> = {
  brand: "bg-sky-500/10 text-sky-300",
  success: "bg-success-500/10 text-success-300",
  warning: "bg-amber-500/10 text-amber-300",
};

export function SummaryCard({
  title,
  value,
  detail,
  icon: Icon,
  tone,
}: SummaryCardProps) {
  return (
    <div className="panel p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
            {title}
          </p>
          <p className="mt-3 font-display text-4xl uppercase tracking-[0.12em] text-white">
            {value}
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-400">{detail}</p>
        </div>
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl",
            toneStyles[tone],
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
