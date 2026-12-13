// The 2026 "50 Best Italian Restaurants in Florida" list (Daily Rank Dept.), shown right under the hero.
// Four Naples restaurants are on that list; Panevino is one of them.
export default function Top50() {
    return (
        <section className="w-full bg-accent py-16 md:py-20" aria-labelledby="top50-title">
            <div className="container mx-auto text-center">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                    New for 2026
                </p>
                <h2 id="top50-title" className="mx-auto max-w-3xl text-4xl font-bold text-primary md:text-5xl">
                    One of the 50 Best Italian Restaurants in Florida
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-secondary">
                    Daily Rank Dept. has named Panevino Ristorante on its 2026 list of the 50 best Italian
                    restaurants in the whole state of Florida, one of only four in Naples. To every guest
                    who has sat at our tables since 1994: thank you. This one belongs to you too.
                </p>
                <a
                    href="tel:2395148655"
                    data-cta="top50"
                    aria-label="Call Panevino Ristorante Naples at 239-514-8655 to reserve a table"
                    className="mt-8 inline-block rounded-md bg-primary px-8 py-3 text-lg font-semibold text-white"
                >
                    <span className="block text-base font-medium sm:inline sm:text-lg sm:font-semibold">Reserve your table: </span>
                    <span className="whitespace-nowrap">(239) 514-8655</span>
                </a>
            </div>
        </section>
    );
}
