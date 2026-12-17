import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ReserveBand from "@/components/ReserveBand";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { MENU_LINKS } from "@/data/menuLinks";
import { awards } from "@/data/awards";
import { galleryImageAlt } from "@/data/gallery";
import {
    ADDRESS_LINE,
    PHONE_DISPLAY,
    PHONE_HREF,
    HOURS_LABEL,
    DAYS,
    DIRECTIONS_URL,
    MAP_EMBED_URL,
    PLAZA,
} from "@/data/visit";

// Where the restaurant is, when it is open and how far it is from the places around it.
// The home page answers "Italian restaurant in North Naples"; this page answers "where", "near"
// and "how far" (17 Dec 2026, from what people search before they find the site).
export const metadata = pageMetadata({
    title: "Location, Hours and Directions in North Naples",
    description:
        "Panevino Ristorante is at 8853 Tamiami Trail N in North Naples, FL, close to Pelican Bay, Vanderbilt Beach and Mercato. Open daily, 5:00 PM to 9:00 PM.",
    path: "/location",
    image: "/images/hero-2.jpg",
    imageAlt: "Panevino Ristorante in North Naples, FL",
});

const HOURS_TEXT = HOURS_LABEL.replace(" - ", " to ");
const FIRST_AWARD_YEAR = Math.min(...awards.map((award) => award.year));

// Driving distances from the restaurant, from open map data (17 Dec 2026), rounded.
// Three places a group (six in the last), so every row of cards is full.
const NEARBY = [
    {
        title: "Neighborhoods",
        places: [
            { name: "Naples Park", distance: "Under 2 miles" },
            { name: "Pelican Bay", distance: "Under 3 miles" },
            { name: "Park Shore", distance: "About 4 miles" },
        ],
    },
    {
        title: "Beaches and parks",
        places: [
            { name: "Vanderbilt Beach", distance: "Under 2 miles" },
            { name: "Clam Pass Park", distance: "About 3 miles" },
            { name: "Delnor-Wiggins Pass State Park", distance: "About 4 miles" },
        ],
    },
    {
        title: "Shopping and the arts",
        places: [
            { name: "Mercato", distance: "About half a mile" },
            { name: "Waterside Shops", distance: "About 3 miles" },
            { name: "Artis—Naples and The Baker Museum", distance: "About 3 miles" },
        ],
    },
    {
        title: "Hotels and resorts",
        places: [
            { name: "The Ritz-Carlton, Naples", distance: "Under 2 miles" },
            { name: "LaPlaya Beach & Golf Resort", distance: "About 2 miles" },
            { name: "Naples Grande Beach Resort", distance: "About 3.5 miles" },
        ],
    },
    {
        title: "Farther away",
        places: [
            { name: "Fifth Avenue South and Old Naples", distance: "About 8 miles" },
            { name: "Bonita Springs", distance: "About 8 miles" },
            { name: "Estero", distance: "About 14 miles" },
            { name: "Marco Island", distance: "About 25 miles" },
            { name: "Cape Coral", distance: "About 27 miles" },
            { name: "Fort Myers", distance: "About 29 miles" },
        ],
    },
];

// From the gallery: the dining room, the room dressed for the holidays, the patio
const PHOTOS = ["inside1.jpg", "inside5.jpg", "inside3.jpg"];

const H2 = "text-3xl md:text-4xl font-bold text-primary mb-6";
const H3 = "text-xl font-semibold text-gray-900";
const BODY = "text-lg text-secondary leading-relaxed";
const CARD = "rounded-xl border bg-white p-6 shadow-md";
const TEXT_LINK = "font-semibold text-primary underline underline-offset-4";
const PILL =
    "inline-block rounded-md border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-800 transition-colors duration-300 hover:border-primary hover:text-primary";

const callLink = (
    <a href={PHONE_HREF} data-cta="location_page" className={TEXT_LINK}>
        {PHONE_DISPLAY}
    </a>
);

const QUESTIONS = [
    {
        question: "Where exactly is Panevino?",
        answer: (
            <>
                At {ADDRESS_LINE}, in {PLAZA}, the plaza with Publix on Tamiami Trail North (US 41) at Vanderbilt
                Beach Road.
            </>
        ),
    },
    {
        question: "When are you open?",
        answer: <>Every day of the week, Monday through Sunday, {HOURS_TEXT}.</>,
    },
    {
        question: "Do you serve lunch?",
        answer: <>Panevino serves dinner. The doors open at 5:00 PM.</>,
    },
    {
        question: "How do I reserve a table?",
        answer: <>Reservations are taken by phone at {callLink}.</>,
    },
    {
        question: "What kind of food do you serve?",
        answer: (
            <>
                <Link href="/northern-italian-cuisine" className={TEXT_LINK}>
                    Northern Italian cuisine
                </Link>
                , most of it made from scratch: homemade pasta, veal, chicken, fresh seafood and the chef&apos;s
                specials of the night.
            </>
        ),
    },
    {
        question: "How far is Panevino from the beach?",
        answer: <>Vanderbilt Beach is under 2 miles away, straight down Vanderbilt Beach Road. Clam Pass Park is about 3 miles away.</>,
    },
    {
        question: "Can I see the menu before I come?",
        answer: (
            <>
                Yes. The menu is on this site, section by section, and there is a{" "}
                <a href="/menu.pdf" target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                    printable menu
                </a>
                .
            </>
        ),
    },
];

