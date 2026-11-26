import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-bold whitespace-nowrap",
  {
    variants: {
      variant: {
        floor: "bg-bg px-3.5 py-2 text-base text-primary shadow-xs",
        photoTag: "rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white",
      },
    },
    defaultVariants: {
      variant: "floor",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
