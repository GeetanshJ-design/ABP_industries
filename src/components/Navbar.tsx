"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AbpLogo } from "./AbpLogo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/customization", label: "Customization" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({
  brandName = "AP Plastic Industries",
}: {
  brandName?: string;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute = pathname?.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border/90 bg-white/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${brandName} Home`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel-600 focus-visible:ring-offset-2"
        >
          <AbpLogo showSubtitle />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active
                    ? "text-steel-600"
                    : "text-charcoal-700 hover:text-charcoal-950"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/api/catalogue"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-charcoal-600 transition-colors hover:text-steel-600"
          >
            PDF Catalogue
          </Link>
          <Link href="/request-quote" className="btn-primary px-5 py-2.5 text-xs">
            Request a Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-surface-border text-charcoal-900 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-surface-border bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-steel-50 text-steel-600"
                      : "text-charcoal-800 hover:bg-surface-subtle"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-surface-border pt-3">
              <Link
                href="/api/catalogue"
                onClick={() => setMobileOpen(false)}
                className="btn-secondary w-full py-2.5 text-xs"
              >
                Download PDF Catalogue
              </Link>
              <Link
                href="/request-quote"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full py-2.5 text-xs"
              >
                Request a Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
