// The small WebP copies of the photos, made by scripts/optimize-images.mjs when the site is built:
// /_img/<width>/images/<file>.webp. On Cloudflare Workers there is no image service, so without
// them every picture was sent as its original file.
//
// Plain functions, usable in server and client components alike. Widths asked for must be among
// WIDTHS in that script (= deviceSizes + imageSizes in next.config.mjs).
const PHOTO = /^\/images\/.+\.(jpe?g|png)$/i;

export function sizedPhoto(src, width) {
    if (!PHOTO.test(src)) return src; // an SVG, or a file outside public/images: sent as it is
    return `/_img/${width}${encodeURI(src)}.webp`;
}

// For a plain <img>: "…/640/… 640w, …/1200/… 1200w"
export const srcSetFor = (src, widths) => widths.map((width) => `${sizedPhoto(src, width)} ${width}w`).join(", ");
