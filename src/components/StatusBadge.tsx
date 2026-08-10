import type { OrderStatus } from "@/db/schema";

/* Same status tones as the Lovable source's statusTone map. */
const tones: Record<OrderStatus, string> = {
  "Pickup Scheduled": "bg-warning/20 text-warning-foreground border-warning/40",
  "Picked Up": "bg-info/15 text-info border-info/40",
  "In Wash": "bg-primary/15 text-primary border-primary/40",
  Ready: "bg-berry/15 text-berry border-berry/40",
  "Out for Delivery": "bg-accent/25 text-accent-foreground border-accent/50",
  Delivered: "bg-success/20 text-success border-success/40",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-semibold ${tones[status]}`}
    >
      {status}
    </span>
  );
}
