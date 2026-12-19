import { NextRequest, NextResponse } from "next/server";
import { createProduct, listProducts } from "@/lib/data-store";
import { getAdminSession } from "@/lib/auth";
import { productInputSchema } from "@/lib/validation";
import { slugify } from "@/lib/utils";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") ?? undefined;
  const query = searchParams.get("q") ?? undefined;
  const featuredOnly = searchParams.get("featured") === "true";

  const products = await listProducts({ category, query, featuredOnly });
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = productInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid product data.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const product = await createProduct({
      ...parsed.data,
      slug: parsed.data.slug
        ? slugify(parsed.data.slug)
        : slugify(parsed.data.name),
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (err) {
    console.error("POST /api/products error:", err);
    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 }
    );
  }
}
