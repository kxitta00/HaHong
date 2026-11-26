import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-button text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:bg-primary-hover active:bg-primary-hover",
        outline:
          "border border-line bg-bg text-primary hover:bg-surface active:bg-pastel",
        outlinePrimary:
          "border-[1.5px] border-primary bg-bg text-primary hover:bg-surface active:bg-pastel",
        surface: "bg-surface text-primary hover:bg-pastel active:bg-pastel",
        ghost: "text-primary hover:bg-surface active:bg-pastel",
      },
      size: {
        default: "min-h-12 px-5 py-2.5",
        lg: "min-h-14 px-6 py-3",
        choice: "min-h-16 px-4 py-2",
        icon: "h-11 w-11",
        iconLg: "h-14 w-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
