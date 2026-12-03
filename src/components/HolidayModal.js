"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });

/**
 * Holiday popup on the home page: Panevino is open on Christmas Eve, Christmas Day, New Year's Eve
 * and New Year's Day, and asks people to call and reserve.
 *
 * - Shows a moment after the page opens, until the end of New Year's Day (Naples time), then never.
 * - Closing it (X, "No thanks", Esc or a click outside) keeps it closed for that visitor for a day.
 * - The call button is a tel: link with data-cta, so ContactClickTracking counts it as a booking tap.
 */
const SHOW_UNTIL = Date.parse("2027-01-02T05:00:00Z"); // midnight after New Year's Day, Eastern time
const CLOSED_KEY = "pv-holidays-2026-closed";
const QUIET_MS = 24 * 60 * 60 * 1000;

const DAYS = [
    ["Christmas Eve", "Thursday, Dec 24"],
    ["Christmas Day", "Friday, Dec 25"],
    ["New Year\u2019s Eve", "Thursday, Dec 31"],
    ["New Year\u2019s Day", "Friday, Jan 1"],
];

const LEAF = "M0,0 Q10,-13 20,-9 Q23,-21 35,-15 Q43,-25 53,-16 Q63,-25 71,-14 Q81,-21 86,-8 Q96,-7 100,0 Q96,7 86,8 Q81,21 71,14 Q63,25 53,16 Q43,25 35,15 Q23,21 20,9 Q10,13 0,0Z";

function Holly({ id, className }) {
    return (
        <svg viewBox="-110 -110 220 220" className={className} aria-hidden="true">
            <defs>
                <linearGradient id={`lf${id}`} x1="0" y1="-1" x2="0" y2="1">
                    <stop offset="0" stopColor="#3E8A5C" /><stop offset=".5" stopColor="#1E5B3B" /><stop offset="1" stopColor="#0F3523" />
                </linearGradient>
                <radialGradient id={`br${id}`} cx="35%" cy="30%" r="70%">
                    <stop offset="0" stopColor="#FF6B6B" /><stop offset=".5" stopColor="#C0141E" /><stop offset="1" stopColor="#5A0408" />
                </radialGradient>
            </defs>
            {[-150, -35, 95].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                    <path d={LEAF} fill={`url(#lf${id})`} stroke="#0a2416" strokeWidth="1.2" />
                    <path d="M4,0 Q50,-3 94,0" stroke="#D6B46E" strokeOpacity=".55" strokeWidth="1.6" fill="none" />
                </g>
            ))}
            {[[-9, -4], [8, -8], [0, 9]].map(([x, y]) => (
                <g key={`${x}${y}`}>
                    <circle cx={x} cy={y} r="11" fill={`url(#br${id})`} />
                    <circle cx={x - 3.5} cy={y - 4} r="3" fill="#fff" opacity=".7" />
                </g>
            ))}
        </svg>
    );
}

export default function HolidayModal() {
    const [open, setOpen] = useState(false);
    const closeRef = useRef(null);

    useEffect(() => {
        if (Date.now() >= SHOW_UNTIL) return;
        try {
            const closedAt = Number(window.localStorage.getItem(CLOSED_KEY) || 0);
            if (closedAt && Date.now() - closedAt < QUIET_MS) return;
        } catch { /* storage blocked: show it anyway */ }
        const t = setTimeout(() => setOpen(true), 900);
        return () => clearTimeout(t);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
        try { window.localStorage.setItem(CLOSED_KEY, String(Date.now())); } catch { /* ignore */ }
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === "Escape") close(); };
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [open, close]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="holiday-title"
                className="relative grid w-full max-w-[820px] max-h-[calc(100vh-2rem)] grid-cols-1 overflow-y-auto rounded-md bg-[#F9F6F1] shadow-2xl md:grid-cols-[1fr_1.15fr]"
            >
                <div className="relative h-[150px] overflow-hidden md:h-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/images/holidays-popup.jpg"
                        alt="A table at Panevino set for a celebration, with champagne, wine glasses and a candle"
                        className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/55" />
                    <Holly id="pl" className="absolute -left-2 -top-2 w-[110px] md:w-[150px] drop-shadow-[0_6px_10px_rgba(0,0,0,.5)]" />
                    <div className="absolute bottom-5 left-5 text-[#E9CF94]">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-white/85">Panevino Ristorante</span>
                        <span className={`${playfair.className} text-[22px] italic`}>Holidays 2026</span>
                    </div>
                </div>

                <div className="px-5 pb-5 pt-6 md:px-10 md:pb-7 md:pt-9">
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-xl text-[#333] hover:bg-white md:bg-black/5"
                    >
                        &times;
                    </button>
                    <div className="text-[11.5px] font-semibold uppercase tracking-[0.26em] text-[#A07A2C]">The holidays at Panevino</div>
                    <h2 id="holiday-title" className={`${playfair.className} mt-2 text-[28px] font-bold leading-[1.1] text-[#8B0000] md:text-[34px]`}>
                        We&rsquo;re open for the holidays
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#333]">
                        Celebrate Christmas and the New Year with us. We are open on all four holidays, so bring the family and leave the cooking to us.
                    </p>
                    <ul className="mt-4 grid grid-cols-2 gap-2.5">
                        {DAYS.map(([day, date]) => (
                            <li key={day} className="rounded border border-[#EADFCB] bg-white px-3 py-2.5">
                                <span className={`${playfair.className} block text-[16px] font-bold text-[#1d1d1d]`}>{day}</span>
                                <span className="text-[12.5px] text-[#8a7a62]">{date}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-4 flex gap-2.5 rounded border border-[#F0D6A8] border-l-4 border-l-[#C8902C] bg-[#FFF4E5] px-3 py-2.5 text-[14px] leading-snug text-[#5a3d0c]">
                        <span aria-hidden="true">&#9888;</span>
                        <span><b className="text-[#8B0000]">These are our busiest days of the year.</b> Tables go fast, so please reserve as soon as you can.</span>
                    </div>
                    <a
                        href="tel:+12395148655"
                        data-cta="holiday-popup"
                        className="mt-4 flex items-center justify-center gap-3.5 rounded-md bg-[#8B0000] px-4 py-3.5 text-white shadow-[0_8px_20px_rgba(139,0,0,.3)] hover:bg-[#6B0000]"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 flex-none" aria-hidden="true">
                            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
                        </svg>
                        <span className="text-left">
                            <span className="block text-[11.5px] font-semibold uppercase tracking-[0.2em] opacity-85">Tap to call and reserve</span>
                            <span className="block text-[28px] font-bold leading-tight md:text-[31px]">(239) 514-8655</span>
                        </span>
                    </a>
                    <button type="button" onClick={close} className="mx-auto mt-3 block text-[13.5px] text-[#6b6155] underline">
                        No thanks, close
                    </button>
                </div>
            </div>
        </div>
    );
}
