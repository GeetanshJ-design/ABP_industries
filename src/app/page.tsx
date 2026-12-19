import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Layers,
  MessageCircle,
  PackageCheck,
  Phone,
  Ruler,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { listProducts, getCompanySettings } from "@/lib/data-store";
import {
  CUSTOMIZATION_STEPS,
  INDUSTRIES_SERVED,
  PRODUCT_CATEGORIES,
  SITE_URL,
  STICKER_SHOWCASE_ITEMS,
} from "@/lib/site-config";
import { SectionHeader } from "@/components/SectionHeader";
import { ProductCard } from "@/components/ProductCard";
import { Sticker3DCard } from "@/components/Sticker3DCard";
import { FadeInSection, HeroEntrance } from "@/components/MotionPrimitives";
import { buildWhatsappUrl } from "@/lib/env";
import { buildTelUrl, splitPhoneNumbers } from "@/lib/utils";

const WHY_CHOOSE_US = [
  {
    icon: SlidersHorizontal,
    title: "Built Around Buyer Specifications",
    description:
      "Every logo, label, and sticker is developed from your artwork, dimensions, substrate requirements, and colour swatches.",
  },
  {
    icon: Layers,
    title: "Dimensional Mould Precision",
    description:
      "Clean edge definition, multi-layer 3D relief, and controlled matte or dual-tone textures engineered for modern footwear uppers.",
  },
  {
    icon: Ruler,
    title: "Structured Sampling Workflow",
    description:
      "Physical pre-production samples are reviewed and approved before bulk manufacturing begins, reducing costly surprises.",
  },
  {
    icon: PackageCheck,
    title: "Export-Ready Bulk Supply",
    description:
      "Batch-sorted inspection and clearly labelled outer cartons tailored for international footwear factories and wholesalers.",
  },
];

const QUALITY_CHECKPOINTS = [
  {
    title: "Visual & Edge Inspection",
    description: "Reviewing clean contours, crisp typography, and flash-free perimeters across batches.",
  },
  {
    title: "Colour & Finish Review",
    description: "Checking colour consistency, matte/gloss separation, and texture uniformity against approved samples.",
  },
  {
    title: "Dimensional Consistency",
    description: "Verifying length, width, and relief thickness tolerances suited for assembly-line application.",
  },
  {
    title: "Protective Export Packing",
    description: "Organizing finished components by design reference and colourway prior to dispatch.",
  },
];

export const revalidate = 60;

