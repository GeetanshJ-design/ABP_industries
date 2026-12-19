import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { getCompanySettings, listProducts } from "@/lib/data-store";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { buildMailtoUrl, buildWhatsappUrl, isPlaceholderValue } from "@/lib/env";
import { buildTelUrl, splitPhoneNumbers } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us — International B2B Enquiry Form",
  description:
    "Contact AP Plastic Industries in India for bulk silicone shoe logos, rubber shoe stickers, and custom footwear branding components. International B2B enquiry form.",
};

export const revalidate = 60;

export default async function ContactPage() {
  const [settings, products] = await Promise.all([
    getCompanySettings(),
    listProducts(),
  ]);

  const mailtoUrl = buildMailtoUrl(
    settings.businessEmail,
    "AP Plastic Industries Footwear Branding Enquiry"
  );
  const whatsappUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    "Hello AP Plastic Industries, I would like to discuss a B2B order for silicone/rubber footwear logos."
  );
  const phoneNumbers = splitPhoneNumbers(settings.phoneNumber);
  const mapsEmbedReady =
    !isPlaceholderValue(settings.googleMapsUrl) &&
    settings.googleMapsUrl.startsWith("https://");

  return (
    <div className="bg-surface-subtle pb-24 pt-12 sm:pt-16">
      <div className="container-page">
        <SectionHeader
          eyebrow="Contact AP Plastic Industries"
          title="International B2B Enquiry Desk"
          description="Send us your product interest, estimated order quantity, and destination country. For artwork uploads and detailed dimensions, you can also use our dedicated RFQ form."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="rounded-sm border border-surface-border bg-white p-6 shadow-card sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-charcoal-950">
                    Send an Enquiry
                  </h2>
                  <p className="mt-0.5 text-xs text-charcoal-600">
                    Fields marked with * are required.
                  </p>
                </div>
                <Link
                  href="/request-quote"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-steel-600 hover:text-steel-800"
                >
                  Need to upload a logo? Go to RFQ
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <ContactForm productNames={products.map((p) => p.name)} />
            </div>
          </div>

          {/* Direct Contact Details */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-sm border border-surface-border bg-white p-6 shadow-card">
              <h2 className="font-display text-lg font-semibold text-charcoal-950">
                Company Contact Details
              </h2>
              <p className="mt-1 text-xs text-charcoal-600">
                Editable placeholders — update via Admin Settings or{" "}
                <code className="rounded bg-surface-subtle px-1 py-0.5">
                  src/lib/site-config.ts
                </code>
                .
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-600">
                      Business Email
                    </p>
                    {mailtoUrl ? (
                      <a
                        href={mailtoUrl}
                        className="mt-0.5 block font-medium text-charcoal-950 hover:text-steel-600"
                      >
                        {settings.businessEmail}
                      </a>
                    ) : (
                      <p className="mt-0.5 break-all text-charcoal-700">
                        {settings.businessEmail}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-600">
                      WhatsApp Contact
                    </p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-medium text-charcoal-950 hover:text-steel-600"
                      >
                        {settings.whatsappNumber}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-charcoal-700">
                        {settings.whatsappNumber}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-600">
                      Phone
                    </p>
                    <div className="mt-0.5 flex flex-col gap-1">
                      {phoneNumbers.map((num) => {
                        const telUrl = buildTelUrl(num);
                        return telUrl ? (
                          <a
                            key={num}
                            href={telUrl}
                            className="font-medium text-charcoal-950 hover:text-steel-600"
                          >
                            {num}
                          </a>
                        ) : (
                          <p key={num} className="text-charcoal-700">
                            {num}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-600">
                      Company Address
                    </p>
                    <p className="mt-0.5 text-charcoal-700">{settings.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-steel-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-600">
                      Working Hours
                    </p>
                    <p className="mt-0.5 text-charcoal-700">
                      {settings.workingHours}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Maps Location Placeholder */}
            <div className="overflow-hidden rounded-sm border border-surface-border bg-white shadow-card">
              <div className="border-b border-surface-border px-5 py-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-900">
                  Location Map
                </h3>
              </div>
              {mapsEmbedReady ? (
                <iframe
                  title="AP Plastic Industries Company Location Map"
                  src={settings.googleMapsUrl}
                  className="h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-48 flex-col items-center justify-center bg-surface-subtle px-5 text-center">
                  <MapPin className="h-6 w-6 text-steel-600/70" />
                  <p className="mt-2 text-xs font-medium text-charcoal-800">
                    Google Maps Embed Placeholder
                  </p>
                  <p className="mt-1 text-[11px] text-charcoal-600">
                    {settings.googleMapsUrl}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
