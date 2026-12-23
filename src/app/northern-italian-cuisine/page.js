import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ReserveBand from "@/components/ReserveBand";
import { pageMetadata, articleJsonLd } from "@/lib/seo";
import { hotItems } from "@/data/antipasti";
import { saladItems } from "@/data/salad";
import { pastaItems, homemadePastaItems } from "@/data/pasta";
import { vealItems, parmigianaItems } from "@/data/pollo";
import { seafoodItems } from "@/data/seafood";
import { specialsItems } from "@/data/specials";

// What Northern Italian cooking is, how it differs from the south, and which dishes on the menu
// come from the north. People search these questions and the site had no page for them
// (17 Dec 2026). Dish descriptions and photos are read from the menu data, so they follow the menu.
const TITLE = "Northern Italian Cuisine: What It Is and How It Differs from Southern";
const DESCRIPTION =
    "What Northern Italian food is, how it differs from Southern Italian cooking, and the Northern classics on the menu at Panevino Ristorante in North Naples, FL.";
const PATH = "/northern-italian-cuisine";
const SHARE_IMAGE = "/images/menu/specials.jpg";

export const metadata = pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    image: SHARE_IMAGE,
    imageAlt: "Northern Italian cuisine at Panevino Ristorante in North Naples, FL",
});

// A dish as the menu has it. Throws when a dish leaves the menu, so this page is never out of date
// without someone noticing at the next build.
function fromMenu(items, title) {
    const item = items.find((entry) => entry.title === title);
    if (!item) throw new Error(`Northern Italian page: "${title}" is no longer on the menu`);
    return item;
}

const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const NORTHERN_DISHES = [
    { name: "Ossobucco", origin: "Milan, Lombardy", item: fromMenu(specialsItems, "OSSOBUCCO"), href: "/specials", menu: "Chef's specials" },
    { name: "Costoletta di Vitello Royale", origin: "Barolo wine of Piedmont", item: fromMenu(vealItems, "COSTOLETTA DI VITELLO ROYALE"), href: "/pollo", menu: "Veal menu" },
    { name: "Pasta Bolognese", origin: "Bologna, Emilia-Romagna", item: fromMenu(pastaItems, "PASTA MEAT SAUCE (BOLOGNESE)"), href: "/pasta", menu: "Pasta menu" },
    { name: "Lasagna alla Panevino", origin: "Emilia-Romagna", item: fromMenu(homemadePastaItems, "LASAGNA ALLA PANEVINO"), href: "/pasta", menu: "Pasta menu" },
    { name: "Gnocchi Pesto", origin: "Pesto of Genoa, Liguria", item: fromMenu(homemadePastaItems, "GNOCCHI PESTO"), href: "/pasta", menu: "Pasta menu" },
    { name: "Paglia e Fieno Trevisana", origin: "Radicchio of Treviso, Veneto", item: fromMenu(homemadePastaItems, "PAGLIA E FIENO TREVISANA"), href: "/pasta", menu: "Pasta menu" },
    { name: "Bresaola", origin: "Valtellina, Lombardy", item: fromMenu(saladItems, "BRESAOLA"), href: "/salad", menu: "Cold antipasti" },
    { name: "Carpaccio", origin: "Venice, Veneto", item: fromMenu(saladItems, "CARPACCIO"), href: "/salad", menu: "Cold antipasti" },
];

// Checked against the menu the same way, though only their names are shown.
const SOUTHERN_DISHES = [
    { name: "Gnocchi Sorrentino", note: "from Sorrento", item: fromMenu(homemadePastaItems, "GNOCCHI SORRENTINO"), href: "/pasta" },
    { name: "Spaghetti Puttanesca", note: "from Naples", item: fromMenu(pastaItems, "SPAGHETTI PUTTANESCA"), href: "/pasta" },
    { name: "Caprese", note: "from the island of Capri", item: fromMenu(saladItems, "CAPRESE"), href: "/salad" },
    { name: "Vongole Posillipo", note: "named for a seaside quarter of Naples", item: fromMenu(hotItems, "VONGOLE POSILLIPO"), href: "/antipasti" },
    { name: "Eggplant Parmigiana", note: "a classic of the south", item: fromMenu(parmigianaItems, "EGGPLANT PARMIGIANA"), href: "/pollo" },
];

