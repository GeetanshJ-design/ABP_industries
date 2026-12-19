import { NextRequest, NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validation";
import {
  createContactEnquiry,
  listContactEnquiries,
  updateEnquiryStatus,
} from "@/lib/data-store";
import { generateReferenceId } from "@/lib/utils";
import { getAdminSession } from "@/lib/auth";
import { z } from "zod";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        { error: "Please check the highlighted form fields.", fieldErrors },
        { status: 400 }
      );
    }

    const referenceId = generateReferenceId("ENQ");
    const saved = await createContactEnquiry({
      ...parsed.data,
      referenceId,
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
    console.error("POST /api/enquiries error:", err);
    return NextResponse.json(
      { error: "Failed to save enquiry. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await listContactEnquiries();
  return NextResponse.json({ enquiries });
}

const statusPatchSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "reviewed", "quoted", "closed"]),
});

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const parsed = statusPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid status payload." }, { status: 400 });
    }
    const ok = await updateEnquiryStatus(parsed.data.id, parsed.data.status);
    if (!ok) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("PATCH /api/enquiries error:", err);
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}
