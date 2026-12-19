import { NextRequest, NextResponse } from "next/server";
import { getCompanySettings, saveCompanySettings } from "@/lib/data-store";
import { getAdminSession } from "@/lib/auth";
import { companySettingsSchema } from "@/lib/validation";

export async function GET() {
  const settings = await getCompanySettings();
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = companySettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid settings payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await saveCompanySettings(parsed.data);
    return NextResponse.json({ settings: updated });
  } catch (err) {
    console.error("PUT /api/settings error:", err);
    return NextResponse.json(
      { error: "Failed to update company settings." },
      { status: 500 }
    );
  }
}