// The regions of the north, each with the dishes on the menu that come from it (or use what it is
// known for). The dishes are checked against the menu like the cards above.
const dishLink = (items, title, name, href) => ({ name, href, item: fromMenu(items, title) });

const REGIONS = [
    {
        name: "Piedmont",
        text: "The northwest corner, under the French and Swiss Alps. Known for the red wines Barolo and Barbaresco, white truffles from Alba, hazelnuts and beef, and for braising meat slowly in wine.",
        dishes: [
            dishLink(specialsItems, "OSSOBUCCO", "Ossobucco", "/specials"),
            dishLink(vealItems, "COSTOLETTA DI VITELLO ROYALE", "Costoletta di Vitello Royale", "/pollo"),
        ],
    },
    {
        name: "Lombardy",
        text: "Milan and the lakes. The home of osso buco, saffron risotto and breaded veal cutlets, of bresaola from the Valtellina valley, and of the cheeses Gorgonzola and Grana Padano.",
        dishes: [
            dishLink(saladItems, "BRESAOLA", "Bresaola", "/salad"),
            dishLink(specialsItems, "VEAL CHOP CAPRICIOZA", "Veal Chop Capricioza", "/specials"),
        ],
    },
    {
        name: "Veneto",
        text: "Venice and its mainland. Carpaccio was created in Venice in 1950, the red radicchio comes from Treviso, and the hills north of the city give Italy its Prosecco.",
        dishes: [
            dishLink(saladItems, "CARPACCIO", "Carpaccio", "/salad"),
            dishLink(homemadePastaItems, "PAGLIA E FIENO TREVISANA", "Paglia e Fieno Trevisana", "/pasta"),
        ],
    },
    {
        name: "Liguria",
        text: "A narrow coast around Genoa. Its gift to the world is pesto: basil, pine nuts, garlic, cheese and olive oil, crushed together. Focaccia comes from here too.",
        dishes: [
            dishLink(homemadePastaItems, "GNOCCHI PESTO", "Gnocchi Pesto", "/pasta"),
            dishLink(vealItems, "VEAL GENOVESE", "Veal Genovese", "/pollo"),
        ],
    },
    {
        name: "Emilia-Romagna",
        text: "Bologna, Parma and Modena. Bologna is nicknamed la grassa, the fat one, for its cooking: fresh egg pasta, meat ragù and lasagna. Parmigiano Reggiano, Parma ham and balsamic vinegar come from here.",
        dishes: [
            dishLink(pastaItems, "PASTA MEAT SAUCE (BOLOGNESE)", "Pasta Bolognese", "/pasta"),
            dishLink(homemadePastaItems, "LASAGNA ALLA PANEVINO", "Lasagna alla Panevino", "/pasta"),
        ],
    },
    {
        name: "Friuli Venezia Giulia",
        text: "The far northeast, on the borders with Austria and Slovenia. Known for San Daniele prosciutto, air-cured in the hills, and for crisp white wines.",
        dishes: [dishLink(saladItems, "PROSCIUTTO E MELONE", "Prosciutto e Melone", "/salad")],
    },
];

