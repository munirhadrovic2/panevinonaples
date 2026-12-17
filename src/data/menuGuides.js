import Link from "next/link";
import { hotItems } from "@/data/antipasti";
import { saladItems } from "@/data/salad";
import { pastaItems, homemadePastaItems } from "@/data/pasta";
import { chickenItems, vealItems, parmigianaItems } from "@/data/pollo";
import { seafoodItems } from "@/data/seafood";
import { specialsItems } from "@/data/specials";
import { PHONE_DISPLAY, PHONE_HREF } from "@/data/visit";

// The written guide under each menu page (shown by components/MenuGuide.js).
// Everything said about a dish comes from its description in the menu data. Every dish named here is
// listed in MENTIONS and checked against the menu, so the build stops if one leaves the menu or is
// renamed, and the text gets corrected with it.
const MENTIONS = [
    [hotItems, ["CALAMARI FRITTI", "EGGPLANT ROLLATINI", "COZZE ALLI ARABIATA", "COZZE LUCIANO", "VONGOLE LUCIANO", "CLAMS CASINO", "PORTOBELLO ROASTED PEPPERS", "VONGOLE POSILIPO", "MEAT BALLS MARINARA (2 PIECES)"]],
    [saladItems, ["CESAR", "PANEVINO SALAD", "SPINACH SALAD", "RUGHETTA SALAD", "BURATTA SALAD", "BRUSCHETTA POMODORO", "BRESAOLA", "PROSCIUTTO MELON", "CARPACCIO", "CAPRESE"]],
    [pastaItems, ["SPAGHETTI WITH OLIVE OIL", "PENNE ALLA ARABIJATA", "SPAGHETTI MARINARA", "PENNE ALLA VODKA", "SPAGHETTI CARBONARA", "SPAGHETTI PUTTANESCA", "PENNE PANEVINO", "LINGUINE WHITE CLAM SAUCE", "LINGUINE RED CLAM SAUCE", "RIGATONI AMATRICIANA", "PASTA MEAT SAUCE (BOLOGNESE)", "CAPELLINI PRIMAVERA", "RIGATONI DELLA NONA"]],
    [homemadePastaItems, ["GNOCCHI SORRENTINO", "GNOCCHI PESTO", "FETTUCCINE DI CHEF ALFREDO", "PAGLIA AND FIENO TREVISA", "PAPPARDELLE E FUNGI", "LASAGNA ALLA PANEVINO", "CHEESE RAVIOLI"]],
    [chickenItems, ["POLLO PAILLARD", "POLLO PICCATA", "POLLO PANEVINO", "POLLO MARSALA", "POLLO SORRENTINO", "POLLO FRANCESE", "POLLO CACCIATORE", "POLLO SCARPARIELLO"]],
    [vealItems, ["VEAL PICCATA", "VEAL MARSALA", "VEAL QUATRO STELA", "VEAL CHAMPAGNE", "VEAL SALTIMBOCA", "VEAL FRANCESE", "COSTOLETTA DI VITELO ROYALE", "VEAL SORENTINO"]],
    [parmigianaItems, ["EGGPLANT PARMIGIANA", "POLLO PARMIGIANA", "VEAL PARMIGIANA", "SHRIMP PARMIGIANA"]],
    [seafoodItems, ["SHRIMP SCAMPI", "SHRIMP ARRABIATA", "LINGUINE CON CALAMARI", "LINGUINE POSITATO", "FISH OF THE DAY"]],
    [specialsItems, ["CHILEAN SEA BASS FANTASIA", "CHILEAN SEA BASS GARLIC AND OIL", "CHILEAN SEA BASS PANEVINO", "STUFFED EGGPLANT", "OSSOBUCCO", "FISH FRANCESE", "FISH LIVORNESE", "DOVER SOLE", "RAVIOLI WITH LOBSTER", "SALMON OREGANATA (LIMITED AVAILABILITY)", "VEAL CHOP CAPRICIOZA", "VEAL CHOP CONTANDINA (LIMITED AVAILABILITY)", "LOBSTER TAIL MARECHIARA (LIMITED AVAILABILITY)", "BRONZINO", "VEAL CHOP PANEVINO"]],
];
for (const [items, titles] of MENTIONS) {
    for (const title of titles) {
        if (!items.some((item) => item.title === title)) {
            throw new Error(`"${title}" is named in a menu guide but is no longer on the menu (src/data/menuGuides.js)`);
        }
    }
}

