"use client";

import Link from "next/link";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  ClipboardCheck,
  PackagePlus,
  ScanSearch,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useSession } from "@/hooks/use-session";
import { useShipments } from "@/hooks/use-shipments";
import { ShipmentPriority } from "@/types";

const shipmentFormSchema = z.object({
  senderName: z.string().min(2, "Sender name is required."),
  senderCompany: z.string().optional(),
  senderPhone: z.string().min(7, "Enter a reachable sender phone number."),
  senderEmail: z.string().email("Enter a valid sender email address."),
  senderAddress: z.string().min(10, "Provide a full sender pickup address."),
  senderCity: z.string().min(2, "Sender city is required."),
  senderCountry: z.string().min(2, "Sender country is required."),
  receiverName: z.string().min(2, "Receiver name is required."),
  receiverCompany: z.string().optional(),
  receiverPhone: z.string().min(7, "Enter a reachable receiver phone number."),
  receiverEmail: z.string().email("Enter a valid receiver email address."),
  receiverAddress: z.string().min(10, "Provide a full delivery address."),
  receiverCity: z.string().min(2, "Receiver city is required."),
  receiverCountry: z.string().min(2, "Receiver country is required."),
  originHub: z.string().min(2, "Origin hub is required."),
  destinationHub: z.string().min(2, "Destination hub is required."),
  serviceLevel: z.enum(["Same Day", "Express", "Economy", "Freight"]),
  priority: z.enum(["Critical", "Standard"]),
  pieces: z.coerce.number().int().min(1, "At least one package piece is required."),
  weightKg: z.coerce.number().positive("Weight must be greater than zero."),
  lengthCm: z.coerce.number().positive("Length must be greater than zero."),
  widthCm: z.coerce.number().positive("Width must be greater than zero."),
  heightCm: z.coerce.number().positive("Height must be greater than zero."),
  declaredValue: z.coerce.number().min(0, "Declared value cannot be negative."),
  packageDescription: z.string().min(4, "Describe the package contents."),
  handlingInstructions: z
    .string()
    .max(220, "Keep handling instructions under 220 characters.")
    .optional(),
});

type ShipmentFormValues = z.infer<typeof shipmentFormSchema>;

interface SubmissionSnapshot {
  waybillNumber: string;
  referenceCode: string;
  receiverName: string;
  destinationHub: string;
  priority: ShipmentPriority;
}

function getDefaultValues(activeHub: string): ShipmentFormValues {
  return {
    senderName: "",
    senderCompany: "",
    senderPhone: "",
    senderEmail: "",
    senderAddress: "",
    senderCity: "",
    senderCountry: "Nigeria",
    receiverName: "",
    receiverCompany: "",
    receiverPhone: "",
    receiverEmail: "",
    receiverAddress: "",
    receiverCity: "",
    receiverCountry: "Nigeria",
    originHub: activeHub,
    destinationHub: "",
    serviceLevel: "Express",
    priority: "Standard",
    pieces: 1,
    weightKg: 1,
    lengthCm: 30,
    widthCm: 20,
    heightCm: 18,
    declaredValue: 0,
    packageDescription: "",
    handlingInstructions: "",
  };
}

const fieldStyles = "field-base min-h-12";

