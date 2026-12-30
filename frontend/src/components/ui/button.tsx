import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-[-0.01em] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-[#2E8BFF] to-[#1D4ED8] text-white shadow-[0_8px_22px_-6px_rgba(29,78,216,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] hover:from-[#3B95FF] hover:to-[#1E40AF] hover:-translate-y-[1px] hover:shadow-[0_12px_28px_-6px_rgba(29,78,216,0.68),inset_0_1px_0_rgba(255,255,255,0.35)]",
        destructive:
          "bg-gradient-to-b from-red-500 to-red-600 text-white shadow-[0_8px_20px_-6px_rgba(220,38,38,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] hover:-translate-y-[1px] hover:from-red-500 hover:to-red-700",
        outline:
          "border border-slate-200/90 bg-white/95 text-slate-800 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700 hover:-translate-y-[1px] hover:shadow-[0_6px_16px_-4px_rgba(29,78,216,0.14)]",
        secondary:
          "bg-gradient-to-b from-teal-500 to-teal-700 text-white shadow-[0_8px_22px_-6px_rgba(15,118,110,0.52),inset_0_1px_0_rgba(255,255,255,0.25)] hover:-translate-y-[1px] hover:from-teal-500 hover:to-teal-800 hover:shadow-[0_12px_26px_-6px_rgba(15,118,110,0.62)]",
        dark:
          "bg-gradient-to-b from-slate-800 to-slate-950 text-white shadow-[0_8px_22px_-6px_rgba(15,23,42,0.5),inset_0_1px_0_rgba(255,255,255,0.16)] hover:-translate-y-[1px] hover:from-slate-700 hover:to-slate-900",
        glass:
          "border border-white/20 bg-white/[0.08] text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:border-white/40 hover:bg-white/[0.15] hover:-translate-y-[1px]",
        ghost:
          "text-slate-700 hover:bg-slate-100/90 hover:text-slate-950",
        link:
          "rounded-none px-0 text-primary underline-offset-4 hover:underline",
        subtle:
          "bg-blue-50 text-blue-700 border border-blue-100/80 hover:bg-blue-100/80 hover:border-blue-200",
        tealSubtle:
          "bg-teal-50 text-teal-700 border border-teal-100/80 hover:bg-teal-100/80 hover:border-teal-200",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 py-1.5 text-xs",
        lg: "h-12 px-7 text-sm",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
