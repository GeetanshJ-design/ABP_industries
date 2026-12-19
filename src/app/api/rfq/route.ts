import path from "path";
import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_REFERENCE_EXTENSIONS,
  ALLOWED_REFERENCE_FILE_TYPES,
  MAX_REFERENCE_FILE_BYTES,
  rfqSubmissionSchema,
} from "@/lib/validation";
import {
  createRfqSubmission,
  listRfqSubmissions,
  saveLocalUpload,
  updateRfqStatus,
} from "@/lib/data-store";
import { generateReferenceId, sanitizeFilename } from "@/lib/utils";
import { isSupabaseAdminConfigured, isSupabaseConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getAdminSession } from "@/lib/auth";
import { z } from "zod";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    let selectedProducts: string[] = [];
    const rawProducts = formData.get("selectedProducts");
    if (typeof rawProducts === "string") {
      try {
        const decoded = JSON.parse(rawProducts);
        if (Array.isArray(decoded)) {
          selectedProducts = decoded.map(String);
        }
      } catch {
        selectedProducts = rawProducts ? [rawProducts] : [];
      }
    }

    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      companyName: String(formData.get("companyName") ?? ""),
      businessEmail: String(formData.get("businessEmail") ?? ""),
      country: String(formData.get("country") ?? ""),
      whatsappNumber: String(formData.get("whatsappNumber") ?? ""),
      selectedProducts,
      requiredQuantity: String(formData.get("requiredQuantity") ?? ""),
      dimensions: String(formData.get("dimensions") ?? ""),
      material: String(formData.get("material") ?? ""),
      currencyPreference: String(formData.get("currencyPreference") ?? "USD"),
      customizationRequirements: String(
        formData.get("customizationRequirements") ?? ""
      ),
    };

    const parsed = rfqSubmissionSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        { error: "Please check the highlighted RFQ fields.", fieldErrors },
        { status: 400 }
      );
    }

    let referenceFileName: string | null = null;
    let referenceFilePath: string | null = null;
    let referenceFileMime: string | null = null;

    const maybeFile = formData.get("referenceFile");
    if (maybeFile && maybeFile instanceof File && maybeFile.size > 0) {
      const ext = path.extname(maybeFile.name).toLowerCase();
      if (!ALLOWED_REFERENCE_EXTENSIONS.includes(ext)) {
        return NextResponse.json(
          {
            error: "Unsupported file format.",
            fieldErrors: {
              referenceFile:
                "Please upload PNG, JPG, WEBP, PDF, SVG, AI, or EPS files.",
            },
          },
          { status: 400 }
        );
      }

      if (
        maybeFile.type &&
        !ALLOWED_REFERENCE_FILE_TYPES.includes(maybeFile.type) &&
        ext !== ".ai" &&
        ext !== ".eps"
      ) {
        return NextResponse.json(
          {
            error: "Invalid file MIME type.",
            fieldErrors: {
              referenceFile: "The uploaded file type is not permitted.",
            },
          },
          { status: 400 }
        );
      }

      if (maybeFile.size > MAX_REFERENCE_FILE_BYTES) {
        return NextResponse.json(
          {
            error: "File exceeds maximum allowed size (10 MB).",
            fieldErrors: {
              referenceFile: "Maximum upload size is 10 MB.",
            },
          },
          { status: 400 }
        );
      }

      const safeName = `${Date.now()}-${sanitizeFilename(maybeFile.name)}`;
      const buffer = Buffer.from(await maybeFile.arrayBuffer());
      referenceFileName = maybeFile.name;
      referenceFileMime = maybeFile.type || "application/octet-stream";

      if (isSupabaseConfigured() && isSupabaseAdminConfigured()) {
        const supabase = createSupabaseAdminClient();
        if (supabase) {
          const storagePath = `rfq/${safeName}`;
          const { error: uploadError } = await supabase.storage
            .from("rfq-references")
            .upload(storagePath, buffer, {
              contentType: referenceFileMime,
              upsert: false,
            });
          if (uploadError) {
            console.error("Supabase RFQ upload error:", uploadError.message);
            return NextResponse.json(
              { error: "Failed to upload reference design file." },
              { status: 500 }
            );
          }
          referenceFilePath = storagePath;
        }
      } else {
        referenceFilePath = await saveLocalUpload("rfq-references", safeName, buffer);
      }
    }

    const referenceId = generateReferenceId("RFQ");
    const saved = await createRfqSubmission({
      ...parsed.data,
      referenceId,
      referenceFileName,
      referenceFilePath,
      referenceFileMime,
    });

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        referenceId: saved.referenceId,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/rfq error:", err);
    return NextResponse.json(
      { error: "Failed to submit quotation request." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rfqs = await listRfqSubmissions();
  return NextResponse.json({ rfqs });
}

const rfqPatchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "sampling", "quoted", "closed"]),
});

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const parsed = rfqPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid RFQ status." }, { status: 400 });
    }
    const ok = await updateRfqStatus(parsed.data.id, parsed.data.status);
    if (!ok) {
      return NextResponse.json({ error: "RFQ not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("PATCH /api/rfq error:", err);
    return NextResponse.json({ error: "Failed to update RFQ." }, { status: 500 });
  }
}
