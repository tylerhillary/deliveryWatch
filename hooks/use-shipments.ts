"use client";

import { useContext } from "react";
import { ShipmentContext } from "@/components/providers/shipment-provider";

export function useShipments() {
  const shipments = useContext(ShipmentContext);

  if (!shipments) {
    throw new Error("useShipments must be used within a ShipmentProvider");
  }

  return shipments;
}
