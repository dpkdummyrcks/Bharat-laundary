import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getOrder } from "@/lib/data";
import { buildTags } from "@/lib/tags";
import { tagTimestamp } from "@/lib/format";

export const dynamic = "force-dynamic";

// 4" x 6" label, portrait — proportions match the Odoo "Laundry Tags" report.
const PAGE_W = 288;
const PAGE_H = 432;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const order = await getOrder(Number(id));
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const tags = buildTags(order.items);
  const stamp = tagTimestamp(order.createdAt);

  const doc = await PDFDocument.create();
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const regular = await doc.embedFont(StandardFonts.Helvetica);

  const centered = (
    page: ReturnType<typeof doc.addPage>,
    text: string,
    y: number,
    size: number,
    font = bold,
    color = rgb(0, 0, 0)
  ) => {
    const width = font.widthOfTextAtSize(text, size);
    page.drawText(text, { x: (PAGE_W - width) / 2, y, size, font, color });
  };

  for (const tag of tags) {
    const page = doc.addPage([PAGE_W, PAGE_H]);

    centered(page, stamp, 390, 13);
    centered(page, "BHARAT LAUNDARY", 362, 14);
    centered(page, order.orderNumber, 310, 42);
    centered(page, order.customer.name, 268, 18);

    // Grey pill behind the service code
    const codeSize = 44;
    const codeWidth = bold.widthOfTextAtSize(tag.serviceCode, codeSize);
    const pillW = Math.max(codeWidth + 60, 180);
    page.drawRectangle({
      x: (PAGE_W - pillW) / 2,
      y: 196,
      width: pillW,
      height: 58,
      color: rgb(0.95, 0.95, 0.95),
    });
    centered(page, tag.serviceCode, 210, codeSize);

    centered(page, tag.serviceName, 168, 20);
    centered(page, `${tag.index} / ${tag.total} / ${tag.total}`, 118, 26);
    centered(page, "bharatlaundary.com", 84, 10, regular, rgb(0.45, 0.45, 0.45));
  }

  const bytes = await doc.save();
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="Laundry Tags - ${order.orderNumber}.pdf"`,
    },
  });
}
