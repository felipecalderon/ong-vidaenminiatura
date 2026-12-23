import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toCountryCode(flag: string): string {
  return [...flag]
    .map((char) => {
      const codePoint = char.codePointAt(0);
      return codePoint === undefined
        ? ""
        : String.fromCharCode(codePoint - 0x1f1e6 + 65);
    })
    .join("")
    .toLowerCase();
}
