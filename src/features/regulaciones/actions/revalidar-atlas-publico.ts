import "server-only";
import { revalidatePath } from "next/cache";

export function revalidarAtlasPublico() {
  revalidatePath("/regulaciones");
  revalidatePath("/regulaciones/[slug]", "page");
}
