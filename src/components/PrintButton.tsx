"use client";

export function PrintButton({ label = "Print" }: { label?: string }) {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-full border border-input px-5 py-2.5 text-sm font-semibold hover:bg-secondary/40"
    >
      {label}
    </button>
  );
}
