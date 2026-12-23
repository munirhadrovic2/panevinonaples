import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ReserveBand from "@/components/ReserveBand";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { galleryImageAlt } from "@/data/gallery";
import { HOTELS } from "@/data/nearby";
import { hotItems } from "@/data/antipasti";
import { saladItems } from "@/data/salad";
import { homemadePastaItems } from "@/data/pasta";
import { chickenItems, vealItems } from "@/data/pollo";
import { specialsItems } from "@/data/specials";
import { ADDRESS_LINE, PHONE_DISPLAY, PHONE_HREF, HOURS_LABEL, PLAZA } from "@/data/visit";

// Private dining: that the restaurant offers it, how to ask, and what the kitchen serves.
// The owner confirmed on 17 Dec 2026 that Panevino has private dining. How many guests, which room,
// set menus and terms are NOT known yet, so the page says none of that: add them here when the
// restaurant gives them.
export const metadata = pageMetadata({
    title: "Private Dining and Group Dinners in North Naples",
    description:
        "Private dining at Panevino Ristorante in North Naples: birthdays, family celebrations and group dinners with homemade Italian food. Call (239) 514-8655.",
    path: "/private-dining",
    image: "/images/hero-1.jpg",
    imageAlt: "Table set for a celebration at Panevino Ristorante in North Naples, FL",
});

const HOURS_TEXT = HOURS_LABEL.replace(" - ", " to ");

// A dish named on this page must be on the menu: the build stops if it has left it.
function onMenu(items, title, name, href) {
    if (!items.some((item) => item.title === title)) {
        throw new Error(`"${title}" is named on the private dining page but is no longer on the menu`);
    }
    return { name, href };
}

// The menu, course by course, with dishes that are on it today
const COURSES = [
    {
        name: "To start",
        text: "Hot and cold antipasti for the table.",
        dishes: [
            onMenu(hotItems, "CALAMARI FRITTI", "Calamari Fritti", "/antipasti"),
            onMenu(hotItems, "EGGPLANT ROLLATINI", "Eggplant Rollatini", "/antipasti"),
            onMenu(saladItems, "CARPACCIO", "Carpaccio", "/salad"),
            onMenu(saladItems, "CAPRESE", "Caprese", "/salad"),
        ],
    },
    {
        name: "Homemade pasta",
        text: "Gnocchi, fettuccine, ravioli and lasagna.",
        dishes: [
            onMenu(homemadePastaItems, "GNOCCHI PESTO", "Gnocchi Pesto", "/pasta"),
            onMenu(homemadePastaItems, "LASAGNA ALLA PANEVINO", "Lasagna alla Panevino", "/pasta"),
            onMenu(homemadePastaItems, "FETTUCCINE DELLO CHEF ALFREDO", "Fettuccine dello Chef Alfredo", "/pasta"),
            onMenu(homemadePastaItems, "CHEESE RAVIOLI", "Cheese Ravioli", "/pasta"),
        ],
    },
    {
        name: "Chicken and veal",
        text: "The classic sauces, and a grilled veal chop.",
        dishes: [
            onMenu(chickenItems, "POLLO PICCATA", "Pollo Piccata", "/pollo"),
            onMenu(chickenItems, "POLLO FRANCESE", "Pollo Francese", "/pollo"),
            onMenu(vealItems, "VEAL MARSALA", "Veal Marsala", "/pollo"),
            onMenu(vealItems, "COSTOLETTA DI VITELLO ROYALE", "Costoletta di Vitello Royale", "/pollo"),
        ],
    },
    {
        name: "Fish and the specials",
        text: "Whole fish, sea bass, lobster and Ossobucco.",
        dishes: [
            onMenu(specialsItems, "DOVER SOLE", "Dover Sole", "/specials"),
            onMenu(specialsItems, "CHILEAN SEA BASS PANEVINO", "Chilean Sea Bass Panevino", "/specials"),
            onMenu(specialsItems, "RAVIOLI WITH LOBSTER", "Ravioli with Lobster", "/specials"),
            onMenu(specialsItems, "OSSOBUCCO", "Ossobucco", "/specials"),
        ],
    },
];

// What to have ready for the call
const READY = [
    { title: "The date", text: `And the time you have in mind. The restaurant is open every day, ${HOURS_TEXT}.` },
    { title: "The number of guests", text: "A close count is enough to start with." },
    { title: "The occasion", text: "A birthday, a family celebration, a dinner with colleagues or friends." },
];

// From the gallery: celebrations at the restaurant
const PHOTOS = [
    "a7cc3d7e-6aae-4db8-98de-86677824e84f.jpeg",
    "b9f88da0-7bcc-49fc-b525-3e273a7fc0f0.jpeg",
    "cbbc7aa1-09e9-4cbe-8337-1ff6cdb42fb6.jpeg",
];

const H2 = "text-3xl md:text-4xl font-bold text-primary mb-6";
const H3 = "text-xl font-semibold text-gray-900";
const BODY = "text-lg text-secondary leading-relaxed";
const CARD = "rounded-xl border bg-white p-6 shadow-md";
const TEXT_LINK = "font-semibold text-primary underline underline-offset-4";

