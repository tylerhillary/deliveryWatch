"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function useTrackingSearch(
  basePath = "/tracking",
  paramName = "waybill",
) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get(paramName) ?? "");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setQuery(searchParams.get(paramName) ?? "");
  }, [paramName, searchParams]);

  const submitSearch = (nextValue?: string) => {
    const normalizedValue = (nextValue ?? query).trim().toUpperCase();

    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (normalizedValue) {
        params.set(paramName, normalizedValue);
      } else {
        params.delete(paramName);
      }

      const nextUrl = params.toString()
        ? `${basePath}?${params.toString()}`
        : basePath;

      router.push(nextUrl, { scroll: false });
    });
  };

  const clearSearch = () => {
    setQuery("");
    startTransition(() => {
      router.push(basePath, { scroll: false });
    });
  };

  return {
    query,
    setQuery,
    submitSearch,
    clearSearch,
    isPending,
  };
}
