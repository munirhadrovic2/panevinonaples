// The 2026 "50 Best Italian Restaurants in Florida" list (Daily Rank Dept.), shown right under the hero:
// the picture the social posts use, and the published list itself with Panevino's line marked.
// Side by side from 768px, one under the other on a phone. Each picture's flex number is its
// width / height, which is what gives the two the same height side by side.
// The first picture dials the restaurant, like the holiday picture does; the list opens large.
import { sizedPhoto, srcSetFor } from "@/lib/photoSizes";

const CARD = "/images/social/top50-rated-feed.jpg"; // 1080 x 1350
const LIST = "/images/awards/top50-florida-2026.jpg"; // 1179 x 1180
const PHONE_SIZES = "(max-width: 480px) calc(100vw - 32px), 448px";

export default function Top50() {
    return (
        <section className="w-full bg-accent py-12 md:py-16" aria-labelledby="top50-title">
            <div className="container mx-auto">
                <h2 id="top50-title" className="sr-only">
                    Panevino Ristorante is rated as one of the 50 Best Italian Restaurants in Florida (Daily Rank Dept., 2026)
                </h2>
                <div className="mx-auto flex max-w-md flex-col gap-6 md:max-w-5xl md:flex-row md:gap-8">
                    <a
                        href="tel:2395148655"
                        data-cta="top50"
                        aria-label="Rated as one of the 50 Best Italian Restaurants in Florida. Call Panevino Ristorante Naples at 239-514-8655 to reserve a table"
                        className="block min-w-0 md:flex-[0.8]"
                    >
                        <img
                            src={sizedPhoto(CARD, 828)}
                            srcSet={srcSetFor(CARD, [384, 640, 828])}
                            sizes={`(min-width: 1088px) 441px, (min-width: 768px) 43vw, ${PHONE_SIZES}`}
                            alt="Rated as one of the 50 Best Italian Restaurants in Florida, Daily Rank Dept. 2026. Thank you to every guest who made it happen. Panevino Ristorante, Naples, since 1994. (239) 514-8655"
                            width="1080"
                            height="1350"
                            loading="lazy"
                            className="h-auto w-full rounded-lg shadow-lg"
                        />
                    </a>
                    <a
                        href={LIST}
                        target="_blank"
                        rel="noopener"
                        aria-label="Open the list of the 50 Best Italian Restaurants in Florida 2026 as a large picture"
                        className="block min-w-0 md:flex-[1]"
                    >
                        <img
                            src={sizedPhoto(LIST, 828)}
                            srcSet={srcSetFor(LIST, [384, 640, 828, 1200])}
                            sizes={`(min-width: 1088px) 551px, (min-width: 768px) 54vw, ${PHONE_SIZES}`}
                            alt="The Daily Rank Dept. list of the 50 Best Italian Restaurants in Florida, 2026, with Panevino Ristorante, Naples, marked in yellow"
                            width="1179"
                            height="1180"
                            loading="lazy"
                            className="h-auto w-full rounded-lg shadow-lg"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
}
