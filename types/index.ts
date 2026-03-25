export type ShipmentStatus =
  | "Pending Pickup"
  | "Picked Up"
  | "In Transit"
  | "Out for Delivery"
  | "Delivered"
  | "Exception";

export type ServiceLevel = "Same Day" | "Express" | "Economy" | "Freight";
export type ShipmentPriority = "Critical" | "Standard";

export interface ContactDetails {
  name: string;
  company?: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
}

export interface PackageProfile {
  pieces: number;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  declaredValue: number;
  description: string;
}

export interface TrackingEvent {
  id: string;
  status: ShipmentStatus;
  timestamp: string;
  location: string;
  description: string;
  actor: string;
}

export interface Shipment {
  id: string;
  waybillNumber: string;
  referenceCode: string;
  status: ShipmentStatus;
  serviceLevel: ServiceLevel;
  originHub: string;
  destinationHub: string;
  sender: ContactDetails;
  receiver: ContactDetails;
  package: PackageProfile;
  createdAt: string;
  eta: string;
  lastUpdatedAt: string;
  assignedDriver?: string;
  priority: ShipmentPriority;
  trackingEvents: TrackingEvent[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  hub: string;
  avatarUrl: string;
  permissions: string[];
}

export interface ShipmentDraftInput {
  senderName: string;
  senderCompany?: string;
  senderEmail: string;
  senderPhone: string;
  senderAddress: string;
  senderCity: string;
  senderCountry: string;
  receiverName: string;
  receiverCompany?: string;
  receiverEmail: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverCity: string;
  receiverCountry: string;
  originHub: string;
  destinationHub: string;
  serviceLevel: ServiceLevel;
  pieces: number;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  declaredValue: number;
  packageDescription: string;
  handlingInstructions?: string;
  priority: ShipmentPriority;
}
