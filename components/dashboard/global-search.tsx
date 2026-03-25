"use client";

import { Search } from "lucide-react";
import { useTrackingSearch } from "@/hooks/use-tracking-search";

export function GlobalSearch() {
  const { query, setQuery, submitSearch, isPending } = useTrackingSearch(
    "/tracking",
    "waybill",
  );

  return (
    <form
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault();
        submitSearch();
      }}
    >
      <label htmlFor="global-shipment-search" className="sr-only">
        Global shipment search
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          id="global-shipment-search"
          value={query}
          onChange={(event) => setQuery(event.target.value.toUpperCase())}
          placeholder="Global search by waybill or reference"
          className="field-base min-h-12 pl-11 pr-28"
        />
        <button
          type="submit"
          disabled={isPending}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-success-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-success-400 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-success-400"
        >
          {isPending ? "Syncing" : "Lookup"}
        </button>
      </div>
    </form>
  );
}
