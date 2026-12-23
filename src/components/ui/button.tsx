import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button relative isolate inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/55 focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:border-destructive aria-invalid:ring-destructive/20 active:translate-y-px motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-primary text-on-primary shadow-[0_8px_20px_-12px_var(--primary)] before:pointer-events-none before:absolute before:inset-[3px] before:rounded-full before:border before:border-current/15 before:content-[''] hover:bg-ui-action-hover hover:shadow-[0_10px_24px_-13px_var(--primary)] [&>svg:last-child]:box-content [&>svg:last-child]:rounded-full [&>svg:last-child]:bg-on-primary/10 [&>svg:last-child]:p-1.5 [&>svg:last-child]:transition-transform group-hover/button:[&>svg:last-child]:translate-x-0.5",
        destructive:
          "border border-transparent bg-destructive text-white shadow-[0_8px_20px_-12px_var(--destructive)] before:pointer-events-none before:absolute before:inset-[3px] before:rounded-full before:border before:border-current/15 before:content-[''] hover:bg-destructive/90 focus-visible:ring-destructive/30",
        outline:
          "border border-ui-field-edge bg-ui-field text-foreground shadow-[var(--ui-inset-shadow)] hover:border-ui-field-edge-hover hover:bg-ui-field-hover hover:text-foreground",
        secondary:
          "border border-transparent bg-secondary-container text-foreground hover:bg-primary-container hover:text-on-primary-container",
        ghost:
          "border border-transparent text-on-surface-variant hover:bg-ui-field hover:text-foreground",
        link: "h-auto rounded-md border-transparent px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 has-[>svg]:px-4",
        sm: "h-9 gap-1.5 px-3.5 text-xs has-[>svg]:px-3",
        lg: "h-13 px-6 text-sm has-[>svg]:px-5",
        icon: "size-11",
        "icon-sm": "size-9",
        "icon-lg": "size-13",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
