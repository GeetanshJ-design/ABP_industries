"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface Sticker3DCardProps {
  title: string;
  category: string;
  description: string;
  finish: string;
  image: string;
  theme?: "light" | "dark";
}

export function Sticker3DCard({
  title,
  category,
  description,
  finish,
  image,
  theme = "light",
}: Sticker3DCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const reset = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const isDark = theme === "dark";

  return (
    <div
      style={{ perspective: "1100px" }}
      className="h-full"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      <div
        style={{
          transform: hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(10px)`
            : "rotateX(0deg) rotateY(0deg) translateZ(0px)",
          transition: hovered
            ? "transform 100ms ease-out"
            : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-md border transition-shadow duration-300",
          isDark
            ? "border-amber-200/15 bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.8)] hover:border-amber-300/40 hover:shadow-[0_24px_60px_-16px_rgba(245,158,11,0.22)]"
            : "border-surface-border bg-white shadow-card hover:border-amber-500/35 hover:shadow-[0_22px_50px_-18px_rgba(20,25,32,0.28)]"
        )}
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-950">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Dynamic 3D specular gloss overlay */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 58%)`,
              opacity: hovered ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />
          <span className="absolute left-3 top-3 inline-flex items-center rounded-sm border border-amber-200/35 bg-charcoal-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-amber-200 backdrop-blur-sm">
            3D Moulded
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.1em]",
                isDark ? "text-amber-300/90" : "text-steel-600"
              )}
            >
              {category}
            </span>
            <span
              className={cn(
                "rounded-sm px-2 py-0.5 text-[10px] font-medium",
                isDark
                  ? "bg-white/10 text-white/80"
                  : "bg-surface-subtle text-charcoal-700"
              )}
            >
              {finish}
            </span>
          </div>
          <h3
            className={cn(
              "mt-2 font-display text-lg font-semibold",
              isDark ? "text-white" : "text-charcoal-950"
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-2 flex-1 text-sm leading-relaxed",
              isDark ? "text-white/70" : "text-charcoal-600"
            )}
          >
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
