import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe2, Layers, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { getCompanySettings } from "@/lib/data-store";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About AP Plastic Industries — Footwear Branding Component Manufacturer India",
  description:
    "Learn about AP Plastic Industries, an India-based manufacturer specializing in customized silicone and rubber logos, labels, and branding components for the global footwear industry.",
};

export const revalidate = 60;

export default async function AboutPage() {
  const settings = await getCompanySettings();

  return (
    <div className="bg-white">
      {/* Intro */}
      <section className="border-b border-surface-border bg-surface-subtle py-16 sm:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About AP Plastic Industries"
              title="Focused on Precision Silicone & Rubber Footwear Branding"
              description="AP Plastic Industries is an India-based manufacturing partner dedicated to silicone and rubber stickers, logos, labels, and branding components tailored for global footwear manufacturers, exporters, and private-label brands."
            />
            <div className="mt-6 rounded-sm border border-dashed border-charcoal-950/20 bg-white p-4 text-xs leading-relaxed text-charcoal-600">
              <strong className="text-charcoal-900">Editable Company Profile:</strong>{" "}
              {settings.legalName} · Founded:{" "}
              <span>[EDITABLE: Year Established]</span> · Production Capacity:{" "}
              <span>[EDITABLE: Insert verified monthly output]</span> · Certifications:{" "}
              <span>[EDITABLE: Add verified certifications only]</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col items-center justify-center rounded-sm border border-surface-border bg-white p-10 shadow-card">
              <Image
                src="/images/ap-logo.jpg"
                alt="AP Plastic Industries Brand Identity Logo"
                width={320}
                height={240}
                className="h-auto w-56 object-contain"
              />
              <p className="mt-4 text-center text-xs font-medium uppercase tracking-[0.16em] text-charcoal-600">
                AP Plastic Industries · Brand Identity Mark
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Sections */}
      <section className="py-20">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div className="rounded-sm border border-surface-border p-8">
            <Layers className="h-5 w-5 text-steel-600" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-950">
              Manufacturing Expertise
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              We specialize in silicone and rubber branding components engineered
              for shoes, sandals, slippers, and athletic footwear. Focusing deeply
              on this product category allows tighter attention to detail across
              relief definition, edge cleanliness, and colour separation.
            </p>
            <p className="mt-4 text-xs text-charcoal-600">
              [EDITABLE: Insert verified team experience and workshop background.]
            </p>
          </div>

          <div className="rounded-sm border border-surface-border p-8">
            <SlidersHorizontal className="h-5 w-5 text-steel-600" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-950">
              Product Development &amp; Customization
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              From initial buyer vector files to dedicated mould layouts and
              physical sample approval, AP Plastic Industries structures every project to match
              exact size, thickness, multi-colour, and texture specifications
              before scaling to bulk runs.
            </p>
            <p className="mt-4 text-xs text-charcoal-600">
              [EDITABLE: Insert typical sample turnaround window once confirmed.]
            </p>
          </div>

          <div className="rounded-sm border border-surface-border p-8">
            <ShieldCheck className="h-5 w-5 text-steel-600" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-950">
              Quality-Focused Production
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              Consistent branding components protect the finish of every pair on
              a factory line. Our workflow centers on visual, dimensional, and
              colour-consistency checks prior to protective export packing.
            </p>
            <p className="mt-4 text-xs text-charcoal-600">
              [EDITABLE: Insert verified QC checklists or third-party lab details.]
            </p>
          </div>

          <div className="rounded-sm border border-surface-border p-8">
            <Globe2 className="h-5 w-5 text-steel-600" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal-950">
              Commitment to International Customers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              AP Plastic Industries is positioned to collaborate with global B2B buyers across{" "}
              {settings.exportMarkets.join(", ")} — providing clear English
              communication, structured RFQ handling, currency-flexible quotations
              (USD, EUR, INR), and organized export packing.
            </p>
          </div>
        </div>

        <div className="container-page mt-14 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-surface-border bg-surface-subtle p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal-950">
              Ready to Connect With AP Plastic Industries?
            </h2>
            <p className="mt-1 text-sm text-charcoal-600">
              Reach out via our international contact form or dedicated RFQ page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-secondary">
              Contact Form
            </Link>
            <Link href="/request-quote" className="btn-primary">
              Request a Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
