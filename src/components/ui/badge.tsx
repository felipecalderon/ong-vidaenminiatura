import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "pointer-events-none inline-flex w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[0.6rem_0.6rem_0.25rem_0.6rem] border px-2.5 py-1 font-label text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-[color,border-color,background-color] duration-200 before:inline-block before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:opacity-75 before:content-[''] [&>svg]:pointer-events-none [&>svg]:size-3 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20",
  {
    variants: {
      variant: {
        default:
          "border-primary/30 bg-primary/10 text-primary [a&]:hover:bg-primary/15",
        secondary:
          "border-outline-variant bg-surface-container text-on-surface-variant [a&]:hover:bg-surface-container-high",
        destructive:
          "border-destructive/30 bg-destructive/10 text-destructive [a&]:hover:bg-destructive/15 focus-visible:ring-destructive/20",
        outline:
          "border-ui-field-edge bg-background/75 text-foreground [a&]:hover:bg-ui-field-hover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
