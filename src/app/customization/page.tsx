import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Layers, Palette, Ruler, Shapes, Sparkles, Wrench, BadgeCheck } from "lucide-react";
import {
  CUSTOMIZATION_CAPABILITIES,
  CUSTOMIZATION_STEPS,
  STICKER_SHOWCASE_ITEMS,
} from "@/lib/site-config";
import { SectionHeader } from "@/components/SectionHeader";
import { FadeInSection } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Customization Capabilities — Custom Silicone & Rubber Logos",
  description:
    "Explore AP Plastic Industries' custom footwear branding capabilities including custom shapes, sizes, colours, 3D relief designs, textures, and mould development.",
};

const CAPABILITY_ICONS = [Shapes, Ruler, Palette, Layers, Sparkles, BadgeCheck, Wrench];

export default function CustomizationPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-surface-border bg-surface-subtle py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Custom Manufacturing"
              title="Every Branding Component Built to Your Specification"
              description="Share your artwork, target footwear substrate, and finish preferences. AP Plastic Industries manages tooling, sampling, and bulk manufacturing around your brand requirements."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-quote" className="btn-primary">
                Upload Design &amp; Request Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/products" className="btn-secondary">
                Browse Categories
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-surface-border bg-white">
              <Image
                src="/images/silicone-shoe-logo.jpg"
                alt="Custom moulded 3D silicone logo patches in multiple neutral and steel-blue finishes"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-b border-surface-border py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Capabilities"
            title="Seven Dimensions of Customization"
            description="Adaptable parameters designed to match athletic shoes, casual uppers, sandals, slippers, and private-label export lines."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMIZATION_CAPABILITIES.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
              return (
                <FadeInSection key={cap.title} delay={idx * 0.04}>
                  <div className="h-full rounded-sm border border-surface-border bg-white p-6 transition-colors hover:border-charcoal-950/20 hover:shadow-card">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-steel-50 text-steel-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-charcoal-950">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                      {cap.description}
                    </p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Sticker Style Gallery */}
      <section className="border-b border-surface-border bg-surface-subtle py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Sticker Showcase"
            title="Custom Silicone & Rubber Sticker Samples"
            description="Representative footwear sticker and emblem styles across athletic shoes, sports runners, casual sneakers, sandals, and slippers. We develop custom moulds strictly from buyer-owned or officially authorized brand artwork."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STICKER_SHOWCASE_ITEMS.map((item, idx) => (
              <FadeInSection key={item.id} delay={idx * 0.04}>
                <div className="group flex h-full flex-col overflow-hidden rounded-sm border border-surface-border bg-white transition-all hover:border-charcoal-950/20 hover:shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-subtle">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-steel-600">
                        {item.category}
                      </span>
                      <span className="rounded-sm bg-surface-subtle px-2 py-0.5 text-[10px] font-medium text-charcoal-700">
                        {item.finish}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-charcoal-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          <p className="mt-8 rounded-sm border border-steel-200 bg-white px-5 py-3.5 text-xs leading-relaxed text-charcoal-600">
            <strong className="text-charcoal-900">OEM &amp; Brand Artwork Policy:</strong>{" "}
            Images above illustrate unbranded manufacturing capabilities. Custom brand
            stickers and logos are manufactured exclusively against customer-supplied,
            authorized artwork submitted via our RFQ form.
          </p>
        </div>
      </section>

      {/* 6-Step Process */}
      <section className="bg-charcoal-950 py-20 text-white">
        <div className="container-page">
          <SectionHeader
            eyebrow="Step-by-Step Workflow"
            title="How Custom Orders Move From Brief to Dispatch"
            description="Clear sign-off milestones reduce guesswork for international footwear sourcing teams."
            inverted
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMIZATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-sm border border-white/12 bg-white/[0.04] p-6"
              >
                <span className="font-display text-2xl font-bold text-steel-200">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-sm border border-white/15 bg-white/[0.03] p-6 text-sm text-white/75 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <p>
              Accepted reference file formats in our RFQ form: PNG, JPG, WEBP,
              PDF, SVG, AI, and EPS (up to 10 MB).
            </p>
            <Link
              href="/request-quote"
              className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-semibold text-charcoal-950 hover:bg-steel-100 sm:mt-0"
            >
              Start Your RFQ
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
