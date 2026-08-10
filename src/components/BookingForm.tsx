"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { createBooking } from "@/lib/actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SERVICES = [
  { code: "WF", name: "Wash & Fold" },
  { code: "WI", name: "Wash & Iron" },
  { code: "DC", name: "Dry Cleaning" },
  { code: "SI", name: "Steam Iron" },
];

const SLOTS = [
  "Today 6–9 PM",
  "Tomorrow 8–11 AM",
  "Tomorrow 6–9 PM",
  "Pick a date later",
];

const inputCls =
  "mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-6 w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
    >
      {pending ? "Booking…" : "Confirm free pickup"}
    </button>
  );
}

export function BookingForm({ booked }: { booked: boolean }) {
  const [service, setService] = useState(
    `${SERVICES[0].code}|${SERVICES[0].name}`,
  );
  const [slot, setSlot] = useState(SLOTS[1]);

  return (
    <form
      action={createBooking}
      className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-lift)] sm:p-8"
    >
      <h3 className="text-xl">Book a free pickup</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        No minimum order. Pay after delivery.
      </p>

      {booked && (
        <p className="mt-4 rounded-xl border border-success/40 bg-success/15 px-4 py-3 text-sm font-medium text-success">
          Pickup requested! Our partner will call you in 10 minutes.
        </p>
      )}

      <input type="hidden" name="service" value={service} />
      <input type="hidden" name="slot" value={slot} />

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Full name
          <input
            name="name"
            required
            placeholder="Vikram Singh"
            className={inputCls}
          />
        </label>
        <label className="block text-sm font-medium">
          Mobile number
          <input
            name="phone"
            type="tel"
            inputMode="numeric"
            pattern="[0-9+ ]{10,14}"
            placeholder="94390 41274"
            required
            className={inputCls}
          />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">
          Pickup address
          <input
            name="address"
            required
            placeholder="Flat 402, Puri Canal Road"
            className={inputCls}
          />
        </label>
        <div className="space-y-1.5">
          <span className="text-sm font-medium">Service</span>
          <Select value={service} onValueChange={setService}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SERVICES.map((s) => (
                <SelectItem key={s.code} value={`${s.code}|${s.name}`}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <span className="text-sm font-medium">Pickup slot</span>
          <Select value={slot} onValueChange={setSlot}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SLOTS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <label className="block text-sm font-medium sm:col-span-2">
          City
          <input name="city" placeholder="Noida" className={inputCls} />
        </label>
      </div>

      <SubmitButton />
      <p className="mt-3 text-center text-xs text-muted-foreground">
        48-hour delivery • Live order tracking • 100% garment safety promise
      </p>
    </form>
  );
}
