import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MANUFACTURING_STAGES } from "@/lib/site-config";
import { SectionHeader } from "@/components/SectionHeader";
import { FadeInSection } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Manufacturing Process — Raw Materials to Export Dispatch",
  description:
    "Overview of AP Plastic Industries' footwear component manufacturing workflow: raw materials, design and mould development, production, quality inspection, packaging, and dispatch.",
};

export default function ManufacturingPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-surface-border bg-surface-subtle py-16 sm:py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Manufacturing"
            title="Controlled Production Workflow for Footwear Branding Components"
            description="Each stage below can be updated with verified facility photography, equipment notes, and inspection documentation as AP Plastic Industries publishes them."
          />
          <p className="mt-4 inline-block rounded-sm border border-steel-200 bg-steel-50 px-3 py-1.5 text-xs text-steel-800">
            Note: Placeholder fields mark areas intended for verified company-specific
            process details. No unsupported facility or certification claims are shown.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page space-y-16">
          {MANUFACTURING_STAGES.map((stage, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <FadeInSection key={stage.id}>
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-surface-border bg-surface-subtle">
                      <Image
                        src={stage.image}
                        alt={stage.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="font-display text-sm font-bold tracking-[0.16em] text-steel-600">
                      STAGE {stage.number}
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal-950">
                      {stage.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-charcoal-600">
                      {stage.description}
                    </p>
                    <p className="mt-5 rounded-sm border border-dashed border-surface-border bg-surface-subtle px-4 py-3 text-xs text-charcoal-600">
                      {stage.placeholderNote}
                    </p>
                  </div>
                </div>
              </FadeInSection>
            );
          })}
        </div>
      </section>

      <section className="border-t border-surface-border bg-surface-subtle py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal-950">
              Planning a Bulk Component Order?
            </h2>
            <p className="mt-1.5 text-sm text-charcoal-600">
              Send your specifications for sample development and quotation timelines.
            </p>
          </div>
          <Link href="/request-quote" className="btn-primary shrink-0">
            Request a Quote
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
