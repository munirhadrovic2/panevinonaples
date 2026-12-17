"use client";

import { sizedPhoto } from "@/lib/photoSizes";

// next/image's loader (next.config.mjs → images.loaderFile): picks the copy of the photo made for
// the width asked for. Next requires this file to be a client module.
export default function imageLoader({ src, width }) {
    return sizedPhoto(src, width);
}
