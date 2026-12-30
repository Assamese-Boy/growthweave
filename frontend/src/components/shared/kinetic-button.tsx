import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type KineticTone = "primary" | "teal" | "glass" | "dark" | "light";

const TONE_CLASSES: Record<KineticTone, { wrapper: string; circle: string }> = {
  primary: {
    wrapper:
      "bg-gradient-to-b from-[#3B95FF] via-[#2E8BFF] to-[#1D4ED8] text-white shadow-[0_10px_28px_-6px_rgba(37,99,235,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] hover:shadow-[0_14px_34px_-6px_rgba(37,99,235,0.85),inset_0_1px_0_rgba(255,255,255,0.45)]",
    circle: "bg-white text-[#1D4ED8]",
  },
  teal: {
    wrapper:
      "bg-gradient-to-b from-teal-400 via-teal-500 to-teal-700 text-white shadow-[0_10px_26px_-6px_rgba(13,148,136,0.62),inset_0_1px_0_rgba(255,255,255,0.32)] hover:shadow-[0_14px_32px_-6px_rgba(13,148,136,0.78)]",
    circle: "bg-white text-teal-700",
  },
  glass: {
    wrapper:
      "border border-white/25 bg-white/[0.08] text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-white/45 hover:bg-white/[0.15]",
    circle: "bg-white text-slate-950",
  },
  dark: {
    wrapper:
      "bg-gradient-to-b from-slate-800 to-slate-950 text-white shadow-[0_10px_24px_-6px_rgba(15,23,42,0.5),inset_0_1px_0_rgba(255,255,255,0.18)] hover:from-slate-700 hover:to-slate-900",
    circle: "bg-white text-slate-900",
  },
  light: {
    wrapper:
      "border border-slate-200 bg-white text-slate-900 shadow-[0_4px_14px_-4px_rgba(15,23,42,0.1)] hover:border-blue-300 hover:text-blue-700",
    circle: "bg-slate-900 text-white group-hover:bg-blue-700",
  },
};

export function KineticButton({
  href,
  onClick,
  type = "button",
  tone = "primary",
  size = "md",
  className,
  children,
}: {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  tone?: KineticTone;
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
}) {
  const styles = TONE_CLASSES[tone];
  const sizeClass =
    size === "sm"
      ? "h-9 pl-4 pr-1.5 text-xs gap-2"
      : size === "lg"
        ? "h-12 pl-6 pr-2 text-sm gap-3"
        : "h-11 pl-5 pr-1.5 text-[13.5px] gap-2.5";

  const circleSize = size === "sm" ? "h-6 w-6" : size === "lg" ? "h-8 w-8" : "h-7 w-7";

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        className={cn(
          "relative z-10 flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-rotate-45",
          circleSize,
          styles.circle
        )}
      >
        <ArrowRight className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      </span>
    </>
  );

  const classes = cn(
    "group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-[1px] active:scale-[0.97] whitespace-nowrap",
    sizeClass,
    styles.wrapper,
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
