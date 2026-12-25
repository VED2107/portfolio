// Writes every size next/image can ask for into public/i, before `next build` and `next dev`.
//
// Next's own optimizer is not used: up to 16.2.12 it reads the source image through the visitor's
// socket, so when someone leaves mid-load that size never finishes, for them or anyone after them.
import { copyFile, mkdir, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const { device, image } = JSON.parse(await readFile("src/lib/image-widths.json", "utf8"));
const FOLDERS = ["album", "awards", "cover", "lens", "logo", "me", "work"];
const mtime = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

const files = (await Promise.all(FOLDERS.map(async (d) => (await readdir(`public/${d}`, { recursive: true })).map((f) => path.join("public", d, f)))))
  .flat()
  .filter((f) => /\.(webp|png|jpe?g)$/.test(f));

let made = 0;
for (const file of files) {
  const out = path.join("public/i", path.relative("public", file)).replace(/\.\w+$/, "");
  const [{ width }, changed] = await Promise.all([sharp(file).metadata(), mtime(file)]);
  await mkdir(path.dirname(out), { recursive: true });
  await Promise.all(
    [...image, ...device].map(async (w) => {
      const to = `${out}-${w}.webp`;
      if ((await mtime(to)) >= changed) return;
      made++;
      // never enlarged: past its own width a picture is served as it is
      if (w >= width && file.endsWith(".webp")) await copyFile(file, to);
      else await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 84 }).toFile(to);
    }),
  );
}
console.log(`images: ${files.length} pictures, ${made} sizes written`);
