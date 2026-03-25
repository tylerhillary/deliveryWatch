import {
  ServiceLevel,
  Shipment,
  ShipmentDraftInput,
  ShipmentStatus,
  TrackingEvent,
} from "@/types";

export const SHIPMENT_STORAGE_KEY = "delivery-command-shipments-v1";

const STATUS_FLOW: ShipmentStatus[] = [
  "Pending Pickup",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
];

const SERVICE_LEVEL_HOURS: Record<ServiceLevel, number> = {
  "Same Day": 8,
  Express: 24,
  Economy: 72,
  Freight: 96,
};

function addHours(timestamp: string, hours: number) {
  const date = new Date(timestamp);
  date.setHours(date.getHours() + hours);
  return date.toISOString();
}

function sanitizeHubToken(value: string) {
  const token = value
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.slice(0, 1).toUpperCase())
    .join("");

  return token.slice(0, 3) || "HUB";
}

function createWaybillNumber() {
  const year = new Date().getFullYear();
  const sequence = `${Date.now()}`.slice(-5);
  return `WB-${year}-${sequence}`;
}

function createReferenceCode(originHub: string, destinationHub: string) {
  const randomSuffix = Math.floor(Math.random() * 9000) + 1000;
  return `${sanitizeHubToken(originHub)}-${sanitizeHubToken(destinationHub)}-${randomSuffix}`;
}

function createRouteActor(actorName: string, shipment: Shipment) {
  return shipment.assignedDriver ?? actorName;
}

function getLocationForStatus(shipment: Shipment, status: ShipmentStatus) {
  switch (status) {
    case "Pending Pickup":
    case "Picked Up":
      return shipment.originHub;
    case "In Transit":
      return `${shipment.originHub} Linehaul Corridor`;
    case "Out for Delivery":
    case "Delivered":
    case "Exception":
      return shipment.destinationHub;
    default:
      return shipment.originHub;
  }
}

function createTrackingDescription(
  shipment: Shipment,
  status: ShipmentStatus,
  actorName: string,
  note?: string,
) {
  const baseDescription = (() => {
    switch (status) {
      case "Pending Pickup":
        return `Shipment created and queued for pickup scheduling at ${shipment.originHub}.`;
      case "Picked Up":
        return `Shipment collected from sender and checked into the ${shipment.originHub} dispatch stream.`;
      case "In Transit":
        return `Shipment departed ${shipment.originHub} and is moving through the intercity linehaul network.`;
      case "Out for Delivery":
        return `Shipment released to the final-mile team for receiver delivery at ${shipment.destinationHub}.`;
      case "Delivered":
        return `Shipment delivered successfully to ${shipment.receiver.name} with completion recorded by ${actorName}.`;
      case "Exception":
        return `Operational exception logged for this shipment and assigned for intervention review.`;
      default:
        return `Shipment status updated to ${status}.`;
    }
  })();

  return note ? `${baseDescription} ${note}` : baseDescription;
}

function createTrackingEvent(
  shipment: Shipment,
  status: ShipmentStatus,
  actorName: string,
  timestamp: string,
  note?: string,
): TrackingEvent {
  return {
    id: `evt_${shipment.id}_${timestamp}`,
    status,
    timestamp,
    location: getLocationForStatus(shipment, status),
    description: createTrackingDescription(shipment, status, actorName, note),
    actor: actorName,
  };
}

function createAssignedDriver(shipment: Shipment) {
  const routeToken = shipment.destinationHub
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.slice(0, 1).toUpperCase())
    .join("");

  return `Route ${routeToken || "FM"}-${shipment.waybillNumber.slice(-4)}`;
}

function getNextStatus(status: ShipmentStatus) {
  const currentIndex = STATUS_FLOW.indexOf(status);

  if (currentIndex === -1 || currentIndex === STATUS_FLOW.length - 1) {
    return null;
  }

  return STATUS_FLOW[currentIndex + 1];
}

function getLastOperationalStatus(shipment: Shipment) {
  const latestEvent = [...shipment.trackingEvents]
    .reverse()
    .find((event) => event.status !== "Exception");

  return latestEvent?.status ?? "Pending Pickup";
}

export function getShipmentPrimaryActionLabel(status: ShipmentStatus) {
  switch (status) {
    case "Pending Pickup":
      return "Mark Picked Up";
    case "Picked Up":
      return "Dispatch Transit";
    case "In Transit":
      return "Start Final Mile";
    case "Out for Delivery":
      return "Confirm Delivery";
    case "Exception":
      return "Resume Shipment";
    case "Delivered":
      return "Completed";
    default:
      return "Update";
  }
}