export function CreateShipmentForm() {
  const { activeHub, currentUser } = useSession();
  const { createShipment } = useShipments();
  const [submission, setSubmission] = useState<SubmissionSnapshot | null>(null);
  const defaultValues = getDefaultValues(activeHub);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ShipmentFormValues>({
    resolver: zodResolver(shipmentFormSchema),
    defaultValues,
  });

  const onSubmit = (values: ShipmentFormValues) => {
    const nextShipment = createShipment(values, currentUser.name);

    setSubmission({
      waybillNumber: nextShipment.waybillNumber,
      referenceCode: nextShipment.referenceCode,
      receiverName: nextShipment.receiver.name,
      destinationHub: nextShipment.destinationHub,
      priority: nextShipment.priority,
    });

    reset(getDefaultValues(activeHub));
  };

  return (
    <section id="create-shipment" className="panel p-6 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="eyebrow">Waybill Generation</p>
          <h2 className="mt-3 font-display text-3xl uppercase tracking-[0.16em] text-white">
            Create a live shipment record with operational safeguards
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            Every successful submission writes a new shipment into the local
            operations ledger, updates dashboard counts, and makes the waybill
            instantly searchable in the tracking portal.
          </p>
        </div>
        <div className="rounded-3xl border border-success-400/20 bg-success-500/10 px-5 py-4">
          <p className="text-xs uppercase tracking-[0.24em] text-success-300">
            Session Context
          </p>
          <p className="mt-2 text-sm font-semibold text-white">{currentUser.name}</p>
          <p className="text-sm text-slate-400">{activeHub}</p>
        </div>
      </div>

      <form className="mt-6 space-y-8" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="h-5 w-5 text-success-300" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                Sender Details
              </h3>
            </div>
            <div className="mt-5 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Sender Name
                  </label>
                  <input {...register("senderName")} className={fieldStyles} />
                  {errors.senderName ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.senderName.message}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Company
                  </label>
                  <input {...register("senderCompany")} className={fieldStyles} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Phone
                  </label>
                  <input {...register("senderPhone")} className={fieldStyles} />
                  {errors.senderPhone ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.senderPhone.message}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Email
                  </label>
                  <input
                    type="email"
                    {...register("senderEmail")}
                    className={fieldStyles}
                  />
                  {errors.senderEmail ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.senderEmail.message}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    City
                  </label>
                  <input {...register("senderCity")} className={fieldStyles} />
                  {errors.senderCity ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.senderCity.message}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Country
                  </label>
                  <input {...register("senderCountry")} className={fieldStyles} />
                  {errors.senderCountry ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.senderCountry.message}
                    </p>
                  ) : null}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                  Pickup Address
                </label>
                <textarea
                  {...register("senderAddress")}
                  className={`${fieldStyles} min-h-28 resize-none`}
                />
                {errors.senderAddress ? (
                  <p className="mt-2 text-sm text-rose-300">
                    {errors.senderAddress.message}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-3">
              <PackagePlus className="h-5 w-5 text-success-300" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
                Receiver Details
              </h3>
            </div>
            <div className="mt-5 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Receiver Name
                  </label>
                  <input {...register("receiverName")} className={fieldStyles} />
                  {errors.receiverName ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.receiverName.message}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Company
                  </label>
                  <input {...register("receiverCompany")} className={fieldStyles} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Phone
                  </label>
                  <input {...register("receiverPhone")} className={fieldStyles} />
                  {errors.receiverPhone ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.receiverPhone.message}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Email
                  </label>
                  <input
                    type="email"
                    {...register("receiverEmail")}
                    className={fieldStyles}
                  />
                  {errors.receiverEmail ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.receiverEmail.message}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    City
                  </label>
                  <input {...register("receiverCity")} className={fieldStyles} />
                  {errors.receiverCity ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.receiverCity.message}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                    Country
                  </label>
                  <input {...register("receiverCountry")} className={fieldStyles} />
                  {errors.receiverCountry ? (
                    <p className="mt-2 text-sm text-rose-300">
                      {errors.receiverCountry.message}
                    </p>
                  ) : null}
                </div>
              </div>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                  Delivery Address
                </label>
                <textarea
                  {...register("receiverAddress")}
                  className={`${fieldStyles} min-h-28 resize-none`}
                />
                {errors.receiverAddress ? (
                  <p className="mt-2 text-sm text-rose-300">
                    {errors.receiverAddress.message}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-5">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Origin Hub
              </label>
              <input {...register("originHub")} className={fieldStyles} />
              {errors.originHub ? (
                <p className="mt-2 text-sm text-rose-300">{errors.originHub.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Destination Hub
              </label>
              <input {...register("destinationHub")} className={fieldStyles} />
              {errors.destinationHub ? (
                <p className="mt-2 text-sm text-rose-300">
                  {errors.destinationHub.message}
                </p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Service Level
              </label>
              <select {...register("serviceLevel")} className={fieldStyles}>
                <option value="Same Day">Same Day</option>
                <option value="Express">Express</option>
                <option value="Economy">Economy</option>
                <option value="Freight">Freight</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Priority
              </label>
              <select {...register("priority")} className={fieldStyles}>
                <option value="Standard">Standard</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Declared Value
              </label>
              <input
                type="number"
                min="0"
                step="1"
                {...register("declaredValue")}
                className={fieldStyles}
              />
              {errors.declaredValue ? (
                <p className="mt-2 text-sm text-rose-300">
                  {errors.declaredValue.message}
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Pieces
              </label>
              <input
                type="number"
                min="1"
                step="1"
                {...register("pieces")}
                className={fieldStyles}
              />
              {errors.pieces ? (
                <p className="mt-2 text-sm text-rose-300">{errors.pieces.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Weight (kg)
              </label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                {...register("weightKg")}
                className={fieldStyles}
              />
              {errors.weightKg ? (
                <p className="mt-2 text-sm text-rose-300">{errors.weightKg.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Length (cm)
              </label>
              <input
                type="number"
                min="1"
                step="1"
                {...register("lengthCm")}
                className={fieldStyles}
              />
              {errors.lengthCm ? (
                <p className="mt-2 text-sm text-rose-300">{errors.lengthCm.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Width (cm)
              </label>
              <input
                type="number"
                min="1"
                step="1"
                {...register("widthCm")}
                className={fieldStyles}
              />
              {errors.widthCm ? (
                <p className="mt-2 text-sm text-rose-300">{errors.widthCm.message}</p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Height (cm)
              </label>
              <input
                type="number"
                min="1"
                step="1"
                {...register("heightCm")}
                className={fieldStyles}
              />
              {errors.heightCm ? (
                <p className="mt-2 text-sm text-rose-300">{errors.heightCm.message}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Package Description
              </label>
              <textarea
                {...register("packageDescription")}
                className={`${fieldStyles} min-h-28 resize-none`}
                placeholder="Medical supplies, documents, electronics, spare parts, or retail stock."
              />
              {errors.packageDescription ? (
                <p className="mt-2 text-sm text-rose-300">
                  {errors.packageDescription.message}
                </p>
              ) : null}
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-400">
                Handling Instructions
              </label>
              <textarea
                {...register("handlingInstructions")}
                className={`${fieldStyles} min-h-28 resize-none`}
                placeholder="Fragile handling, loading dock instructions, or receiver delivery notes."
              />
              {errors.handlingInstructions ? (
                <p className="mt-2 text-sm text-rose-300">
                  {errors.handlingInstructions.message}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm leading-7 text-slate-400">
            Submission creates a real operational shipment record, ready for
            pickup, dashboard management, and customer tracking lookup.
          </p>
          <button type="submit" className="button-primary min-w-52" disabled={isSubmitting}>
            {isSubmitting ? "Creating Shipment..." : "Create Live Shipment"}
          </button>
        </div>
      </form>

      {submission ? (
        <div className="mt-6 rounded-3xl border border-success-400/25 bg-success-500/10 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-success-300" />
            <div className="w-full">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-success-300">
                Shipment Created
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                {submission.waybillNumber} is now live for {submission.receiverName}
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">
                Reference {submission.referenceCode}. Priority {submission.priority}. The
                waybill is queued for operational processing to {submission.destinationHub}.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`/tracking?waybill=${submission.waybillNumber}`}
                  className="button-primary gap-2"
                >
                  Track Shipment
                  <ScanSearch className="h-4 w-4" />
                </Link>
                <Link href="/tracking" className="button-secondary">
                  Open Tracking Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
