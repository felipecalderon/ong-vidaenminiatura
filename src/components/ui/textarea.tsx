import type React from "react";
import { cn } from "@/lib/utils";
import { fieldControlClassName } from "./field-styles";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        fieldControlClassName,
        "flex field-sizing-content min-h-28 px-4 py-3 text-base md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
