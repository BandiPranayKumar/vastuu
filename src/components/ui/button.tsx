import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/70 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] select-none",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-b from-indigo-500 to-indigo-600 text-white border border-indigo-700/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(15,23,42,0.14),0_4px_12px_-2px_rgba(79,70,229,0.3)] hover:from-indigo-500 hover:to-indigo-700 hover:-translate-y-[1px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_16px_-2px_rgba(79,70,229,0.38)]",
        obsidian:
          "bg-gradient-to-b from-slate-800 to-slate-950 text-white border border-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(15,23,42,0.18),0_4px_14px_-2px_rgba(15,23,42,0.28)] hover:from-slate-800 hover:to-slate-900 hover:-translate-y-[1px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_20px_-4px_rgba(15,23,42,0.35)]",
        destructive:
          "bg-gradient-to-b from-red-500 to-red-600 text-white border border-red-700/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_1px_2px_rgba(15,23,42,0.12)] hover:from-red-500 hover:to-red-700 hover:-translate-y-[1px]",
        outline:
          "border border-slate-200/90 bg-white text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.05),inset_0_-1px_0_rgba(15,23,42,0.03)] hover:bg-slate-50/90 hover:border-slate-300 hover:text-slate-950 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_-2px_rgba(15,23,42,0.08)]",
        secondary:
          "bg-slate-100 text-slate-800 border border-slate-200/60 hover:bg-slate-200/70 hover:text-slate-950",
        ghost:
          "text-slate-600 hover:bg-slate-100/80 hover:text-slate-950",
        link: "text-indigo-600 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3.5 text-xs",
        lg: "h-12 rounded-xl px-6 text-sm",
        xl: "h-13 rounded-2xl px-7 text-base",
        icon: "h-10 w-10",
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
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
