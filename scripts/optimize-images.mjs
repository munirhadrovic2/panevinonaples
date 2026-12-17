// Makes small WebP copies of every photo in public/images when the site is built (npm "prebuild"),
// so a page loads a picture at the size it is shown instead of the original file.
//
// Why here: on Cloudflare Workers next/image hands out the original file (there is no image
// service), so a 1 MB award badge was sent for a 160 px tile. The copies land in public/_img and
// src/lib/imageLoader.js points next/image at them:  /_img/<width>/images/<file>.webp
//
// A copy is never made larger than its original. Keep WIDTHS equal to deviceSizes + imageSizes in
// next.config.mjs: next/image only asks for those widths.
import { mkdirSync, readdirSync, statSync, existsSync } from 'fs';
import path from 'path';
import sharp from 'sharp';

export const WIDTHS = [128, 256, 384, 640, 828, 1200, 1920];
const PHOTO = /\.(jpe?g|png)$/i;
const QUALITY = 78;

const root = process.cwd();
const sourceDir = path.join(root, 'public', 'images');
const outDir = path.join(root, 'public', '_img');

function photosIn(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return photosIn(full);
        return PHOTO.test(entry.name) ? [full] : [];
    });
}

const photos = photosIn(sourceDir);
let made = 0;
let bytes = 0;

for (const file of photos) {
    const relative = path.relative(path.join(root, 'public'), file).split(path.sep).join('/'); // images/gallery/a.jpg
    const changed = statSync(file).mtimeMs;
    for (const width of WIDTHS) {
        const target = path.join(outDir, String(width), `${relative}.webp`);
        if (existsSync(target) && statSync(target).mtimeMs >= changed) continue; // already made from this file
        mkdirSync(path.dirname(target), { recursive: true });
        const info = await sharp(file)
            .rotate() // phone photos carry their rotation in the file's data; browsers apply it, so must we
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: QUALITY })
            .toFile(target);
        made += 1;
        bytes += info.size;
    }
}

console.log(`images: ${photos.length} photos, ${made} copies written (${(bytes / 1048576).toFixed(1)} MB)`);