const callLink = (
    <a href={PHONE_HREF} data-cta="private_dining_page" className={TEXT_LINK}>
        {PHONE_DISPLAY}
    </a>
);

const hotelsText = HOTELS.map((hotel) => `${hotel.name} (${hotel.distance.toLowerCase()})`);

const QUESTIONS = [
    {
        question: "How do I book private dining?",
        answer: <>By phone, at {callLink}. Tell us the date, the number of guests and the occasion.</>,
    },
    {
        question: "When is the restaurant open?",
        answer: <>Every day of the week, {HOURS_TEXT}.</>,
    },
    {
        question: "What food do you serve?",
        answer: (
            <>
                <Link href="/northern-italian-cuisine" className={TEXT_LINK}>
                    Northern Italian cuisine
                </Link>
                , most of it made from scratch: homemade pasta, veal, chicken, fresh seafood and the chef&apos;s
                specials.
            </>
        ),
    },
    {
        question: "Can I see the menu before I call?",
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
    {
        question: "Where is Panevino?",
        answer: (
            <>
                At {ADDRESS_LINE}, in {PLAZA}.{" "}
                <Link href="/location" className={TEXT_LINK}>
                    Location, hours and directions
                </Link>
                .
            </>
        ),
    },
    {
        question: "Our guests are staying at a hotel. How far is it?",
        answer: (
            <>
                By car: {hotelsText.slice(0, -1).join(", ")} and {hotelsText[hotelsText.length - 1]}. Driving
                distances are approximate.
            </>
        ),
    },
    {
        question: "Is the restaurant wheelchair accessible?",
        answer: <>Yes. The entrance, the seating, the restroom and the parking lot are wheelchair accessible.</>,
    },
];

export default function PrivateDiningPage() {
    return (
        <>
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-playfair font-semibold text-center text-primary mb-6 tracking-tight">
                        Private Dining at Panevino
                    </h1>
                    <p className="text-lg md:text-xl text-[#4a4a4a] font-light italic max-w-3xl mx-auto text-center mb-12 leading-relaxed tracking-wide">
                        Birthdays, family celebrations and group dinners in North Naples, with homemade Northern
                        Italian food from a family-owned restaurant.
                    </p>

                    {/* What it is */}
                    <div className="mx-auto max-w-3xl">
                        <h2 className={H2}>Your celebration, our table</h2>
                        <p className={`${BODY} mb-4`}>
                            Panevino Ristorante offers private dining. The restaurant has been family-owned since early
                            1994, and most everything on the menu is made from scratch: homemade gnocchi, lasagna,
                            fettuccine and ravioli, veal and chicken dishes, and a fish of the day.
                        </p>
                        <p className={BODY}>
                            Every private dinner is arranged by phone. Call {callLink} and tell us what you are
                            planning.
                        </p>
                    </div>

                    {/* Celebrations, from the gallery */}
                    <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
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
                    <p className="mt-6 text-center text-base text-gray-600">
                        Celebrations at Panevino, from our{" "}
                        <Link href="/gallery" className={TEXT_LINK}>
                            photo gallery
                        </Link>
                        .
                    </p>

                    {/* How to ask */}
                    <div className="mt-16">
                        <h2 className={`${H2} text-center`}>Have this ready when you call</h2>
                        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
                            {READY.map((item, index) => (
                                <li key={item.title} className={CARD}>
                                    <p className="mb-1 text-base font-semibold text-primary">{index + 1}</p>
                                    <h3 className={`${H3} mb-3`}>{item.title}</h3>
                                    <p className="text-base leading-relaxed text-gray-600">{item.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>

                    {/* The menu */}
                    <div className="mt-16">
                        <h2 className={`${H2} text-center`}>What the kitchen serves</h2>
                        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
                            {COURSES.map((course) => (
                                <li key={course.name} className={`${CARD} flex flex-col`}>
                                    <h3 className={`${H3} mb-3`}>{course.name}</h3>
                                    <p className="mb-4 text-base leading-relaxed text-gray-600">{course.text}</p>
                                    <ul className="mt-auto space-y-1 text-base leading-relaxed">
                                        {course.dishes.map((dish) => (
                                            <li key={dish.name}>
                                                <Link href={dish.href} className={TEXT_LINK}>
                                                    {dish.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                        <p className={`${BODY} mx-auto mt-6 max-w-3xl text-center`}>
                            These are dishes from the menu we serve every evening. Ask which of them suit your group
                            when you call.
                        </p>
                    </div>

                    {/* Questions */}
                    <div className="mx-auto mt-16 max-w-3xl">
                        <h2 className={H2}>Good to know</h2>
                        <dl className="space-y-6">
                            {QUESTIONS.map((item) => (
                                <div key={item.question}>
                                    <dt className={`${H3} mb-1`}>{item.question}</dt>
                                    <dd className={BODY}>{item.answer}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            <ReserveBand cta="private_dining_page" title="Plan your private dinner" />
            <JsonLd data={breadcrumbJsonLd("Private Dining", "/private-dining")} />
        </>
    );
}
