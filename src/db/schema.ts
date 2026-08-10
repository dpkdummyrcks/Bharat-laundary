import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const ORDER_STATUSES = [
  "Pickup Scheduled",
  "Picked Up",
  "In Wash",
  "Ready",
  "Out for Delivery",
  "Delivered",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const orderStatusEnum = pgEnum("order_status", ORDER_STATUSES);

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  username: varchar("username", { length: 60 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 200 }).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const serviceCategories = pgTable("service_categories", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 8 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description").notNull().default(""),
  tat: varchar("tat", { length: 40 }).notNull().default("48 hrs"),
});

export const catalogItems = pgTable("catalog_items", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id")
    .notNull()
    .references(() => serviceCategories.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 160 }).notNull(),
  unit: varchar("unit", { length: 40 }).notNull().default("per piece"),
  price: integer("price").notNull().default(0),
  active: boolean("active").notNull().default(true),
});

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  address: text("address").notNull().default(""),
  city: varchar("city", { length: 80 }).notNull().default("Bhubaneswar"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const riders = pgTable("riders", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull().default(""),
  zone: varchar("zone", { length: 80 }).notNull().default(""),
  active: boolean("active").notNull().default(true),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 16 }).notNull().unique(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id),
  slot: varchar("slot", { length: 80 }).notNull().default(""),
  status: orderStatusEnum("status").notNull().default("Pickup Scheduled"),
  riderId: integer("rider_id").references(() => riders.id),
  paid: boolean("paid").notNull().default(false),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  garment: varchar("garment", { length: 160 }).notNull(),
  serviceCode: varchar("service_code", { length: 8 }).notNull(),
  serviceName: varchar("service_name", { length: 120 }).notNull(),
  qty: integer("qty").notNull().default(1),
  rate: integer("rate").notNull().default(0),
});

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(customers, { fields: [orders.customerId], references: [customers.id] }),
  rider: one(riders, { fields: [orders.riderId], references: [riders.id] }),
  items: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
}));

export const customersRelations = relations(customers, ({ many }) => ({
  orders: many(orders),
}));

export const serviceCategoriesRelations = relations(serviceCategories, ({ many }) => ({
  items: many(catalogItems),
}));

export const catalogItemsRelations = relations(catalogItems, ({ one }) => ({
  category: one(serviceCategories, {
    fields: [catalogItems.categoryId],
    references: [serviceCategories.id],
  }),
}));

export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Customer = typeof customers.$inferSelect;
export type Rider = typeof riders.$inferSelect;
export type ServiceCategory = typeof serviceCategories.$inferSelect;
export type CatalogItem = typeof catalogItems.$inferSelect;

export type OrderWithDetails = Order & {
  customer: Customer;
  rider: Rider | null;
  items: OrderItem[];
};
