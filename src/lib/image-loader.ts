/** Every size is made at build time by scripts/build-images.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  return `/i${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
