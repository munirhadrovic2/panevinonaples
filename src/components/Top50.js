// The 2026 "50 Best Italian Restaurants in Florida" list (Daily Rank Dept.), shown right under the hero
// as the same picture the social posts use: the tall one on a phone, the wide one on larger screens.
// The whole picture dials the restaurant, like the holiday picture does.
import { sizedPhoto, srcSetFor } from "@/lib/photoSizes";

export default function Top50() {
    return (
        <section className="w-full bg-accent py-12 md:py-16" aria-labelledby="top50-title">
            <div className="container mx-auto">
                <h2 id="top50-title" className="sr-only">
                    Panevino Ristorante is rated as one of the 50 Best Italian Restaurants in Florida (Daily Rank Dept., 2026)
                </h2>
                <a
                    href="tel:2395148655"
                    data-cta="top50"
                    aria-label="Rated as one of the 50 Best Italian Restaurants in Florida. Call Panevino Ristorante Naples at 239-514-8655 to reserve a table"
                    className="mx-auto block w-full max-w-md md:max-w-3xl"
                >
                    <picture>
                        <source
                            media="(min-width: 768px)"
                            srcSet={srcSetFor("/images/social/top50-rated-google.jpg", [828, 1200])}
                            sizes="768px"
                            width="1200"
                            height="900"
                        />
                        <img
                            src={sizedPhoto("/images/social/top50-rated-feed.jpg", 828)}
                            srcSet={srcSetFor("/images/social/top50-rated-feed.jpg", [384, 640, 828])}
                            sizes="(max-width: 480px) calc(100vw - 32px), 448px"
                            alt="Rated as one of the 50 Best Italian Restaurants in Florida, Daily Rank Dept. 2026. Thank you to every guest who made it happen. Panevino Ristorante, Naples, since 1994. (239) 514-8655"
                            width="1080"
                            height="1350"
                            loading="lazy"
                            className="h-auto w-full rounded-lg shadow-lg"
                        />
                    </picture>
                </a>
            </div>
        </section>
    );
}
