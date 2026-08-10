import type { OrderItem } from "@/db/schema";

export type Tag = {
  /** 1-based position across the whole order */
  index: number;
  /** total pieces in the order */
  total: number;
  garment: string;
  serviceCode: string;
  serviceName: string;
};

/**
 * One tag per physical piece, numbered across the whole order —
 * the Odoo report prints "n / total / total" on each label.
 */
export function buildTags(items: OrderItem[]): Tag[] {
  const total = items.reduce((sum, i) => sum + i.qty, 0);
  const tags: Tag[] = [];
  let index = 1;
  for (const item of items) {
    for (let n = 0; n < item.qty; n++) {
      tags.push({
        index: index++,
        total,
        garment: item.garment,
        serviceCode: item.serviceCode,
        serviceName: item.serviceName,
      });
    }
  }
  return tags;
}
