"use client";

import Image from "next/image";
import Link from "next/link"; // <-- we need Link for navigation
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPrint } from "@fortawesome/free-solid-svg-icons";

export default function Menu() {
    // `lines`: the name as it stands on the card, big, in one or two rows. Its sizes below are written
    // as [..rem] because Tailwind's text-3xl also sets a fixed row height, too tight for two rows.
    const menuItems = [
        { title: "Antipasti", lines: ["Antipasti"], image: "/images/menu/antipasti.jpg", link: "/antipasti" },
        { title: "Salad and Antipasti (Cold)", lines: ["Salad and", "Antipasti (Cold)"], image: "/images/menu/salad.jpg", link: "/salad" },
        { title: "Pasta", lines: ["Pasta"], image: "/images/menu/pasta.jpg", link: "/pasta" },
        { title: "Pollo (Chicken), Vitello (Veal), and Parmigiana", lines: ["Chicken, Veal", "and Parmigiana"], image: "/images/menu/pollo.jpg", link: "/pollo" },
        { title: "Seafood", lines: ["Seafood"], image: "/images/menu/seafood.jpg", link: "/seafood" },
        { title: "Specials of the Night", lines: ["Specials", "of the Night"], image: "/images/menu/specials.jpg", link: "/specials" },
    ];

    return (
        <section className="w-full py-20 bg-white">
            <div className="container mx-auto px-4">

                {/* Section Title */}
                <h2 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
                    Specials of the Night, Seafood, Chicken and Veal, Pasta, Salad, Antipasti
                </h2>

                {/* Menu Items Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {menuItems.map((item, index) => (
                        <Link href={item.link} key={index} className="relative group overflow-hidden rounded-lg shadow-md block">
                            <Image
                                src={item.image}
                                alt={item.title}
                                width={400}
                                height={300}
                                className="object-cover w-full h-60 group-hover:scale-105 transition-transform duration-300"
                            />
                            {/* Darkest at the bottom, where the name stands, so white stays readable on any photo */}
                            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/40 to-black/10 p-5 lg:p-6">
                                <h3 className="text-left text-[min(1.875rem,7.8vw)] font-bold uppercase leading-[1.15] tracking-normal text-white sm:text-[1.5rem] md:text-[1.875rem] lg:text-[1.625rem] xl:text-[2.125rem]">
                                    {item.lines.map((line, row) => (
                                        <span key={line} className="block">
                                            {row > 0 && " "}
                                            {line}
                                        </span>
                                    ))}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Printable Menu Button */}
                <div className="flex justify-center">
                    <a
                        href="/menu.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-8 rounded-md text-lg transition-colors duration-300"
                    >
                        <FontAwesomeIcon icon={faPrint} className="w-5 h-5" />
                        See Our Printable Menu
                    </a>
                </div>

            </div>
        </section>
    );
}
