import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, FileDown, Shield } from "lucide-react";
import { AbpLogo } from "./AbpLogo";
import { CompanySettings } from "@/lib/types";
import { PRODUCT_CATEGORIES } from "@/lib/site-config";
import { buildMailtoUrl, buildWhatsappUrl } from "@/lib/env";
import { buildTelUrl, splitPhoneNumbers } from "@/lib/utils";

export function Footer({ settings }: { settings: CompanySettings }) {
  const mailtoUrl = buildMailtoUrl(
    settings.businessEmail,
    "AP Plastic Industries Footwear Branding Enquiry"
  );
  const whatsappUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    "Hello AP Plastic Industries, I would like to enquire about silicone and rubber footwear branding components."
  );
  const phoneNumbers = splitPhoneNumbers(settings.phoneNumber);

  return (
    <footer className="border-t border-charcoal-800 bg-charcoal-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <AbpLogo variant="light" showSubtitle />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              India-based manufacturer supplying customized silicone shoe logos,
              rubber shoe stickers, 3D labels, and moulded branding components for
              international footwear manufacturers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/api/catalogue"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download Catalogue (PDF)
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-sm border border-white/10 px-3 py-2 text-xs text-white/60 transition-colors hover:border-white/30 hover:text-white"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/customization" className="transition-colors hover:text-white">
                  Customization
                </Link>
              </li>
              <li>
                <Link href="/manufacturing" className="transition-colors hover:text-white">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/request-quote" className="transition-colors hover:text-white">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products?category=${category.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
              International Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-steel-200" />
                {mailtoUrl ? (
                  <a href={mailtoUrl} className="hover:text-white">
                    {settings.businessEmail}
                  </a>
                ) : (
                  <span className="break-words text-white/60">
                    {settings.businessEmail}
                  </span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-steel-200" />
                <div className="flex flex-col gap-1">
                  {phoneNumbers.map((num) => {
                    const telUrl = buildTelUrl(num);
                    return telUrl ? (
                      <a key={num} href={telUrl} className="hover:text-white">
                        {num}
                      </a>
                    ) : (
                      <span key={num} className="text-white/60">
                        {num}
                      </span>
                    );
                  })}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-steel-200" />
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {settings.whatsappNumber}
                  </a>
                ) : (
                  <span className="text-white/60">{settings.whatsappNumber}</span>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-steel-200" />
                <span className="text-white/60">{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.brandName} ({settings.country}). All
            rights reserved.
          </p>
          <p>
            English (Global) · Editable company details can be updated in{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-white/75">
              src/lib/site-config.ts
            </code>{" "}
            or Admin Settings.
          </p>
        </div>
      </div>
    </footer>
  );
}
