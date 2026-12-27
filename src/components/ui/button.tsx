import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-colors transition-transform duration-150 ease-[var(--ease-out-expo)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-surface hover:bg-slate border border-ink hover:border-slate",
        accent:
          "bg-terracotta text-surface hover:bg-terracotta-dark border border-terracotta hover:border-terracotta-dark",
        slate:
          "bg-slate text-surface hover:bg-slate-deep border border-slate",
        outline:
          "bg-transparent text-ink border border-border-strong hover:border-ink hover:bg-studio/60",
        subtle:
          "bg-studio text-ink border border-border hover:border-border-strong hover:bg-surface",
        ghost:
          "bg-transparent text-ink hover:bg-studio border border-transparent",
        link: "bg-transparent text-ink underline-offset-4 hover:underline p-0 h-auto rounded-none",
      },
      size: {
        sm: "h-10 px-4 text-[13px]",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-sm",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  ref?: React.Ref<HTMLButtonElement>;
}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
