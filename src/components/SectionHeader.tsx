import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <p
        className={cn(
          "section-eyebrow",
          inverted && "text-steel-200"
        )}
      >
        <span
          className={cn(
            "inline-block h-px w-6",
            inverted ? "bg-steel-200" : "bg-steel-600"
          )}
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl",
          inverted ? "text-white" : "text-charcoal-950"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            inverted ? "text-white/70" : "text-charcoal-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