const TEXT_LINK = "font-semibold text-primary underline underline-offset-4";
const to = (href, text) => (
    <Link href={href} className={TEXT_LINK}>
        {text}
    </Link>
);
const call = (cta) => (
    <a href={PHONE_HREF} data-cta={cta} className={TEXT_LINK}>
        {PHONE_DISPLAY}
    </a>
);
const ALLERGY = "If you have an allergy or a dietary need, tell your server when you order.";

export const MENU_GUIDES = {
    antipasti: {
        heading: "About our antipasti",
        paragraphs: [
            <>
                Antipasto means &quot;before the meal&quot;: a small plate that opens the dinner. These are our hot
                starters, and most of them come from the sea: Calamari Fritti, mussels two ways and clams three ways.
            </>,
            <>
                The mussels come spicy, in a marinara with heat (Cozze alli Arabiata), or Luciano, in white wine,
                garlic and extra-virgin olive oil. The clams come Luciano too, Posilipo in a light marinara, or Casino,
                with Italian bacon in a lemon and white wine sauce.
            </>,
            <>
                From the garden there is Eggplant Rollatini, stuffed with ricotta, spinach and sun-dried tomato under
                melted provolone and pink sauce, and grilled portobello with roasted peppers and balsamic vinaigrette.
                Meatballs in marinara come two to a plate.
            </>,
            <>
                The cold starters, Carpaccio, Bresaola, Prosciutto Melon, Caprese and Bruschetta, are on the{" "}
                {to("/salad", "Salad and Cold Antipasti")} page.
            </>,
        ],
        words: [
            { term: "Antipasto", meaning: "Before the meal. The plural is antipasti." },
            { term: "Cozze", meaning: "Mussels." },
            { term: "Vongole", meaning: "Clams." },
            { term: "Fritti", meaning: "Fried." },
            { term: "Arrabbiata", meaning: "Angry: a tomato sauce made spicy with chili. Our menu spells it Arabiata." },
            { term: "Rollatini", meaning: "Thin slices rolled around a filling, then baked." },
            { term: "Posillipo", meaning: "A seaside quarter of Naples in Italy. On our menu: clams in a light marinara." },
        ],
        questions: [
            {
                question: "Which starter is spicy?",
                answer: <>Cozze alli Arabiata: fresh mussels in a spicy marinara sauce.</>,
            },
            {
                question: "Which starters list no meat or fish?",
                answer: <>Two: Eggplant Rollatini and Portobello Roasted Peppers. {ALLERGY}</>,
            },
            {
                question: "Where are the salads and the cold starters?",
                answer: (
                    <>
                        On the {to("/salad", "Salad and Cold Antipasti")} page, with the Carpaccio, the Bresaola and the
                        Caprese.
                    </>
                ),
            },
        ],
    },

    salad: {
        heading: "About our salads and cold antipasti",
        paragraphs: [
            <>
                This part of the menu holds two things: the salads and the cold antipasti. The salads run from a
                traditional Caesar to the house Panevino Salad of tomato, arugula, endive and radicchio. The Spinach
                Salad comes with mushrooms and bacon, the Rughetta is arugula with tomatoes and shaved Parmigiano, and
                the Buratta Salad sets the cheese on cherry tomatoes with a vinaigrette glaze.
            </>,
            <>
                The cold antipasti are Italian classics. Carpaccio is raw filet mignon sliced thin, served with arugula
                and shaved cheese, and Bresaola is cured beef served the same way. Prosciutto comes over fresh, ripe
                melon. Bruschetta Pomodoro is toasted bread under chopped tomato and basil, and the Caprese is made
                with homemade fresh mozzarella, tomatoes and roasted peppers.
            </>,
            <>
                Carpaccio and Bresaola both come from the north of Italy. Read where, and what else on the menu does,
                on our page about {to("/northern-italian-cuisine", "Northern Italian cuisine")}. The hot starters are
                on the {to("/antipasti", "Antipasti")} page.
            </>,
        ],
        words: [
            { term: "Rughetta", meaning: "The Roman word for arugula." },
            { term: "Radicchio", meaning: "A red-leaved chicory with a light bitterness." },
            { term: "Burrata", meaning: "A fresh cheese: a shell of mozzarella with a soft, creamy center. Our menu spells it Buratta." },
            { term: "Bresaola", meaning: "Beef that is salted and cured, then sliced paper-thin. A specialty of Lombardy." },
            { term: "Carpaccio", meaning: "Raw beef sliced very thin, first served in Venice in 1950." },
            { term: "Prosciutto", meaning: "Dry-cured Italian ham." },
            { term: "Caprese", meaning: "In the style of Capri: mozzarella and tomato." },
            { term: "Bruschetta", meaning: "Toasted bread with a topping. Pomodoro means tomato." },
        ],
        questions: [
            {
                question: "Is the Carpaccio raw?",
                answer: <>Yes. It is thin sliced raw filet mignon with arugula and shaved cheese.</>,
            },
            {
                question: "Is the mozzarella homemade?",
                answer: <>The Caprese is made with homemade fresh mozzarella.</>,
            },
            {
                question: "Can I add cheese to a salad?",
                answer: <>Feta cheese can be added to the Panevino Salad and to the Bruschetta Pomodoro.</>,
            },
        ],
    },

    pasta: {
        heading: "About our pasta",
        paragraphs: [
            <>
                The pasta menu is in two parts. The first is pasta with the classic sauces: olive oil and garlic,
                marinara, vodka, carbonara, puttanesca, amatriciana, Bolognese and the clam sauces, red or white. The
                second is the homemade pasta: gnocchi, fettuccine, pappardelle, ravioli and lasagna.
            </>,
            <>
                From the north of Italy come the Bolognese, a homemade meat sauce of veal with mushrooms and a touch of
                cream, the Lasagna alla Panevino, the Gnocchi Pesto, and Paglia and Fieno Trevisa with radicchio, peas,
                prosciutto and a light cream sauce. From the south come Gnocchi Sorrentino with tomato and fresh
                mozzarella, Spaghetti Puttanesca, and Rigatoni della Nona with eggplant, fresh mozzarella and basil.
                Our page on {to("/northern-italian-cuisine", "Northern Italian cuisine")} explains the difference.
            </>,
            <>
                Shrimp can be added to the Capellini Primavera, and shrimp or chicken to the Fettuccine di Chef
                Alfredo. There is more pasta with shellfish on the {to("/seafood", "Seafood")} page, and Ravioli with
                Lobster among the {to("/specials", "chef's specials")}.
            </>,
        ],
        words: [
            { term: "Arrabbiata", meaning: "Angry: a tomato sauce made spicy with chili. Our menu spells it Arabijata." },
            { term: "Puttanesca", meaning: "On our menu: chopped anchovy filets, olives and basil in a light tomato sauce." },
            { term: "Carbonara", meaning: "On our menu: a light cream sauce with onions and Italian bacon." },
            { term: "Amatriciana", meaning: "Named after the town of Amatrice. On our menu: Italian bacon, onion and a light marinara." },
            { term: "Primavera", meaning: "Spring: pasta with mixed vegetables." },
            { term: "Paglia e fieno", meaning: "Straw and hay, the name of a fettuccine dish." },
            { term: "Gnocchi", meaning: "Small, soft dumplings, served like pasta." },
            { term: "Pappardelle", meaning: "Broad ribbons of pasta. Funghi means mushrooms." },
            { term: "Capellini", meaning: "Little hairs: the thinnest strands of pasta." },
            { term: "Sorrentino", meaning: "In the style of Sorrento: tomato and fresh mozzarella." },
        ],
        questions: [
            {
                question: "Which pastas are homemade?",
                answer: (
                    <>
                        Every dish under Homemade Pasta, from the gnocchi and the fettuccine to the lasagna and the
                        cheese ravioli.
                    </>
                ),
            },
            {
                question: "Is there a spicy pasta?",
                answer: <>Yes, Penne alla Arabijata, in a spicy marinara sauce.</>,
            },
            {
                question: "Which pastas list no meat or fish?",
                answer: (
                    <>
                        Among others: Spaghetti Marinara, Penne alla Vodka, Penne Panevino, Rigatoni della Nona,
                        Gnocchi Sorrentino, Gnocchi Pesto, Pappardelle e Fungi and Cheese Ravioli. {ALLERGY}
                    </>
                ),
            },
            {
                question: "Can I add shrimp or chicken?",
                answer: (
                    <>
                        The menu offers shrimp with the Capellini Primavera, and shrimp or chicken with the Fettuccine
                        di Chef Alfredo.
                    </>
                ),
            },
        ],
    },

    pollo: {
        heading: "About our chicken, veal and parmigiana",
        paragraphs: [
            <>
                These are the main courses of chicken and veal. Most begin as scaloppine, thin slices that are sautéed,
                and take their name from the sauce: Piccata with white wine, lemon and capers, Marsala with mushrooms
                and Marsala wine, Francese dipped in egg and sautéed in a lemon and white wine sauce. Each of the three
                comes as chicken or as veal, and so does Sorrentino, topped with prosciutto, eggplant and mozzarella.
            </>,
            <>
                Then there are the dishes of the house. Pollo Panevino adds artichoke and mushrooms to a Marsala wine
                sauce. Veal Quatro Stela brings asparagus, artichokes, bell peppers and mushrooms. Veal Champagne pairs
                veal with shrimp and sun-dried tomato in a Champagne sauce, and Veal Saltimboca comes with mushrooms,
                prosciutto and spinach. The Costoletta di Vitelo Royale is a grilled veal chop with asparagus,
                mushrooms and a Barolo wine sauce.
            </>,
            <>
                Parmigiana means breaded, covered with tomato sauce and melted mozzarella, and served with pasta. It
                comes as eggplant, chicken, veal or shrimp. More veal chops, and the Ossobucco, are among the{" "}
                {to("/specials", "chef's specials")}.
            </>,
        ],
        words: [
            { term: "Pollo", meaning: "Chicken. Vitello is veal." },
            { term: "Scaloppine", meaning: "Thin slices of meat, cooked quickly in a pan." },
            { term: "Piccata", meaning: "A sauce of white wine, lemon and capers." },
            { term: "Marsala", meaning: "A fortified wine from Sicily, cooked into a sauce with mushrooms." },
            { term: "Francese", meaning: "Dipped in egg, then sautéed in a lemon and white wine sauce." },
            { term: "Saltimbocca", meaning: "Jumps in the mouth: veal cooked with prosciutto." },
            { term: "Paillard", meaning: "Meat pounded thin and grilled." },
            { term: "Cacciatore", meaning: "Hunter's style. On our menu: mushrooms, peppers, onions and a light tomato sauce." },
            { term: "Scarpariello", meaning: "Shoemaker's style. On our menu: potato, sausage and garlic in a white wine and lemon sauce." },
            { term: "Costoletta", meaning: "A chop." },
            { term: "Barolo", meaning: "A red wine from Piedmont, in the north of Italy." },
        ],
        questions: [
            {
                question: "Which dishes come with pasta?",
                answer: (
                    <>
                        The Parmigiana dishes are served with pasta, and Pollo Cacciatore and Pollo Scarpariello are
                        served over pasta.
                    </>
                ),
            },
            {
                question: "Is anything grilled?",
                answer: (
                    <>
                        Pollo Paillard is grilled chicken topped with tricolor salad, and the Costoletta di Vitelo
                        Royale is a grilled veal chop.
                    </>
                ),
            },
            {
                question: "Is there a dish without meat?",
                answer: <>The Eggplant Parmigiana, served with pasta marinara. {ALLERGY}</>,
            },
        ],
    },

    seafood: {
        heading: "About our seafood",
        paragraphs: [
            <>
                The seafood section is short: four linguine dishes and the fish of the day. Shrimp Scampi is linguine
                with shrimp in a garlic and white wine sauce. Shrimp Arrabiata brings the heat of a spicy marinara.
                Linguine con Calamari comes in marinara, and Linguine Positato carries clams, mussels, shrimp and
                calamari in a light tomato sauce.
            </>,
            <>
                The Fish of the Day changes, and it is sold at market price. Ask what it is when you call to reserve,
                or at the table.
            </>,
            <>
                There is more from the sea across the menu. Mussels, clams and fried calamari are among the{" "}
                {to("/antipasti", "antipasti")}. Linguine with red or white clam sauce is on the{" "}
                {to("/pasta", "pasta menu")}, and Shrimp Parmigiana is with the{" "}
                {to("/pollo", "parmigiana dishes")}. The {to("/specials", "chef's specials")} add Chilean sea bass,
                Dover sole, bronzino, salmon and lobster.
            </>,
        ],
        words: [
            { term: "Scampi", meaning: "On an Italian menu in America: shrimp cooked with garlic and white wine." },
            { term: "Arrabbiata", meaning: "Angry: a tomato sauce made spicy with chili. Our menu spells it Arrabiata." },
            { term: "Calamari", meaning: "Squid." },
            { term: "Linguine", meaning: "Little tongues: long, flat strands of pasta." },
            { term: "Market price", meaning: "The price follows what the fish costs that day, so the menu gives no figure." },
        ],
        questions: [
            {
                question: "What is the fish of the day?",
                answer: <>It changes. Call {call("menu_page")} to ask, or ask your server.</>,
            },
            {
                question: "Which seafood dish is spicy?",
                answer: <>Shrimp Arrabiata: linguine topped with shrimp and a spicy marinara sauce.</>,
            },
            {
                question: "Is there a whole fish?",
                answer: (
                    <>
                        Among the {to("/specials", "chef's specials")}: the Dover Sole is a whole fish, broiled and
                        deboned at the table.
                    </>
                ),
            },
        ],
    },

    specials: {
        heading: "About the chef's specials",
        paragraphs: [
            <>
                The chef&apos;s specials stand beside the regular menu, and most of them are fish, veal chops and
                lobster. Chilean sea bass comes three ways: Fantasia, sautéed with sun-dried tomato and capers in a
                white wine and lemon sauce, Garlic and Oil, grilled and served with spaghetti, and Panevino, on a bed
                of spinach with sun-dried tomato and artichokes.
            </>,
            <>
                The Dover Sole is a whole fish, broiled, deboned at the table and served with sliced potatoes. The
                Bronzino is butterflied and grilled plain, with chopped garlic, lemon juice and virgin olive oil. Fish
                Francese is egg-battered and pan-fried, and Fish Livornese is broiled and topped with capers, olives
                and onions in a light marinara.
            </>,
            <>
                The Ossobucco, a veal shank with homemade gnocchi in a Barolo wine sauce with mushrooms, is one of the
                most northern dishes we serve. Read why on our page about{" "}
                {to("/northern-italian-cuisine", "Northern Italian cuisine")}. There are three veal chops: Capricioza,
                breaded under a tricolor salad, Contandina, grilled with potatoes, onions, mushrooms and bell peppers,
                and Panevino, with asparagus, melted mozzarella and Grana Padano.
            </>,
            <>
                Lobster comes two ways: the Lobster Tail Marechiara, with clams, mussels, shrimp and linguine in a
                light marinara, and Ravioli with Lobster, homemade cheese ravioli in a pink sauce with chunks of
                lobster meat.
            </>,
        ],
        words: [
            { term: "Ossobuco", meaning: "Bone with a hole: veal shank, cooked slowly. Our menu spells it Ossobucco." },
            { term: "Barolo", meaning: "A red wine from Piedmont, in the north of Italy." },
            { term: "Francese", meaning: "Battered in egg, pan-fried, then sautéed in a lemon and white wine sauce." },
            { term: "Livornese", meaning: "In the style of Livorno, a port in Tuscany. On our menu: capers, olives and onions in a light marinara." },
            { term: "Oreganata", meaning: "Topped with bread crumbs." },
            { term: "Branzino", meaning: "Mediterranean sea bass. Our menu spells it Bronzino." },
            { term: "Marechiaro", meaning: "Clear sea, a fishing quarter of Naples in Italy. On our menu: shellfish and linguine in a light marinara." },
            { term: "Grana Padano", meaning: "A hard, aged cheese from the north of Italy." },
        ],
        questions: [
            {
                question: "Are the specials served every night?",
                answer: (
                    <>
                        Three are marked limited availability: Salmon Oreganata, Veal Chop Contandina and Lobster Tail
                        Marechiara. Call {call("menu_page")} to ask about tonight.
                    </>
                ),
            },
            {
                question: "Which fish is served whole?",
                answer: <>The Dover Sole. It is broiled whole and deboned at the table.</>,
            },
            {
                question: "Is there a special without meat or fish?",
                answer: (
                    <>
                        The Stuffed Eggplant lists none: ricotta cheese, spinach, sun-dried tomato, parmigiana and
                        provolone, topped with pink sauce. {ALLERGY}
                    </>
                ),
            },
        ],
    },
};
