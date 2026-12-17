import { MENU_GUIDES } from "@/data/menuGuides";

const H2 = "mb-6 text-2xl font-bold text-primary";
const BODY = "text-lg leading-relaxed text-secondary";
const TERM = "text-xl font-semibold text-gray-900";

// The written part of a menu page, under the dishes: what the section holds, what the Italian words
// on it mean, and the questions guests ask. Before this a menu page was a title, two lines and cards.
export default function MenuGuide({ page }) {
    const guide = MENU_GUIDES[page];
    return (
        <div className="mx-auto mt-16 max-w-3xl">
            <section>
                <h2 className={H2}>{guide.heading}</h2>
                <div className="space-y-4">
                    {guide.paragraphs.map((paragraph, index) => (
                        <p key={index} className={BODY}>
                            {paragraph}
                        </p>
                    ))}
                </div>
            </section>

            <section className="mt-12">
                <h2 className={H2}>The words on this menu</h2>
                <dl className="space-y-4">
                    {guide.words.map((word) => (
                        <div key={word.term} className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-[11rem_1fr]">
                            <dt className={TERM}>{word.term}</dt>
                            <dd className={BODY}>{word.meaning}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="mt-12">
                <h2 className={H2}>Good to know</h2>
                <dl className="space-y-6">
                    {guide.questions.map((item) => (
                        <div key={item.question}>
                            <dt className={`${TERM} mb-1`}>{item.question}</dt>
                            <dd className={BODY}>{item.answer}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </div>
    );
}
