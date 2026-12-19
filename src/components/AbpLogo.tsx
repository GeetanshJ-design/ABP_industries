import Image from "next/image";
import { cn } from "@/lib/utils";

interface AbpLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function AbpLogo({
  variant = "dark",
  showSubtitle = false,
  className,
}: AbpLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded-sm border",
          isLight
            ? "border-white/15 bg-white px-1"
            : "border-surface-border bg-white px-1"
        )}
      >
        <Image
          src="/images/ap-logo.jpg"
          alt="AP Plastic Industries Logo"
          width={88}
          height={64}
          className="h-auto w-full object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-sm font-bold tracking-[0.06em] sm:text-base",
            isLight ? "text-white" : "text-charcoal-950"
          )}
        >
          AP Plastic Industries
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
              isLight ? "text-white/60" : "text-charcoal-600"
            )}
          >
            Footwear Components
          </span>
        )}
      </span>
    </span>
  );
}
