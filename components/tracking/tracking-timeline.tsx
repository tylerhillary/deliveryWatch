import { CheckCircle2, CircleDashed, Truck } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { TrackingEvent } from "@/types";

interface TrackingTimelineProps {
  events: TrackingEvent[];
  currentStatus: string;
}

export function TrackingTimeline({
  events,
  currentStatus,
}: TrackingTimelineProps) {
  const lastIndex = events.length - 1;

  return (
    <div className="space-y-5">
      {events.map((event, index) => {
        const isLatest = index === lastIndex;
        const isDelivered = event.status === "Delivered";

        return (
          <div key={event.id} className="relative pl-12">
            {index !== lastIndex ? (
              <span className="absolute left-[13px] top-8 h-[calc(100%-0.5rem)] w-px bg-white/10" />
            ) : null}
            <span
              className={`absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border ${
                isDelivered || isLatest
                  ? "border-success-400/40 bg-success-500/15 text-success-300"
                  : "border-white/10 bg-brand-950/80 text-slate-400"
              }`}
            >
              {isDelivered ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : isLatest ? (
                <Truck className="h-4 w-4" />
              ) : (
                <CircleDashed className="h-4 w-4" />
              )}
            </span>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
                      {event.status}
                    </p>
                    {isLatest ? (
                      <span className="rounded-full border border-success-400/30 bg-success-500/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.24em] text-success-300">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{event.description}</p>
                </div>
                <div className="text-sm text-slate-400 sm:text-right">
                  <p>{formatDateTime(event.timestamp)}</p>
                  <p className="mt-1">{event.location}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-slate-500">
                <span>Handled By {event.actor}</span>
                <span>Network Status {currentStatus}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
