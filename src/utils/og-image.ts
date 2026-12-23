import { readFile } from "node:fs/promises";
import { imageMetadata } from "astro/assets/utils";

/** Local images are measured at build time. Unsplash covers carry their crop in the URL (w and ar). */
export async function ogImageSize(image: string, site: string | URL) {
  const url = new URL(image, site);
  if (url.origin === new URL(site).origin) {
    const file = `public${decodeURIComponent(url.pathname)}`;
    const { width, height } = await imageMetadata(await readFile(file), file);
    return { width, height };
  }
  const width = Number(url.searchParams.get("w"));
  const [x, y] = (url.searchParams.get("ar") ?? "").split(":").map(Number);
  return width && x && y ? { width, height: Math.round((width * y) / x) } : null;
}
