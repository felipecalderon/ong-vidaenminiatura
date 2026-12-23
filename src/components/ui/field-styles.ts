/**
 * Base visual compartida por los campos de la bitácora de campo.
 * El borde de reposo debe distinguirse del papel (3:1); el foco añade
 * anillo visible además del cambio de color.
 */
export const fieldControlClassName = [
  "w-full min-w-0",
  "rounded-[1.1rem_1.1rem_0.45rem_1.1rem] border border-ui-field-edge bg-ui-field text-foreground",
  "shadow-[var(--ui-inset-shadow)]",
  "transition-[border-color,background-color,box-shadow] duration-200 ease-out motion-reduce:transition-none",
  "outline-none placeholder:text-on-surface-variant",
  "hover:border-ui-field-edge-hover hover:bg-ui-field-hover",
  "focus-visible:border-primary focus-visible:bg-background focus-visible:ring-[3px] focus-visible:ring-primary/25 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
  "disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:border-ui-field-edge disabled:hover:bg-ui-field",
].join(" ");

export const fieldLabelClassName =
  "font-label text-[0.68rem] font-bold uppercase tracking-[0.16em] text-on-surface-variant";
