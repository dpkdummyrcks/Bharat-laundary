import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getCatalog, getCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

// A4 portrait
const PAGE_W = 595;
const PAGE_H = 842;
const MARGIN = 48;

// Brand teal ≈ oklch(0.62 0.166 202)
const TEAL = rgb(0.09, 0.6, 0.69);
const TEAL_SOFT = rgb(0.9, 0.965, 0.975);
const INK = rgb(0.12, 0.17, 0.22);
const MUTED = rgb(0.42, 0.48, 0.53);
const LINE = rgb(0.85, 0.9, 0.92);

/** Helvetica has no ₹ glyph (WinAnsi), so prices use "Rs" in the PDF. */
const rs = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

export async function GET() {
  const [categories, catalog] = await Promise.all([getCategories(), getCatalog()]);
  const items = catalog.filter((i) => i.active);

  const groups = categories
    .map((c) => ({
      category: c,
      items: items
        .filter((i) => i.categoryId === c.id)
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .filter((g) => g.items.length > 0);

  const doc = await PDFDocument.create();
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const regular = await doc.embedFont(StandardFonts.Helvetica);

  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;
  let pageNo = 1;

  const footer = () => {
    page.drawText("bharatlaundary.com  •  +91 99906 49990  •  Bhubaneswar", {
      x: MARGIN,
      y: 24,
      size: 8,
      font: regular,
      color: MUTED,
    });
    const label = `Page ${pageNo}`;
    page.drawText(label, {
      x: PAGE_W - MARGIN - regular.widthOfTextAtSize(label, 8),
      y: 24,
      size: 8,
      font: regular,
      color: MUTED,
    });
  };

  const newPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H]);
    pageNo += 1;
    y = PAGE_H - MARGIN;
    footer();
  };

  const ensure = (needed: number) => {
    if (y - needed < 48) newPage();
  };

  // ── Cover header ─────────────────────────────────────────────────────────
  footer();
  page.drawRectangle({ x: 0, y: PAGE_H - 170, width: PAGE_W, height: 170, color: TEAL });
  page.drawText("BHARAT LAUNDARY", {
    x: MARGIN,
    y: PAGE_H - 78,
    size: 30,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText("Laundry & Dry Cleaning — Price List", {
    x: MARGIN,
    y: PAGE_H - 104,
    size: 14,
    font: regular,
    color: rgb(0.9, 0.98, 1),
  });
  page.drawText(
    "Free doorstep pickup & delivery  •  48-hour turnaround  •  Every garment tagged & tracked",
    { x: MARGIN, y: PAGE_H - 138, size: 9.5, font: regular, color: rgb(0.85, 0.96, 0.98) }
  );
  y = PAGE_H - 200;

  // ── Category sections ────────────────────────────────────────────────────
  for (const { category, items } of groups) {
    ensure(70);

    // Section header band
    page.drawRectangle({
      x: MARGIN,
      y: y - 30,
      width: PAGE_W - MARGIN * 2,
      height: 34,
      color: TEAL_SOFT,
    });
    page.drawText(category.code, {
      x: MARGIN + 10,
      y: y - 20,
      size: 13,
      font: bold,
      color: TEAL,
    });
    page.drawText(category.name, {
      x: MARGIN + 50,
      y: y - 20,
      size: 13,
      font: bold,
      color: INK,
    });
    const tat = `Turnaround: ${category.tat}`;
    page.drawText(tat, {
      x: PAGE_W - MARGIN - 10 - regular.widthOfTextAtSize(tat, 9),
      y: y - 19,
      size: 9,
      font: regular,
      color: MUTED,
    });
    y -= 44;

    if (category.description) {
      ensure(16);
      page.drawText(category.description, {
        x: MARGIN + 2,
        y,
        size: 9,
        font: regular,
        color: MUTED,
      });
      y -= 18;
    }

    for (const item of items) {
      ensure(18);
      page.drawText(item.name, { x: MARGIN + 10, y, size: 10, font: regular, color: INK });
      page.drawText(item.unit, {
        x: PAGE_W - MARGIN - 150,
        y,
        size: 8.5,
        font: regular,
        color: MUTED,
      });
      const price = item.price > 0 ? rs(item.price) : "On request";
      page.drawText(price, {
        x: PAGE_W - MARGIN - 10 - bold.widthOfTextAtSize(price, 10),
        y,
        size: 10,
        font: bold,
        color: TEAL,
      });
      y -= 6;
      page.drawLine({
        start: { x: MARGIN + 10, y },
        end: { x: PAGE_W - MARGIN - 10, y },
        thickness: 0.5,
        color: LINE,
      });
      y -= 12;
    }

    y -= 14;
  }

  // ── Closing note ─────────────────────────────────────────────────────────
  ensure(80);
  page.drawRectangle({
    x: MARGIN,
    y: y - 52,
    width: PAGE_W - MARGIN * 2,
    height: 60,
    color: TEAL,
  });
  page.drawText("Book a free pickup today", {
    x: MARGIN + 16,
    y: y - 22,
    size: 13,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText(
    "Call +91 99906 49990 or visit bharatlaundary.com — no minimum order, pay after delivery.",
    { x: MARGIN + 16, y: y - 40, size: 9.5, font: regular, color: rgb(0.9, 0.98, 1) }
  );

  const bytes = await doc.save();
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Bharat Laundary - Price List.pdf"`,
    },
  });
}
