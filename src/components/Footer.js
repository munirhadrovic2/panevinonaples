"use client";

import Image from "next/image";
import Link from "next/link";
import { ADDRESS_LINE, PHONE_DISPLAY, PHONE_HREF, DAYS, HOURS_LABEL } from "@/data/visit";

export default function Footer() {
    return (
        <footer className="bg-[#f8f5f0] text-gray-700 pt-16 pb-8 px-6">
            <div className="container mx-auto">

                {/* Top: 3 columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Left Column: Logo + Facebook + Description */}
                    <div className="flex flex-col items-start">
                        <Image
                            src="/images/logo.png"
                            alt="Panevino Ristorante Logo"
                            width={200}
                            height={80}
                            className="object-contain mb-6"
                        />

                        {/* Facebook iframe */}
                        <div className="w-full mb-6">
                            <iframe
                                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FPanevinoRistoranteNaples&tabs&width=340&height=140&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
                                width="340"
                                height="140"
                                title="Panevino Ristorante Naples on Facebook"
                                loading="lazy"
                                // maxWidth: the box is 340 px wide and made a phone's page scroll sideways by 5 px
                                style={{ border: 'none', overflow: 'hidden', borderRadius: '0.5rem', maxWidth: '100%' }}
                                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            />

                        </div>

                        {/* Description Text */}
                        <p className="text-md leading-relaxed">
                            Family-owned Northern Italian restaurant serving North Naples, Florida since 1994. Authentic cuisine, warm hospitality, and timeless tradition.
                        </p>
                    </div>

                    {/* Center Column: Contact Info */}
                    <div>
                        <h3 className="text-2xl font-bold text-primary mb-6">Contact</h3>
                        <address className="not-italic">
                            {ADDRESS_LINE}
                        </address>
                        <p className="mb-2">
                            <a href={PHONE_HREF} data-cta="footer" className="underline hover:text-primary" aria-label="Call Panevino Ristorante Naples at 239-514-8655">{PHONE_DISPLAY}</a>
                        </p>
                    </div>

                    {/* Right Column: Opening Hours */}
                    <div>
                        <h3 className="text-2xl font-bold text-primary mb-6">Opening Hours</h3>
                        <ul className="space-y-2">
                            {DAYS.map((day) => (
                                <li key={day} className="flex justify-between">
                                    <span>{day}</span>
                                    <span>{HOURS_LABEL}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom: Horizontal Quick Links */}
                <div className="border-t border-gray-300 pt-8 flex flex-wrap justify-center gap-6 text-lg font-medium">
                    {[
                        { title: "Home", href: "/" },
                        { title: "About", href: "/#about" },
                        { title: "Menu", href: "/#menu" },
                        { title: "Gallery", href: "/gallery" },
                        { title: "Location & Hours", href: "/location" },
                        { title: "Private Dining", href: "/private-dining" },
                        { title: "Northern Italian Cuisine", href: "/northern-italian-cuisine" },
                        { title: "Contact", href: "/#contact" },
                    ].map((link) => (
                        <Link key={link.title} href={link.href} className="hover:text-primary">
                            {link.title}
                        </Link>
                    ))}
                </div>

                {/* Copyright */}
                <div className="text-center text-sm text-gray-600 mt-6">
                    &copy; {new Date().getFullYear()} Panevino Ristorante. All rights reserved.
                </div>

                {/* Powered By */}
                <div className="text-center text-xs text-gray-600 mt-3 tracking-wide">
                    Powered by{" "}
                    <a
                        href="https://www.metronoms.com/?utm_source=panevinonaples.com&utm_medium=referral&utm_campaign=powered_by"
                        target="_blank"
                        rel="noopener"
                        className="hover:text-gray-600 transition-colors duration-200 underline underline-offset-2"
                    >
                        Metronoms
                    </a>
                </div>

            </div>
        </footer>
    );
}
