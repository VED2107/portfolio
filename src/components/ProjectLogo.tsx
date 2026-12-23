import Image from "next/image";
import { Mark } from "./icons";

/** The product's own logo on its own ground, taken from its repository. This site's is Ved's mark. */
export function ProjectLogo({ slug, size }: { slug: string; size: number }) {
  if (slug === "ved-exe") return <Mark className="logo logo-mark" />;
  return <Image src={`/logo/${slug}.png`} alt="" width={size} height={size} className="logo" />;
}
