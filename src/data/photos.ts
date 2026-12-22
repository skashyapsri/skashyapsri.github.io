import { getImage } from "astro:assets";
import { ALT } from "./teaching";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/photos/*", { eager: true });
export const P = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.split("/").pop()!.replace(/\.\w+$/, ""), v.default]));
/** Full-size versions for the photo viewer. */
export const big = Object.fromEntries(await Promise.all(Object.keys(ALT).map(async (k) => [k, (await getImage({ src: P[k], width: Math.min(1600, P[k].width), quality: 80 })).src])));
export const ext = (u: string) => (u.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});
