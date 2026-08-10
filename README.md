# Bharat Laundary — Next.js + Neon + Drizzle

Recreation of the Lovable laundry app with a real database. Orders are stored in
Neon (Postgres) via Drizzle ORM, and each order can print Odoo-style cloth tags
(one label per garment, `n / total / total`) as a PDF.

## Setup

1. Create a free database at [neon.tech](https://neon.tech), copy the connection
   string.
2. `copy .env.example .env` and paste the connection string into `DATABASE_URL`.
3. Install and initialise:

   ```bash
   npm install
   npm run db:push   # create tables in Neon
   npm run db:seed   # services + 124 catalog items from the Odoo export, riders, sample order S00703
   npm run dev       # http://localhost:3000
   ```

## What's inside

| Route | Purpose |
| --- | --- |
| `/` | Public site with booking form — saves a pickup order to the DB |
| `/admin` | Operations dashboard (revenue, pickups, wash floor, riders) |
| `/admin/orders` | Search/filter orders, change status, assign rider, mark paid |
| `/admin/orders/new` | Create an order from the real Odoo catalog |
| `/admin/tags` | Tag preview + **Download PDF** (Odoo "Laundry Tags" layout) + print |
| `/admin/invoices` | GST invoice preview + print |
| `/admin/catalog` | Edit services (WI/WF/DC/SI/PL/RW/SP/ST/AD) and item prices |
| `/admin/riders` | Manage pickup/delivery partners |

Tag PDF endpoint: `GET /api/orders/:id/tags` → one 4×6" label page per piece,
matching `Laundry Tags - S00703.pdf` (timestamp, BHARAT LAUNDARY, order number,
customer, service code pill, service name, `n / total / total`,
bharatlaundary.com).

## Notes

- Order numbers continue the Odoo sequence (`S00703` = seeded sample; new
  orders get `S00704`, `S00705`, …).
- Catalog was imported from `Product (product.template).xlsx`; service-code
  labels (PL, RW, SP…) can be renamed in Admin → Catalog.
- The admin area has no authentication yet — add auth before deploying
  publicly.