export default function LocationPage() {
    return (
        <>
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-playfair font-semibold text-center text-primary mb-6 tracking-tight">
                        Find Panevino in North Naples
                    </h1>
                    <p className="text-lg md:text-xl text-[#4a4a4a] font-light italic max-w-3xl mx-auto text-center mb-12 leading-relaxed tracking-wide">
                        Family-owned Northern Italian dining on Tamiami Trail North since 1994, close to Pelican Bay,
                        Vanderbilt Beach and Mercato.
                    </p>

                    {/* Address, hours and reservations beside the map */}
                    <div className="grid gap-8 md:grid-cols-2">
                        <div className={`${CARD} flex flex-col justify-center`}>
                            <h2 className="text-2xl font-bold text-primary mb-2">Address</h2>
                            <address className={`${BODY} not-italic mb-6`}>
                                Panevino Ristorante
                                <br />
                                {PLAZA}
                                <br />
                                {ADDRESS_LINE}
                            </address>

                            <h2 className="text-2xl font-bold text-primary mb-2">Hours</h2>
                            <ul className={`${BODY} mb-6`}>
                                {DAYS.map((day) => (
                                    <li key={day} className="flex justify-between gap-4 tabular-nums">
                                        <span>{day}</span>
                                        <span>{HOURS_LABEL}</span>
                                    </li>
                                ))}
                            </ul>

                            <h2 className="text-2xl font-bold text-primary mb-2">Reservations</h2>
                            <p className={`${BODY} mb-6`}>By phone: {callLink}</p>

                            <div>
                                <a
                                    href={DIRECTIONS_URL}
                                    data-cta="location_page"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block rounded-md bg-primary px-8 py-4 text-lg font-semibold text-white transition-colors duration-300 hover:bg-primary-dark"
                                >
                                    Get directions
                                </a>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-xl border shadow-md">
                            <iframe
                                src={MAP_EMBED_URL}
                                allowFullScreen
                                loading="lazy"
                                title="Map to Panevino Ristorante Naples on Tamiami Trail North"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="block h-[400px] w-full border-0 md:h-full md:min-h-[400px]"
                            />
                        </div>
                    </div>

                    {/* In words */}
                    <div className="mx-auto mt-16 max-w-3xl">
                        <h2 className={H2}>How to find us</h2>
                        <p className={`${BODY} mb-4`}>
                            Panevino Ristorante is in North Naples, on Tamiami Trail North, the road also signed as
                            US 41 that runs the length of Naples. The restaurant is in {PLAZA}, the plaza with
                            Publix at the corner with Vanderbilt Beach Road.
                        </p>
                        <p className={BODY}>
                            From the Gulf side, Vanderbilt Beach Road leads straight from the beach to our corner.
                            From the rest of Naples, and from Bonita Springs and Estero to the north, Tamiami Trail
                            North brings you to the door. For turn-by-turn directions from where you are,{" "}
                            <a
                                href={DIRECTIONS_URL}
                                data-cta="location_page"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={TEXT_LINK}
                            >
                                open the route in Google Maps
                            </a>
                            .
                        </p>
                    </div>

                    {/* How far from the places around */}
                    <div className="mt-16">
                        <h2 className={`${H2} text-center`}>A short drive from</h2>
                        <div className="space-y-12">
                            {NEARBY.map((group) => (
                                <div key={group.title}>
                                    <h3 className={`${H3} mb-6 border-b border-gray-200 pb-3`}>{group.title}</h3>
                                    <ul className="grid grid-cols-1 gap-8 md:grid-cols-3">
                                        {group.places.map((place) => (
                                            <li key={place.name} className={CARD}>
                                                <p className={H3}>{place.name}</p>
                                                <p className="mt-2 text-lg font-semibold text-primary">{place.distance}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <p className="mt-6 text-center text-base text-gray-600">
                            Driving distances are approximate. Southwest Florida International Airport (RSW) is about
                            28&nbsp;miles away.
                        </p>
                    </div>

                    {/* What kind of place it is */}
                    <div className="mt-16">
                        <div className="mx-auto max-w-3xl">
                            <h2 className={H2}>What to expect</h2>
                            <p className={`${BODY} mb-4`}>
                                Panevino, the name means bread and wine, has been family-owned since early 1994. It is
                                a small neighborhood restaurant that serves dinner, with most everything made from
                                scratch: homemade gnocchi, lasagna, fettuccine and ravioli, veal and chicken dishes,
                                and a fish of the day.
                            </p>
                            <p className={BODY}>
                                The restaurant has collected {awards.length} awards and recognitions since{" "}
                                {FIRST_AWARD_YEAR}. In 2026 Daily Rank Dept. named it one of the 50 Best Italian Restaurants
                                in Florida.{" "}
                                <Link href="/gallery" className={TEXT_LINK}>
                                    See the photo gallery
                                </Link>
                                .
                            </p>
                        </div>
                        <ul className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                            {PHOTOS.map((file) => (
                                <li key={file} className="overflow-hidden rounded-xl border shadow-md">
                                    <Image
                                        src={`/images/gallery/${file}`}
                                        alt={galleryImageAlt(file)}
                                        width={400}
                                        height={300}
                                        className="h-60 w-full object-cover"
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Questions people ask before they come */}
                    <div className="mx-auto mt-16 max-w-3xl">
                        <h2 className={H2}>Before you come</h2>
                        <dl className="space-y-6">
                            {QUESTIONS.map((item) => (
                                <div key={item.question}>
                                    <dt className={`${H3} mb-1`}>{item.question}</dt>
                                    <dd className={BODY}>{item.answer}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    {/* The menu */}
                    <nav aria-labelledby="location-menu-title" className="mt-16 text-center">
                        <h2 id="location-menu-title" className={H2}>
                            See the menu
                        </h2>
                        <ul className="flex flex-wrap justify-center gap-3">
                            {MENU_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={PILL}>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </section>

            <ReserveBand cta="location_page" />
            <JsonLd data={breadcrumbJsonLd("Location and Hours", "/location")} />
        </>
    );
}
