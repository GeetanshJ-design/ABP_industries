import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getCompanySettings, listProducts } from "@/lib/data-store";
import { PRODUCT_CATEGORIES } from "@/lib/site-config";

export async function GET() {
  try {
    const [settings, products] = await Promise.all([
      getCompanySettings(),
      listProducts(),
    ]);

    const pdfDoc = await PDFDocument.create();
    const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const charcoal = rgb(0.08, 0.1, 0.13);
    const steel = rgb(0.12, 0.31, 0.47);
    const muted = rgb(0.35, 0.4, 0.47);
    const lightBg = rgb(0.95, 0.96, 0.97);
    const white = rgb(1, 1, 1);

    // Cover Page
    const cover = pdfDoc.addPage([595.28, 841.89]); // A4
    cover.drawRectangle({ x: 0, y: 0, width: 595.28, height: 841.89, color: charcoal });
    cover.drawRectangle({ x: 48, y: 690, width: 64, height: 6, color: steel });

    cover.drawText("AP PLASTIC INDUSTRIES", {
      x: 48,
      y: 715,
      size: 28,
      font: fontBold,
      color: white,
    });
    cover.drawText("FOOTWEAR BRANDING COMPONENTS", {
      x: 48,
      y: 660,
      size: 11,
      font: fontBold,
      color: rgb(0.77, 0.84, 0.91),
    });

    cover.drawText("Product Catalogue", {
      x: 48,
      y: 520,
      size: 38,
      font: fontBold,
      color: white,
    });
    cover.drawText("Silicone & Rubber Logos, Stickers, Labels & Custom Moulded", {
      x: 48,
      y: 482,
      size: 13,
      font: fontRegular,
      color: rgb(0.82, 0.85, 0.89),
    });
    cover.drawText("Branding Solutions for the Global Footwear Industry", {
      x: 48,
      y: 462,
      size: 13,
      font: fontRegular,
      color: rgb(0.82, 0.85, 0.89),
    });

    cover.drawLine({
      start: { x: 48, y: 170 },
      end: { x: 547, y: 170 },
      thickness: 0.75,
      color: rgb(0.28, 0.33, 0.4),
    });
    cover.drawText(`Origin: ${settings.country}`, {
      x: 48,
      y: 140,
      size: 10,
      font: fontBold,
      color: white,
    });
    cover.drawText(`Email: ${settings.businessEmail}`, {
      x: 48,
      y: 120,
      size: 9.5,
      font: fontRegular,
      color: rgb(0.75, 0.78, 0.82),
    });
    cover.drawText(`WhatsApp: ${settings.whatsappNumber}`, {
      x: 48,
      y: 102,
      size: 9.5,
      font: fontRegular,
      color: rgb(0.75, 0.78, 0.82),
    });
    cover.drawText(`Phone: ${settings.phoneNumber}`, {
      x: 48,
      y: 66,
      size: 9.5,
      font: fontRegular,
      color: rgb(0.75, 0.78, 0.82),
    });
    cover.drawText(`Address: ${settings.address}`, {
      x: 48,
      y: 84,
      size: 9.5,
      font: fontRegular,
      color: rgb(0.75, 0.78, 0.82),
    });

    // Catalogue Pages
    let page = pdfDoc.addPage([595.28, 841.89]);
    let y = 780;

    const drawPageHeader = () => {
      page.drawText("AP PLASTIC INDUSTRIES  |  PRODUCT CATALOGUE", {
        x: 48,
        y: 805,
        size: 9,
        font: fontBold,
        color: steel,
      });
      page.drawLine({
        start: { x: 48, y: 796 },
        end: { x: 547, y: 796 },
        thickness: 0.5,
        color: rgb(0.84, 0.86, 0.89),
      });
    };

    drawPageHeader();
    page.drawText("Core Product Categories", {
      x: 48,
      y: 760,
      size: 20,
      font: fontBold,
      color: charcoal,
    });
    y = 730;

    for (const product of products) {
      if (y < 140) {
        page = pdfDoc.addPage([595.28, 841.89]);
        drawPageHeader();
        y = 765;
      }

      const categoryName =
        PRODUCT_CATEGORIES.find((c) => c.slug === product.category)?.name ||
        product.category;

      page.drawRectangle({
        x: 48,
        y: y - 92,
        width: 499,
        height: 98,
        color: lightBg,
        borderColor: rgb(0.86, 0.88, 0.9),
        borderWidth: 0.6,
      });

      page.drawText(categoryName.toUpperCase(), {
        x: 62,
        y: y - 14,
        size: 7.5,
        font: fontBold,
        color: steel,
      });
      page.drawText(product.name, {
        x: 62,
        y: y - 32,
        size: 13,
        font: fontBold,
        color: charcoal,
      });

      const desc =
        product.shortDescription.length > 96
          ? `${product.shortDescription.slice(0, 93)}...`
          : product.shortDescription;
      page.drawText(desc, {
        x: 62,
        y: y - 50,
        size: 9,
        font: fontRegular,
        color: muted,
      });

      page.drawText(`Material: ${product.material}`, {
        x: 62,
        y: y - 68,
        size: 8.5,
        font: fontBold,
        color: charcoal,
      });
      page.drawText(
        `Customization: ${product.customizationOptions.slice(0, 3).join(" | ")}`,
        {
          x: 62,
          y: y - 82,
          size: 8,
          font: fontRegular,
          color: muted,
        }
      );

      y -= 114;
    }

    const pdfBytes = await pdfDoc.save();

    return new NextResponse(new Uint8Array(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="AP-Plastic-Industries-Catalogue.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("GET /api/catalogue error:", err);
    return NextResponse.json(
      { error: "Unable to generate PDF catalogue." },
      { status: 500 }
    );
  }
}
