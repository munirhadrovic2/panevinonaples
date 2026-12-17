"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { sizedPhoto, srcSetFor } from "@/lib/photoSizes";

/**
 * Holiday popup on the home page: the holiday picture (open on Christmas Eve, Christmas Day,
 * New Year's Eve and New Year's Day, busiest days of the year, the phone number).
 *
 * - The whole picture is a tap-to-call link (data-cta, so ContactClickTracking counts it as a booking tap).
 * - Shows a moment after the page opens, until the end of New Year's Day (Naples time), then never.
 * - Closing it (X, Esc or a click outside) keeps it closed for that visitor for a day.
 */
const SHOW_UNTIL = Date.parse("2027-01-02T05:00:00Z"); // midnight after New Year's Day, Eastern time
const CLOSED_KEY = "pv-holidays-2026-closed";
const QUIET_MS = 24 * 60 * 60 * 1000;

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
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-[3px]"
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Panevino is open for the holidays"
                className="relative mt-12 w-full max-w-[min(520px,calc((100vh-5rem)*0.8))]"
            >
                <a href="tel:+12395148655" data-cta="holiday-popup" className="block overflow-hidden rounded-md shadow-2xl" aria-label="Call (239) 514-8655 to reserve">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={sizedPhoto("/images/holidays-popup.jpg", 828)}
                        srcSet={srcSetFor("/images/holidays-popup.jpg", [640, 828])}
                        sizes="(max-width: 552px) calc(100vw - 32px), 520px"
                        width={1080}
                        height={1350}
                        alt="We're open for the holidays: Christmas Eve, Christmas Day, New Year's Eve and New Year's Day. Our busiest days of the year, tables go fast, reserve now: (239) 514-8655"
                        className="block h-auto w-full"
                    />
                </a>
                <button
                    ref={closeRef}
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-2xl leading-none text-white ring-1 ring-white/50 hover:bg-black/75"
                >
                    &times;
                </button>
            </div>
        </div>
    );
}
