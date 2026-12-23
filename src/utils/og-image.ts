import { getImage } from "astro:assets";

const WIDTH = 1200;
const HEIGHT = 630;
const covers = import.meta.glob<ImageMetadata>("../../public/{blog,portfolio}/*.{png,webp}", { eager: true, import: "default" });

/** Every share image is a 1200x630 JPEG: local covers are cropped at build time, Unsplash covers through the URL. */
export async function ogImage(image: string, site: string | URL) {
  const url = new URL(image, site);
  let height = HEIGHT;
  if (url.hostname === "images.unsplash.com") {
    const crop = { w: String(WIDTH), h: String(HEIGHT), fit: "crop", fm: "jpg", q: "70" };
    for (const [key, value] of Object.entries(crop)) url.searchParams.set(key, value);
    url.searchParams.delete("ar");
    url.searchParams.delete("auto");
  } else {
    const src = covers[`../../public${decodeURIComponent(url.pathname)}`];
    if (src) {
      const { src: cropped } = await getImage({ src, width: WIDTH, height: HEIGHT, fit: "cover", format: "jpg", quality: 82 });
      url.pathname = cropped;
      height = Math.min(HEIGHT, src.height);
    }
  }
  return { url: url.href, width: WIDTH, height };
}
