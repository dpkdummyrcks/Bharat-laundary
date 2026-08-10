import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { SERVICE_DEFS } from "../lib/services";
import { hashPassword } from "../lib/auth";
import catalogData from "./seed-catalog.json";

/** Initial admin credential — change it at /admin/settings after first login. */
const DEFAULT_ADMIN = { username: "admin", password: "BharatLaundry@703" };

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const db = drizzle(neon(url), { schema });

  const admins = await db.select().from(schema.adminUsers);
  if (admins.length === 0) {
    console.log(`Creating admin user "${DEFAULT_ADMIN.username}"…`);
    await db.insert(schema.adminUsers).values({
      username: DEFAULT_ADMIN.username,
      passwordHash: await hashPassword(DEFAULT_ADMIN.password),
    });
  }

  const existing = await db.select().from(schema.serviceCategories);
  if (existing.length > 0) {
    console.log("Database already seeded — skipping.");
    return;
  }

  console.log("Seeding service categories…");
  const cats = await db.insert(schema.serviceCategories).values(SERVICE_DEFS).returning();
  const catByCode = new Map(cats.map((c) => [c.code, c.id]));

  console.log(`Seeding ${catalogData.length} catalog items…`);
  await db.insert(schema.catalogItems).values(
    catalogData.map((i) => ({
      categoryId: catByCode.get(i.code)!,
      name: i.name,
      unit: i.unit,
      price: i.price,
      active: true,
    }))
  );

  console.log("Seeding riders…");
  await db.insert(schema.riders).values([
    { name: "Imran Qureshi", phone: "+91 90011 22334", zone: "Saheed Nagar" },
    { name: "Sunil Yadav", phone: "+91 90011 55667", zone: "Patia" },
    { name: "Deepa Nair", phone: "+91 90011 88990", zone: "Old Town" },
    { name: "Vikram Singh", phone: "+91 90012 33445", zone: "Puri Canal Road" },
  ]);

  console.log("Seeding a sample order (mirrors Odoo S00703)…");
  const [customer] = await db
    .insert(schema.customers)
    .values({
      name: "Vikram Singh",
      phone: "+91 94390 41274",
      address: "Puri Canal Road",
      city: "Bhubaneswar",
    })
    .returning();

  const [order] = await db
    .insert(schema.orders)
    .values({
      orderNumber: "S00703",
      customerId: customer.id,
      slot: "Today 6–9 PM",
      status: "In Wash",
      paid: false,
    })
    .returning();

  await db.insert(schema.orderItems).values([
    {
      orderId: order.id,
      garment: "Wash & Iron",
      serviceCode: "WI",
      serviceName: "Wash & Iron",
      qty: 11,
      rate: 89,
    },
  ]);

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
