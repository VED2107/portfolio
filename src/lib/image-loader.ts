// Indian networks reach pages.dev in Mumbai but this domain in Paris (snowbros/cdn).
const HOST = process.env.NODE_ENV === "production" ? "https://snowbros-img.pages.dev/ved.snowbros.me" : "";

/** Every size is made at build time by scripts/build-images.mjs. */
export default function loader({ src, width }: { src: string; width: number }) {
  return `${HOST}/i${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
