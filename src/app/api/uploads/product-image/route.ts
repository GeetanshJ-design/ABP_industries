import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  ALLOWED_PRODUCT_IMAGE_TYPES,
  MAX_PRODUCT_IMAGE_BYTES,
} from "@/lib/validation";
import { sanitizeFilename } from "@/lib/utils";
import { isSupabaseAdminConfigured, isSupabaseConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { saveLocalUpload } from "@/lib/data-store";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    if (!ALLOWED_PRODUCT_IMAGE_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Only PNG, JPG, and WEBP product images are allowed." },
        { status: 400 }
      );
    }

    if (file.size > MAX_PRODUCT_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds 5 MB limit." },
        { status: 400 }
      );
    }

    const safeName = `${Date.now()}-${sanitizeFilename(file.name)}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
      const supabase = createSupabaseAdminClient();
      if (supabase) {
        const storagePath = `products/${safeName}`;
        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(storagePath, buffer, {
            contentType: file.type,
            upsert: false,
          });
        if (uploadError) {
          return NextResponse.json(
            { error: uploadError.message },
            { status: 500 }
          );
        }
        const { data } = supabase.storage
          .from("product-images")
          .getPublicUrl(storagePath);
        return NextResponse.json({ url: data.publicUrl }, { status: 201 });
      }
    }

    const url = await saveLocalUpload("product-images", safeName, buffer);
    return NextResponse.json({ url }, { status: 201 });
  } catch (err) {
    console.error("POST /api/uploads/product-image error:", err);
    return NextResponse.json(
      { error: "Failed to upload product image." },
      { status: 500 }
    );
  }
}
