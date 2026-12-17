import { PHONE_DISPLAY, PHONE_HREF, DIRECTIONS_URL, HOURS_LABEL } from "@/data/visit";

// The closing band of a page: call to reserve (the restaurant takes bookings by phone only) and
// directions. `cta` names the page in the call-tap figures (data-cta, see ContactClickTracking).
export default function ReserveBand({ cta, title = "Reserve your table" }) {
    return (
        <section className="w-full bg-accent py-20" aria-labelledby="reserve-title">
            <div className="container mx-auto px-4 text-center">
                <h2 id="reserve-title" className="text-3xl md:text-4xl font-bold text-primary mb-4">
                    {title}
                </h2>
                <p className="mx-auto mb-8 max-w-3xl text-lg leading-relaxed text-secondary">
                    Reservations are taken by phone. We are open every day, {HOURS_LABEL.replace(" - ", " to ")}.
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                    <a
                        href={PHONE_HREF}
                        data-cta={cta}
                        className="inline-block rounded-md bg-primary px-8 py-4 text-lg font-semibold text-white transition-colors duration-300 hover:bg-primary-dark"
                    >
                        Call {PHONE_DISPLAY}
                    </a>
                    <a
                        href={DIRECTIONS_URL}
                        data-cta={cta}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-md border border-primary bg-white px-8 py-4 text-lg font-semibold text-primary transition-colors duration-300 hover:bg-gray-50"
                    >
                        Get directions
                    </a>
                </div>
            </div>
        </section>
    );
}
