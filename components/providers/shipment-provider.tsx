"use client";

import { createContext, useEffect, useState } from "react";
import { mockShipments } from "@/lib/mock-data";
import {
  advanceShipmentLifecycle,
  createShipmentFromDraft,
  flagShipmentException,
  resumeShipmentLifecycle,
  SHIPMENT_STORAGE_KEY,
} from "@/lib/shipment-operations";
import { Shipment, ShipmentDraftInput } from "@/types";

interface ShipmentContextValue {
  shipments: Shipment[];
  hasHydrated: boolean;
  createShipment: (draft: ShipmentDraftInput, actorName: string) => Shipment;
  advanceShipment: (
    waybillNumber: string,
    actorName: string,
    note?: string,
  ) => Shipment | null;
  flagException: (
    waybillNumber: string,
    actorName: string,
    note?: string,
  ) => Shipment | null;
  resumeShipment: (
    waybillNumber: string,
    actorName: string,
    note?: string,
  ) => Shipment | null;
  resetShipments: () => void;
  findShipment: (lookup: string) => Shipment | undefined;
}

export const ShipmentContext = createContext<ShipmentContextValue | null>(null);

interface ShipmentProviderProps {
  children: React.ReactNode;
}

function loadPersistedShipments() {
  if (typeof window === "undefined") {
    return mockShipments;
  }

  const persistedValue = window.localStorage.getItem(SHIPMENT_STORAGE_KEY);

  if (!persistedValue) {
    return mockShipments;
  }

  try {
    const parsedValue = JSON.parse(persistedValue) as Shipment[];
    return Array.isArray(parsedValue) ? parsedValue : mockShipments;
  } catch {
    return mockShipments;
  }
}

export function ShipmentProvider({ children }: ShipmentProviderProps) {
  const [shipments, setShipments] = useState<Shipment[]>(mockShipments);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setShipments(loadPersistedShipments());
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    if (!hasHydrated || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(SHIPMENT_STORAGE_KEY, JSON.stringify(shipments));
  }, [hasHydrated, shipments]);

  const createShipment = (draft: ShipmentDraftInput, actorName: string) => {
    const nextShipment = createShipmentFromDraft(draft, actorName);
    setShipments((currentShipments) => [nextShipment, ...currentShipments]);
    return nextShipment;
  };

  const advanceShipment = (
    waybillNumber: string,
    actorName: string,
    note?: string,
  ) => {
    let updatedShipment: Shipment | null = null;

    setShipments((currentShipments) =>
      currentShipments.map((shipment) => {
        if (shipment.waybillNumber !== waybillNumber) {
          return shipment;
        }

        updatedShipment = advanceShipmentLifecycle(shipment, actorName, note);
        return updatedShipment;
      }),
    );

    return updatedShipment;
  };

  const flagException = (
    waybillNumber: string,
    actorName: string,
    note?: string,
  ) => {
    let updatedShipment: Shipment | null = null;

    setShipments((currentShipments) =>
      currentShipments.map((shipment) => {
        if (shipment.waybillNumber !== waybillNumber) {
          return shipment;
        }

        updatedShipment = flagShipmentException(shipment, actorName, note);
        return updatedShipment;
      }),
    );

    return updatedShipment;
  };

  const resumeShipment = (
    waybillNumber: string,
    actorName: string,
    note?: string,
  ) => {
    let updatedShipment: Shipment | null = null;

    setShipments((currentShipments) =>
      currentShipments.map((shipment) => {
        if (shipment.waybillNumber !== waybillNumber) {
          return shipment;
        }

        updatedShipment = resumeShipmentLifecycle(shipment, actorName, note);
        return updatedShipment;
      }),
    );

    return updatedShipment;
  };

  const resetShipments = () => {
    setShipments(mockShipments);
  };

  const findShipment = (lookup: string) => {
    const normalizedLookup = lookup.trim().toLowerCase();

    return shipments.find(
      (shipment) =>
        shipment.waybillNumber.toLowerCase() === normalizedLookup ||
        shipment.referenceCode.toLowerCase() === normalizedLookup,
    );
  };

  return (
    <ShipmentContext.Provider
      value={{
        shipments,
        hasHydrated,
        createShipment,
        advanceShipment,
        flagException,
        resumeShipment,
        resetShipments,
        findShipment,
      }}
    >
      {children}
    </ShipmentContext.Provider>
  );
}
