export function inr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** dd/mm/yy hh:mm — matches the Odoo tag header, e.g. "08/07/26 10:17". */
export function tagTimestamp(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yy = String(date.getFullYear() % 100).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  return `${dd}/${mm}/${yy} ${hh}:${min}`;
}

export function shortDate(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function orderTotal(items: { qty: number; rate: number }[]): number {
  return items.reduce((sum, i) => sum + i.qty * i.rate, 0);
}

export function orderPieces(items: { qty: number }[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}
