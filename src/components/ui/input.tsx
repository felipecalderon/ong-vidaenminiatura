import { cn } from "@/lib/utils";
import { fieldControlClassName } from "./field-styles";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldControlClassName,
        "h-12 px-4 py-2 text-base selection:bg-primary selection:text-on-primary md:text-sm",
        "file:mr-3 file:inline-flex file:h-8 file:items-center file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