// The order of an Italian dinner, and where each course is on the menu.
const COURSES = [
    {
        name: "Antipasto",
        meaning: "Before the meal",
        text: "Something small to open the appetite: cured meats, seafood, vegetables, bruschetta.",
        links: [
            { name: "Antipasti", href: "/antipasti" },
            { name: "Cold antipasti", href: "/salad" },
        ],
    },
    {
        name: "Primo",
        meaning: "First course",
        text: "Pasta, and in the north often rice or soup. In Italy it is a course of its own, not a side dish.",
        links: [{ name: "Pasta", href: "/pasta" }],
    },
    {
        name: "Secondo",
        meaning: "Second course",
        text: "The main dish of meat or fish: veal, chicken, a whole fish, a chop.",
        links: [
            { name: "Chicken and veal", href: "/pollo" },
            { name: "Seafood", href: "/seafood" },
            { name: "Chef's specials", href: "/specials" },
        ],
    },
    {
        name: "Insalata",
        meaning: "Salad",
        text: "Greens, served beside the main dish or after it, dressed simply with oil and vinegar.",
        links: [{ name: "Salads", href: "/salad" }],
    },
];

// The spicy dishes on the menu, named in an answer below; checked against the menu.
const SPICY = [
    dishLink(pastaItems, "PENNE ALL'ARRABBIATA", "Penne all'Arrabbiata", "/pasta"),
    dishLink(hotItems, "COZZE ALL'ARRABBIATA", "Cozze all'Arrabbiata", "/antipasti"),
    dishLink(seafoodItems, "SHRIMP ALL'ARRABBIATA", "Shrimp all'Arrabbiata", "/seafood"),
];
const BOLOGNESE = dishLink(pastaItems, "PASTA MEAT SAUCE (BOLOGNESE)", "Pasta Bolognese", "/pasta");
const MARINARA = dishLink(pastaItems, "SPAGHETTI MARINARA", "Spaghetti Marinara", "/pasta");

const COMPARISON = [
    { topic: "Cooking fat", north: "Butter and cream, with olive oil", south: "Olive oil" },
    { topic: "Staples", north: "Rice, polenta and fresh egg pasta", south: "Dried durum wheat pasta, bread and pizza" },
    { topic: "Sauces", north: "Meat ragù, butter, cream and wine", south: "Tomato, garlic, olives, capers and chili" },
    { topic: "Meat and fish", north: "Veal, beef and cured meats", south: "Seafood, lamb and pork" },
    { topic: "Cheese", north: "Parmigiano Reggiano, Grana Padano, Gorgonzola", south: "Mozzarella, ricotta, pecorino" },
    { topic: "Known for", north: "Osso buco, lasagna, pesto, carpaccio", south: "Pizza, spaghetti with clams, caprese, parmigiana" },
];

const H2 = "text-3xl md:text-4xl font-bold text-primary mb-6";
const BODY = "text-lg text-secondary leading-relaxed";
const TEXT_LINK = "font-semibold text-primary underline underline-offset-4";
const CELL = "border-b border-gray-200 p-3 align-top text-base text-secondary sm:p-4 sm:text-lg";
const H3 = "text-xl font-semibold text-gray-900";
const CARD = "rounded-xl border bg-white p-6 shadow-md";

// "A, B and C" as links
function DishLinks({ dishes }) {
    return dishes.map((dish, index) => (
        <span key={dish.name}>
            {index > 0 && (index === dishes.length - 1 ? " and " : ", ")}
            <Link href={dish.href} className={TEXT_LINK}>
                {dish.name}
            </Link>
        </span>
    ));
}