export default async function HomePage() {
  const [products, settings] = await Promise.all([
    listProducts(),
    getCompanySettings(),
  ]);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const phoneNumbers = splitPhoneNumbers(settings.phoneNumber);
  const whatsappUrl = buildWhatsappUrl(
    settings.whatsappNumber,
    "Hello AP Plastic Industries, I would like to enquire about 3D silicone & rubber footwear stickers."
  );

  // Automatically display user-supplied Shree Balaji photo if placed in public/images/
  const balajiPhotoCandidates = [
    "shree-balaji.jpg",
    "shree-balaji.jpeg",
    "shree-balaji.png",
    "shree-balaji.webp",
  ];
  const foundBalajiFile = balajiPhotoCandidates.find((file) =>
    fs.existsSync(path.join(process.cwd(), "public", "images", file))
  );
  const balajiBgSrc = foundBalajiFile ? `/images/${foundBalajiFile}` : null;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.brandName,
    url: SITE_URL,
    logo: `${SITE_URL}/images/ap-logo.jpg`,
    telephone: settings.phoneNumber,
    description:
      "India-based B2B manufacturer of customized silicone and rubber logos, labels, and branding components for the global footwear industry.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* 1. HERO SECTION (with Shree Balaji devotional aura + 3D sticker showcase) */}
      <section className="relative overflow-hidden bg-[#121010] text-white">
        {/* Devotional background layer (photo if supplied, plus serene golden temple mandala aura) */}
        <div className="absolute inset-0">
          {balajiBgSrc ? (
            <Image
              src={balajiBgSrc}
              alt="Shree Balaji Maharaj"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-30"
            />
          ) : (
            <Image
              src="/images/hero-footwear.jpg"
              alt="Precision-moulded 3D silicone branding logo mounted on a modern sneaker upper"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right opacity-25"
            />
          )}
          <div className="pointer-events-none absolute -top-24 left-1/2 h-[640px] w-[640px] -translate-x-1/2 opacity-80 sm:left-[38%] sm:h-[760px] sm:w-[760px]">
            <Image
              src="/images/balaji-mandala.svg"
              alt=""
              fill
              aria-hidden="true"
              className="object-contain"
            />
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(217,119,6,0.22),transparent_48%),radial-gradient(circle_at_85%_60%,rgba(30,78,121,0.24),transparent_52%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F0C0A]/95 via-[#111318]/85 to-[#0E1218]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1218] via-transparent to-[#18110A]/70" />
        </div>

        <div className="container-page relative z-10 py-16 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="lg:col-span-7">
              <HeroEntrance>
                <div className="inline-flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-500/15 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-amber-200 backdrop-blur-sm">
                    <span aria-hidden="true">॥</span>
                    श्री बालाजी महाराज की कृपा से
                    <span aria-hidden="true">॥</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-steel-200 backdrop-blur-sm">
                    <Globe2 className="h-3.5 w-3.5" />
                    AP Plastic Industries · India
                  </span>
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.08}>
                <h1 className="mt-6 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                  Premium{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-steel-200 bg-clip-text text-transparent">
                    3D Silicone &amp; Rubber
                  </span>{" "}
                  Footwear Branding Stickers
                </h1>
              </HeroEntrance>

              <HeroEntrance delay={0.16}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  Custom-moulded raised 3D logos, embossed rubber shoe stickers,
                  sandal &amp; slipper emblems crafted with precision tooling for
                  footwear brands &amp; factories.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/customization"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-amber-400 to-amber-300 px-6 py-3.5 text-sm font-semibold text-charcoal-950 shadow-[0_10px_30px_-10px_rgba(251,191,36,0.65)] transition-transform hover:-translate-y-0.5 hover:from-amber-300 hover:to-amber-200"
                  >
                    View 3D Sticker Gallery
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/request-quote" className="btn-outline-light py-3.5">
                    Request a Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-emerald-400/35 bg-emerald-500/15 px-4 py-3.5 text-sm font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  )}
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.32}>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-amber-200/15 pt-6 text-xs">
                  {phoneNumbers.map((num) => {
                    const tel = buildTelUrl(num);
                    return tel ? (
                      <a
                        key={num}
                        href={tel}
                        className="inline-flex items-center gap-2 font-medium text-amber-100/90 transition-colors hover:text-amber-300"
                      >
                        <Phone className="h-3.5 w-3.5 text-amber-300" />
                        {num}
                      </a>
                    ) : null;
                  })}
                  <span className="text-white/60">
                    Custom Tooling · Bulk B2B Supply · Made in India
                  </span>
                </div>
              </HeroEntrance>
            </div>

            {/* Right Dramatic 3D Sticker Preview Card */}
            <HeroEntrance delay={0.2} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-lg bg-gradient-to-tr from-amber-500/30 via-transparent to-steel-500/30 blur-2xl"
                />
                <div className="relative overflow-hidden rounded-md border border-amber-200/30 bg-[#14171D] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/stickers/stickers-3d-floating-hero.jpg"
                      alt="3D floating multi-layered silicone and rubber footwear emblems in gold, obsidian black, white, and steel blue"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 bg-[#101318]/95 px-5 py-3.5">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                        Signature 3D Moulded Series
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        Custom Multi-Layer Silicone &amp; Rubber
                      </p>
                    </div>
                    <span className="rounded-sm border border-amber-300/35 bg-amber-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-amber-200">
                      3D
                    </span>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 1B. INTERACTIVE 3D STICKER SHOWCASE STRIP */}
      <section className="relative overflow-hidden border-b border-amber-200/10 bg-gradient-to-b from-[#0F1218] via-[#12161E] to-[#0E1117] py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px]"
        />
        <div className="container-page relative z-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="3D Sticker Showcase"
              title="Hover to Preview Our 3D Silicone & Rubber Designs"
              description="Sharp bevelled relief, metallic-gold accents, and flexible matte textures tailored for athletic shoes, casual sneakers, sandals, and slippers."
              inverted
            />
            <Link href="/customization" className="btn-outline-light shrink-0">
              Full Sticker Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STICKER_SHOWCASE_ITEMS.map((item, idx) => (
              <FadeInSection key={item.id} delay={idx * 0.05}>
                <Sticker3DCard
                  title={item.title}
                  category={item.category}
                  description={item.description}
                  finish={item.finish}
                  image={item.image}
                  theme="dark"
                />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT MANUFACTURING CAPABILITIES */}
      <section className="border-b border-surface-border bg-white py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <FadeInSection className="lg:col-span-6">
            <SectionHeader
              eyebrow="Manufacturing Capabilities"
              title="Dedicated branding components engineered for footwear production."
              description="Based in India, AP Plastic Industries partners with footwear factories, exporters, and private-label brands seeking dependable silicone and rubber branding components produced to custom specifications."
            />

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Silicone & rubber compounding",
                "Custom mould cavity tooling",
                "3D raised & micro-textured finishes",
                "Multi-colour design execution",
                "Pre-production sample approval",
                "Export-ready carton packing",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-charcoal-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-steel-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/about" className="btn-secondary">
                About AP Plastic Industries
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/manufacturing"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-steel-600 hover:text-steel-800"
              >
                Explore Manufacturing Process
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.1} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-surface-border bg-surface-subtle">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/manufacturing-mould.jpg"
                  alt="CNC aluminum mould cavity with calipers and silicone color sample chips"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-surface-border bg-white px-5 py-4 text-xs">
                <span className="font-semibold uppercase tracking-[0.12em] text-charcoal-900">
                  Custom Tooling &amp; Colour Matching
                </span>
                <span className="text-charcoal-600">
                  [EDITABLE: Add verified facility details]
                </span>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="border-b border-surface-border bg-surface-subtle py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Featured Products"
              title="Core Silicone & Rubber Component Lines"
              description="Explore representative product series. Every design can be customized in shape, dimensions, thickness, colour, and finish."
            />
            <Link href="/products" className="btn-secondary shrink-0">
              View All 8 Categories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <FadeInSection key={product.id} delay={idx * 0.06}>
                <ProductCard product={product} />
              </FadeInSection>
            ))}
          </div>

          {/* Quick Category Strip */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PRODUCT_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products?category=${cat.slug}`}
                className="flex items-center justify-between rounded-sm border border-surface-border bg-white px-4 py-3 text-xs font-medium text-charcoal-800 transition-colors hover:border-steel-600 hover:text-steel-600"
              >
                <span className="truncate">{cat.name}</span>
                <ArrowUpRight className="ml-2 h-3.5 w-3.5 shrink-0 opacity-60" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="border-b border-surface-border bg-white py-20 lg:py-24">
        <div className="container-page">
          <SectionHeader
            eyebrow="Why Choose AP Plastic Industries"
            title="Engineered for Repeat B2B Footwear Programs"
            description="Practical manufacturing focus built around clear communication, controlled sampling, and reliable component delivery."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <FadeInSection key={item.title} delay={idx * 0.06}>
                  <div className="h-full rounded-sm border border-surface-border bg-surface-subtle/50 p-6 transition-colors hover:border-charcoal-950/25 hover:bg-white">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-charcoal-950 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-charcoal-950">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600">
                      {item.description}
                    </p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="border-b border-surface-border bg-charcoal-950 py-20 text-white lg:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Industries We Serve"
              title="Supplying Every Segment of the Footwear Value Chain"
              description="Our silicone and rubber branding components are adaptable across structured shoes, open footwear, athletic lines, and export programs."
              inverted
            />
            <Link href="/contact" className="btn-outline-light shrink-0">
              Discuss Your Line
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_SERVED.map((industry, idx) => (
              <FadeInSection key={industry.title} delay={idx * 0.04}>
                <div className="h-full rounded-sm border border-white/12 bg-white/[0.04] p-6 transition-colors hover:border-steel-200/50 hover:bg-white/[0.08]">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-steel-200">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {industry.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
            <FadeInSection delay={0.3}>
              <div className="flex h-full flex-col justify-between rounded-sm border border-steel-500/40 bg-steel-600/20 p-6">
                <div>
                  <Sparkles className="h-5 w-5 text-steel-200" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    Need a Custom Application?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    Share your substrate type and target design for a tailored
                    material recommendation.
                  </p>
                </div>
                <Link
                  href="/request-quote"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-steel-200 hover:text-white"
                >
                  Start an RFQ
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 6. CUSTOM MANUFACTURING PROCESS */}
      <section className="border-b border-surface-border bg-white py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Custom Process"
              title="From Artwork Brief to Bulk Dispatch"
              description="A transparent 6-step development flow keeps specifications aligned across international teams."
            />
            <Link href="/customization" className="btn-secondary shrink-0">
              Full Customization Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMIZATION_STEPS.map((item, idx) => (
              <FadeInSection key={item.step} delay={idx * 0.05}>
                <div className="relative flex h-full flex-col rounded-sm border border-surface-border bg-surface-subtle/40 p-6">
                  <span className="font-display text-2xl font-bold text-steel-600">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-charcoal-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {item.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* 7. QUALITY ASSURANCE & GLOBAL SUPPLY */}
      <section className="border-b border-surface-border bg-surface-subtle py-20 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          {/* Quality Assurance */}
          <FadeInSection className="lg:col-span-6">
            <SectionHeader
              eyebrow="Quality Assurance"
              title="Consistency Checked Before Every Dispatch"
              description="Component quality directly affects finished footwear presentation. Our workflow emphasizes repeatable checks from sample sign-off through carton packing."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {QUALITY_CHECKPOINTS.map((point) => (
                <div
                  key={point.title}
                  className="rounded-sm border border-surface-border bg-white p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-steel-600" />
                  <h3 className="mt-3 font-display text-base font-semibold text-charcoal-950">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-600">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-charcoal-600">
              [EDITABLE: Add verified quality standards, test reports, or certifications once available.]
            </p>
          </FadeInSection>

          {/* Global Supply Capabilities */}
          <FadeInSection delay={0.1} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-sm border border-surface-border bg-white p-8">
              <div>
                <p className="section-eyebrow">
                  <span className="inline-block h-px w-6 bg-steel-600" />
                  Global Supply Capabilities
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-charcoal-950">
                  Built to Serve International Footwear Markets
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-600">
                  From India, AP Plastic Industries structures its enquiry, sampling, quotation
                  (USD / EUR / INR), and export-packaging workflows to support
                  overseas B2B footwear buyers across major manufacturing and
                  trading hubs.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {settings.exportMarkets.map((market) => (
                    <span
                      key={market}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-surface-border bg-surface-subtle px-3.5 py-2 text-xs font-medium text-charcoal-800"
                    >
                      <Globe2 className="h-3.5 w-3.5 text-steel-600" />
                      {market}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surface-border pt-6">
                <span className="text-xs text-charcoal-600">
                  English-first support · Ready for multi-country enquiries
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-600 hover:text-steel-800"
                >
                  Contact Export Desk
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 8. REQUEST A QUOTATION CTA */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-sm bg-charcoal-950 px-8 py-14 text-white sm:px-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-steel-200">
                Request a Quotation
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Have a Logo Artwork or Component Spec Ready?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                Submit your target dimensions, material preference, quantity, and
                optional reference file. Our team will review your requirements
                and follow up with sampling and quotation details.
              </p>
            </div>

            <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0">
              <Link
                href="/request-quote"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-white px-6 py-3.5 text-sm font-semibold text-charcoal-950 transition-colors hover:bg-steel-100"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-outline-light py-3.5">
                Contact Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
