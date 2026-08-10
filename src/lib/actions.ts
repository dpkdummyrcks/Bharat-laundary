"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import {
  ORDER_STATUSES,
  catalogItems,
  customers,
  orderItems,
  orders,
  riders,
  serviceCategories,
  type OrderStatus,
} from "@/db/schema";

/** Odoo-style sequential order numbers: seed order S00703 has id 1. */
const ORDER_NUMBER_BASE = 702;

function orderNumberFor(id: number): string {
  return `S${String(ORDER_NUMBER_BASE + id).padStart(5, "0")}`;
}

function requireString(form: FormData, key: string): string {
  const value = form.get(key);
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Missing required field: ${key}`);
  }
  return value.trim();
}

export type OrderLineInput = {
  garment: string;
  serviceCode: string;
  serviceName: string;
  qty: number;
  rate: number;
};

async function insertOrder(input: {
  name: string;
  phone: string;
  address: string;
  city: string;
  slot: string;
  notes?: string;
  lines: OrderLineInput[];
}): Promise<number> {
  const lines = input.lines.filter((l) => l.garment && l.qty > 0);
  if (lines.length === 0) throw new Error("Order needs at least one item");

  const [customer] = await db
    .insert(customers)
    .values({
      name: input.name,
      phone: input.phone,
      address: input.address,
      city: input.city,
    })
    .returning();

  const [order] = await db
    .insert(orders)
    .values({
      orderNumber: "PENDING",
      customerId: customer.id,
      slot: input.slot,
      notes: input.notes ?? "",
    })
    .returning();

  await db
    .update(orders)
    .set({ orderNumber: orderNumberFor(order.id) })
    .where(eq(orders.id, order.id));

  await db.insert(orderItems).values(
    lines.map((l) => ({
      orderId: order.id,
      garment: l.garment,
      serviceCode: l.serviceCode,
      serviceName: l.serviceName,
      qty: Math.max(1, Math.round(l.qty)),
      rate: Math.max(0, Math.round(l.rate)),
    }))
  );

  return order.id;
}

/** Public booking form: creates a pickup order with the chosen service. */
export async function createBooking(form: FormData) {
  const service = requireString(form, "service");
  const [serviceCode, serviceName] = service.split("|");

  await insertOrder({
    name: requireString(form, "name"),
    phone: requireString(form, "phone"),
    address: requireString(form, "address"),
    city: (form.get("city") as string)?.trim() || "Bhubaneswar",
    slot: requireString(form, "slot"),
    notes: "Booked via website",
    lines: [
      {
        garment: serviceName ?? service,
        serviceCode: serviceCode ?? "WF",
        serviceName: serviceName ?? service,
        qty: 1,
        rate: 0,
      },
    ],
  });

  revalidatePath("/admin");
  redirect("/?booked=1#book");
}

/** Admin new-order form: lines arrive as a JSON payload. */
export async function createOrder(form: FormData) {
  const lines = JSON.parse(requireString(form, "lines")) as OrderLineInput[];

  const id = await insertOrder({
    name: requireString(form, "name"),
    phone: requireString(form, "phone"),
    address: (form.get("address") as string)?.trim() ?? "",
    city: (form.get("city") as string)?.trim() || "Bhubaneswar",
    slot: (form.get("slot") as string)?.trim() ?? "",
    lines,
  });

  revalidatePath("/admin");
  redirect(`/admin/tags?order=${id}`);
}

export async function setOrderStatus(orderId: number, status: string) {
  if (!ORDER_STATUSES.includes(status as OrderStatus)) {
    throw new Error(`Invalid status: ${status}`);
  }
  await db.update(orders).set({ status: status as OrderStatus }).where(eq(orders.id, orderId));
  revalidatePath("/admin");
}

export async function assignRider(orderId: number, riderId: number) {
  await db.update(orders).set({ riderId }).where(eq(orders.id, orderId));
  revalidatePath("/admin");
}

export async function markPaid(orderId: number) {
  await db.update(orders).set({ paid: true }).where(eq(orders.id, orderId));
  revalidatePath("/admin");
}

export async function addCatalogItem(form: FormData) {
  await db.insert(catalogItems).values({
    categoryId: Number(requireString(form, "categoryId")),
    name: requireString(form, "name"),
    unit: (form.get("unit") as string)?.trim() || "per piece",
    price: Math.max(0, Math.round(Number(form.get("price") ?? 0))),
  });
  revalidatePath("/admin/catalog");
}

export async function updateCatalogItem(form: FormData) {
  const id = Number(requireString(form, "id"));
  await db
    .update(catalogItems)
    .set({
      name: requireString(form, "name"),
      unit: (form.get("unit") as string)?.trim() || "per piece",
      price: Math.max(0, Math.round(Number(form.get("price") ?? 0))),
      active: form.get("active") === "on",
    })
    .where(eq(catalogItems.id, id));
  revalidatePath("/admin/catalog");
}

export async function deleteCatalogItem(form: FormData) {
  await db.delete(catalogItems).where(eq(catalogItems.id, Number(requireString(form, "id"))));
  revalidatePath("/admin/catalog");
}

export async function updateCategory(form: FormData) {
  const id = Number(requireString(form, "id"));
  await db
    .update(serviceCategories)
    .set({
      name: requireString(form, "name"),
      tat: (form.get("tat") as string)?.trim() || "48 hrs",
    })
    .where(eq(serviceCategories.id, id));
  revalidatePath("/admin/catalog");
}

export async function addRider(form: FormData) {
  await db.insert(riders).values({
    name: requireString(form, "name"),
    phone: (form.get("phone") as string)?.trim() ?? "",
    zone: (form.get("zone") as string)?.trim() ?? "",
  });
  revalidatePath("/admin/riders");
}
