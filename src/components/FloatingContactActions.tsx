"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MessageCircle, FileText } from "lucide-react";
import { buildMailtoUrl, buildWhatsappUrl } from "@/lib/env";

export function FloatingContactActions({
  whatsappNumber,
  businessEmail,
}: {
  whatsappNumber: string;
  businessEmail: string;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const whatsappUrl = buildWhatsappUrl(
    whatsappNumber,
    "Hello AP Plastic Industries, I would like to request information about custom silicone/rubber footwear logos."
  );
  const mailtoUrl = buildMailtoUrl(
    businessEmail,
    "B2B Footwear Branding Enquiry — AP Plastic Industries"
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-surface-border bg-white/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-3 divide-x divide-surface-border">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-charcoal-800 hover:bg-surface-subtle"
          >
            <MessageCircle className="h-4 w-4 text-steel-600" />
            WhatsApp
          </a>
        ) : (
          <Link
            href="/contact"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-charcoal-800 hover:bg-surface-subtle"
          >
            <MessageCircle className="h-4 w-4 text-steel-600" />
            WhatsApp
          </Link>
        )}

        {mailtoUrl ? (
          <a
            href={mailtoUrl}
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-charcoal-800 hover:bg-surface-subtle"
          >
            <Mail className="h-4 w-4 text-steel-600" />
            Email
          </a>
        ) : (
          <Link
            href="/contact"
            className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium text-charcoal-800 hover:bg-surface-subtle"
          >
            <Mail className="h-4 w-4 text-steel-600" />
            Email
          </Link>
        )}

        <Link
          href="/request-quote"
          className="flex flex-col items-center justify-center gap-1 bg-charcoal-950 py-2.5 text-[11px] font-medium text-white"
        >
          <FileText className="h-4 w-4" />
          RFQ
        </Link>
      </div>
    </div>
  );
}
