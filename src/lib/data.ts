import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  catalogItems,
  customers,
  orders,
  riders,
  serviceCategories,
  type OrderWithDetails,
} from "@/db/schema";

export async function getOrders(): Promise<OrderWithDetails[]> {
  return db.query.orders.findMany({
    with: { customer: true, rider: true, items: true },
    orderBy: [desc(orders.createdAt), desc(orders.id)],
  });
}

export async function getOrder(id: number): Promise<OrderWithDetails | undefined> {
  return db.query.orders.findFirst({
    where: eq(orders.id, id),
    with: { customer: true, rider: true, items: true },
  });
}

export async function getRiders() {
  return db.select().from(riders).orderBy(riders.name);
}

export async function getCategories() {
  return db.select().from(serviceCategories).orderBy(serviceCategories.id);
}

export async function getCatalog() {
  return db.query.catalogItems.findMany({
    with: { category: true },
    orderBy: [catalogItems.name],
  });
}

export async function getCustomers() {
  return db.select().from(customers).orderBy(customers.name);
}
