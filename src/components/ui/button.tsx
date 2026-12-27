import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva("taram-btn", {
  variants: {
    variant: {
      primary: "taram-btn--primary",
      accent: "taram-btn--accent",
      slate: "taram-btn--slate",
      outline: "taram-btn--outline",
      subtle: "taram-btn--subtle",
      ghost: "taram-btn--ghost",
      link: "taram-btn--link",
    },
    size: {
      sm: "taram-btn--sm",
      md: "taram-btn--md",
      lg: "taram-btn--lg",
      icon: "taram-btn--icon",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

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
