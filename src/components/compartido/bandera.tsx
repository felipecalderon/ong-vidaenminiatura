import { toCountryCode } from "@/lib/utils";
import "flag-icons/css/flag-icons.min.css";

export function Bandera({ bandera }: { bandera: string }) {
  return <span className={`fi fi-${toCountryCode(bandera)}`} />;
}