export function canAdvanceShipment(status: ShipmentStatus) {
  return status !== "Delivered";
}

export function canFlagException(status: ShipmentStatus) {
  return status !== "Delivered" && status !== "Exception";
}

export function createShipmentFromDraft(
  draft: ShipmentDraftInput,
  actorName: string,
): Shipment {
  const createdAt = new Date().toISOString();
  const waybillNumber = createWaybillNumber();
  const shipment: Shipment = {
    id: `shp_${waybillNumber.replace(/[^0-9]/g, "")}`,
    waybillNumber,
    referenceCode: createReferenceCode(draft.originHub, draft.destinationHub),
    status: "Pending Pickup",
    serviceLevel: draft.serviceLevel,
    originHub: draft.originHub,
    destinationHub: draft.destinationHub,
    sender: {
      name: draft.senderName,
      company: draft.senderCompany,
      email: draft.senderEmail,
      phone: draft.senderPhone,
      address: draft.senderAddress,
      city: draft.senderCity,
      country: draft.senderCountry,
    },
    receiver: {
      name: draft.receiverName,
      company: draft.receiverCompany,
      email: draft.receiverEmail,
      phone: draft.receiverPhone,
      address: draft.receiverAddress,
      city: draft.receiverCity,
      country: draft.receiverCountry,
    },
    package: {
      pieces: draft.pieces,
      weightKg: draft.weightKg,
      lengthCm: draft.lengthCm,
      widthCm: draft.widthCm,
      heightCm: draft.heightCm,
      declaredValue: draft.declaredValue,
      description: draft.packageDescription,
    },
    createdAt,
    eta: addHours(createdAt, SERVICE_LEVEL_HOURS[draft.serviceLevel]),
    lastUpdatedAt: createdAt,
    priority: draft.priority,
    trackingEvents: [],
  };

  const initialEvent = createTrackingEvent(
    shipment,
    "Pending Pickup",
    actorName,
    createdAt,
    draft.handlingInstructions,
  );

  return {
    ...shipment,
    trackingEvents: [initialEvent],
  };
}

export function advanceShipmentLifecycle(
  shipment: Shipment,
  actorName: string,
  note?: string,
) {
  if (shipment.status === "Exception") {
    return resumeShipmentLifecycle(shipment, actorName, note);
  }

  const nextStatus = getNextStatus(shipment.status);

  if (!nextStatus) {
    return shipment;
  }

  const timestamp = new Date().toISOString();
  const assignedDriver =
    nextStatus === "Out for Delivery"
      ? shipment.assignedDriver ?? createAssignedDriver(shipment)
      : shipment.assignedDriver;

  const nextShipment: Shipment = {
    ...shipment,
    status: nextStatus,
    assignedDriver,
    lastUpdatedAt: timestamp,
  };

  return {
    ...nextShipment,
    trackingEvents: [
      ...shipment.trackingEvents,
      createTrackingEvent(
        nextShipment,
        nextStatus,
        createRouteActor(actorName, nextShipment),
        timestamp,
        note,
      ),
    ],
  };
}

export function flagShipmentException(
  shipment: Shipment,
  actorName: string,
  note?: string,
) {
  if (!canFlagException(shipment.status)) {
    return shipment;
  }

  const timestamp = new Date().toISOString();
  const nextShipment: Shipment = {
    ...shipment,
    status: "Exception",
    lastUpdatedAt: timestamp,
  };

  return {
    ...nextShipment,
    trackingEvents: [
      ...shipment.trackingEvents,
      createTrackingEvent(nextShipment, "Exception", actorName, timestamp, note),
    ],
  };
}

export function resumeShipmentLifecycle(
  shipment: Shipment,
  actorName: string,
  note?: string,
) {
  if (shipment.status !== "Exception") {
    return shipment;
  }

  const resumedStatus = getLastOperationalStatus(shipment);
  const timestamp = new Date().toISOString();
  const nextShipment: Shipment = {
    ...shipment,
    status: resumedStatus,
    lastUpdatedAt: timestamp,
  };

  return {
    ...nextShipment,
    trackingEvents: [
      ...shipment.trackingEvents,
      createTrackingEvent(
        nextShipment,
        resumedStatus,
        actorName,
        timestamp,
        note ?? "Shipment resumed after exception review.",
      ),
    ],
  };
}