export default function NorthernItalianCuisinePage() {
    return (
        <>
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-playfair font-semibold text-center text-primary mb-6 tracking-tight">
                        Northern Italian Cuisine
                    </h1>
                    <p className="text-lg md:text-xl text-[#4a4a4a] font-light italic max-w-3xl mx-auto text-center mb-12 leading-relaxed tracking-wide">
                        What makes the cooking of Italy&apos;s north its own, how it differs from the south, and where
                        to taste it in Naples, Florida.
                    </p>

                    {/* What it is */}
                    <div className="mx-auto max-w-3xl">
                        <h2 className={H2}>What is Northern Italian food?</h2>
                        <p className={`${BODY} mb-4`}>
                            Northern Italian food is the cooking of Italy&apos;s northern regions, from the Alps down
                            across the Po Valley to the Ligurian coast: Piedmont, Lombardy, Veneto, Liguria and
                            Emilia-Romagna among them. The land is cooler and greener than the south, with pasture for
                            cattle and fields of rice and corn, and the kitchen follows. Butter and cream are used
                            alongside olive oil, rice and polenta share the table with pasta, and veal, beef and cured
                            meats take the center of the plate.
                        </p>
                        <p className={BODY}>
                            Pasta in the north is most often fresh and made with eggs: fettuccine, pappardelle,
                            lasagna, and filled shapes such as ravioli. Sauces are slow and rich: meat ragù, cream,
                            mushrooms, wine. The cheeses are aged and firm, like Parmigiano Reggiano and Grana Padano,
                            and the red wines, Barolo first among them, go into the pot as well as the glass.
                        </p>
                    </div>

                    {/* North and south side by side */}
                    <div className="mx-auto mt-16 max-w-3xl">
                        <h2 className={H2}>Northern and Southern Italian food: the difference</h2>
                        <p className={`${BODY} mb-6`}>
                            The south is warmer and closer to the sea, so its cooking leans on olive oil, tomatoes,
                            dried pasta and seafood. Neither is better. They are two kitchens of one country, and a
                            good Italian menu has room for both.
                        </p>
                        <table className="w-full table-fixed border-t border-gray-200 text-left">
                            <thead>
                                <tr>
                                    <th scope="col" className={`${CELL} w-[26%] font-semibold text-gray-900`}>
                                        <span className="sr-only">What</span>
                                    </th>
                                    <th scope="col" className={`${CELL} font-semibold text-primary`}>Northern Italy</th>
                                    <th scope="col" className={`${CELL} font-semibold text-primary`}>Southern Italy</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARISON.map((row) => (
                                    <tr key={row.topic}>
                                        <th scope="row" className={`${CELL} font-semibold text-gray-900`}>{row.topic}</th>
                                        <td className={CELL}>{row.north}</td>
                                        <td className={CELL}>{row.south}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Region by region */}
                    <div className="mt-16">
                        <h2 className={`${H2} text-center`}>The regions of Northern Italy</h2>
                        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                            {REGIONS.map((region) => (
                                <li key={region.name} className={`${CARD} flex flex-col`}>
                                    <h3 className={`${H3} mb-3`}>{region.name}</h3>
                                    <p className="mb-4 text-base leading-relaxed text-gray-600">{region.text}</p>
                                    <p className="mt-auto text-base leading-relaxed text-secondary">
                                        On our menu: <DishLinks dishes={region.dishes} />
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* The northern dishes on the menu */}
                    <div className="mt-16">
                        <h2 className={`${H2} text-center`}>Northern Italian dishes on our menu</h2>
                        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
                            {NORTHERN_DISHES.map((dish) => (
                                <li key={dish.name} className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-md">
                                    <Image
                                        src={dish.item.image}
                                        alt={`${dish.name} at Panevino Ristorante`}
                                        width={400}
                                        height={300}
                                        className="h-60 w-full object-cover"
                                    />
                                    <div className="flex flex-1 flex-col p-6">
                                        <h3 className="text-xl font-semibold text-gray-900 mb-1">{dish.name}</h3>
                                        <p className="text-base font-semibold text-primary mb-3">{dish.origin}</p>
                                        <p className="text-base text-gray-600 leading-relaxed mb-4">
                                            {sentence(dish.item.description)}
                                        </p>
                                        <Link href={dish.href} className={`${TEXT_LINK} mt-auto text-base`}>
                                            {dish.menu}
                                        </Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Course by course */}
                    <div className="mt-16">
                        <h2 className={`${H2} text-center`}>How an Italian dinner is ordered</h2>
                        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
                            {COURSES.map((course, index) => (
                                <li key={course.name} className={`${CARD} flex flex-col`}>
                                    <p className="mb-1 text-base font-semibold text-primary">
                                        {index + 1}. {course.meaning}
                                    </p>
                                    <h3 className={`${H3} mb-3`}>{course.name}</h3>
                                    <p className="mb-4 text-base leading-relaxed text-gray-600">{course.text}</p>
                                    <p className="mt-auto text-base leading-relaxed text-secondary">
                                        <DishLinks dishes={course.links} />
                                    </p>
                                </li>
                            ))}
                        </ol>
                        <p className={`${BODY} mx-auto mt-6 max-w-3xl text-center`}>
                            There is no need to order every course. An antipasto to share and one main dish make a
                            full dinner.
                        </p>
                    </div>

                    {/* And the south */}
                    <div className="mx-auto mt-16 max-w-3xl">
                        <h2 className={H2}>The south is on the table too</h2>
                        <p className={`${BODY} mb-4`}>
                            Panevino is a Northern Italian restaurant, and the menu also carries classics of the
                            south:{" "}
                            {SOUTHERN_DISHES.map((dish, index) => (
                                <span key={dish.name}>
                                    <Link href={dish.href} className={TEXT_LINK}>
                                        {dish.name}
                                    </Link>{" "}
                                    ({dish.note}){index < SOUTHERN_DISHES.length - 2 ? ", " : index === SOUTHERN_DISHES.length - 2 ? " and " : "."}
                                </span>
                            ))}
                        </p>
                        <p className={BODY}>
                            Panevino has cooked Northern Italian food on Tamiami Trail North in North Naples since 1994.{" "}
                            <Link href="/location" className={TEXT_LINK}>
                                See where to find us
                            </Link>
                            .
                        </p>
                    </div>

                    {/* Common questions */}
                    <div className="mx-auto mt-16 max-w-3xl">
                        <h2 className={H2}>Questions about Northern Italian food</h2>
                        <dl className="space-y-6">
                            <div>
                                <dt className={`${H3} mb-1`}>Is Northern Italian food spicy?</dt>
                                <dd className={BODY}>
                                    Rarely. The north seasons with herbs, butter, wine and cheese, and chili heat
                                    belongs more to the south. On our menu the spicy dishes say so:{" "}
                                    <DishLinks dishes={SPICY} />.
                                </dd>
                            </div>
                            <div>
                                <dt className={`${H3} mb-1`}>Is pasta Northern or Southern Italian?</dt>
                                <dd className={BODY}>
                                    Both. The north is known for fresh pasta made with eggs, rolled thin and often
                                    filled. The south is known for dried pasta made from durum wheat and water, such
                                    as spaghetti and penne.
                                </dd>
                            </div>
                            <div>
                                <dt className={`${H3} mb-1`}>Does Northern Italian cooking use tomato sauce?</dt>
                                <dd className={BODY}>
                                    Yes, but less of it. Tomato is one ingredient among several in a northern sauce,
                                    where in the south it is often the sauce itself.
                                </dd>
                            </div>
                            <div>
                                <dt className={`${H3} mb-1`}>What is the difference between Bolognese and marinara?</dt>
                                <dd className={BODY}>
                                    Bolognese is a slow-cooked meat sauce from Bologna, in the north. Marinara is a
                                    quick sauce of tomato, garlic and herbs from the south. Both are on our pasta
                                    menu: <DishLinks dishes={[BOLOGNESE, MARINARA]} />.
                                </dd>
                            </div>
                            <div>
                                <dt className={`${H3} mb-1`}>What does Panevino mean?</dt>
                                <dd className={BODY}>Bread and wine: pane e vino, the two things on every Italian table.</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            <ReserveBand cta="cuisine_page" title="Taste it in North Naples" />
            <JsonLd
                data={articleJsonLd({
                    headline: TITLE,
                    description: DESCRIPTION,
                    path: PATH,
                    image: SHARE_IMAGE,
                    breadcrumbName: "Northern Italian Cuisine",
                })}
            />
        </>
    );
}
