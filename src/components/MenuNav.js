import Link from "next/link";
import { MENU_LINKS } from "@/data/menuLinks";
import { PHONE_DISPLAY, PHONE_HREF, HOURS_LABEL } from "@/data/visit";

const PILL =
    "inline-block rounded-md border border-gray-300 bg-white px-4 py-3 text-base font-semibold text-gray-800 transition-colors duration-300 hover:border-primary hover:text-primary";
const TEXT_LINK = "font-semibold text-primary underline underline-offset-4";

// Closes every menu page: the other menu pages, the printable menu, and how to reserve.
// Before this a menu page linked nowhere but the header.
export default function MenuNav({ current }) {
    return (
        <nav aria-labelledby="menu-nav-title" className="mt-16 border-t border-gray-200 pt-12 text-center">
            <h2 id="menu-nav-title" className="mb-6 text-2xl font-bold text-primary">
                More of the menu
            </h2>
            <ul className="flex flex-wrap justify-center gap-3">
                {MENU_LINKS.filter((link) => link.href !== current).map((link) => (
                    <li key={link.href}>
                        <Link href={link.href} className={PILL}>
                            {link.name}
                        </Link>
                    </li>
                ))}
                <li>
                    <a href="/menu.pdf" target="_blank" rel="noopener noreferrer" className={PILL}>
                        Printable menu
                    </a>
                </li>
            </ul>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-secondary">
                Reservations by phone:{" "}
                <a href={PHONE_HREF} data-cta="menu_page" className={TEXT_LINK}>
                    {PHONE_DISPLAY}
                </a>
                . Open every day, {HOURS_LABEL.replace(" - ", " to ")}.{" "}
                <Link href="/location" className={TEXT_LINK}>
                    Location and directions
                </Link>
                {" · "}
                <Link href="/northern-italian-cuisine" className={TEXT_LINK}>
                    About Northern Italian cuisine
                </Link>
            </p>
        </nav>
    );
}
