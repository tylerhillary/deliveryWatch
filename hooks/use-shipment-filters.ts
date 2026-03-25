"use client";

import { useState } from "react";
import { Shipment, ShipmentStatus } from "@/types";

export type ShipmentStatusFilter = ShipmentStatus | "All";
export type ShipmentSortKey =
  | "createdAt"
  | "eta"
  | "status"
  | "destinationHub"
  | "weightKg";
export type SortDirection = "asc" | "desc";

function compareValues(
  left: string | number,
  right: string | number,
  direction: SortDirection,
) {
  if (left === right) {
    return 0;
  }

  const order = left > right ? 1 : -1;
  return direction === "asc" ? order : order * -1;
}

export function useShipmentFilters(shipments: Shipment[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ShipmentStatusFilter>("All");
  const [sortKey, setSortKey] = useState<ShipmentSortKey>("eta");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredShipments = shipments
    .filter((shipment) => {
      const matchesStatus =
        statusFilter === "All" || shipment.status === statusFilter;

      if (!normalizedQuery) {
        return matchesStatus;
      }

      const searchableFields = [
        shipment.waybillNumber,
        shipment.referenceCode,
        shipment.sender.name,
        shipment.receiver.name,
        shipment.destinationHub,
      ];

      return (
        matchesStatus &&
        searchableFields.some((field) =>
          field.toLowerCase().includes(normalizedQuery),
        )
      );
    })
    .sort((leftShipment, rightShipment) => {
      switch (sortKey) {
        case "createdAt":
          return compareValues(
            new Date(leftShipment.createdAt).getTime(),
            new Date(rightShipment.createdAt).getTime(),
            sortDirection,
          );
        case "eta":
          return compareValues(
            new Date(leftShipment.eta).getTime(),
            new Date(rightShipment.eta).getTime(),
            sortDirection,
          );
        case "status":
          return compareValues(
            leftShipment.status,
            rightShipment.status,
            sortDirection,
          );
        case "destinationHub":
          return compareValues(
            leftShipment.destinationHub,
            rightShipment.destinationHub,
            sortDirection,
          );
        case "weightKg":
          return compareValues(
            leftShipment.package.weightKg,
            rightShipment.package.weightKg,
            sortDirection,
          );
        default:
          return 0;
      }
    });

  const toggleSort = (key: ShipmentSortKey) => {
    if (sortKey === key) {
      setSortDirection((currentDirection) =>
        currentDirection === "asc" ? "desc" : "asc",
      );
      return;
    }

    setSortKey(key);
    setSortDirection("asc");
  };

  return {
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
  };
}
