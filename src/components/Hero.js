"use client";

import { useState, useEffect, useCallback } from "react";
import { preload } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { sizedPhoto, srcSetFor } from "@/lib/photoSizes";

const heroImages = [
    { src: "/images/hero-1.jpg", alt: "Table set for a celebration at Panevino with wine glasses, red napkins, and chilled champagne" },
    { src: "/images/hero-2.jpg", alt: "Rack of lamb chops served with sautéed peppers, onions, and mushrooms" },
    { src: "/images/hero-3.jpg", alt: "Thick pasta tossed in a meaty tomato ragù, topped with fresh basil" },
    { src: "/images/hero-4.jpg", alt: "Chilled shrimp appetizer with sun-dried tomatoes and garlic over lettuce" },
    { src: "/images/hero-5.jpg", alt: "Seafood linguine with shrimp, clams, mussels, and fish in tomato sauce" },
    { src: "/images/hero-6.jpg", alt: "Linguine with fresh clams in a garlicky white wine sauce, topped with basil" },
    { src: "/images/hero-7.jpg", alt: "Two house-made meatballs in marinara sauce, garnished with basil" },
    { src: "/images/hero-8.jpg", alt: "Baked white fish fillet over spinach with roasted tomato slices and lemon" },
    { src: "/images/hero-9.jpg", alt: "Breaded cutlet parmigiana with melted mozzarella and marinara, served with spaghetti" },
    { src: "/images/hero-10.jpg", alt: "Fish fillet with artichokes and sun-dried tomatoes in a lemon butter sauce" },
];

// The slide fills the screen. On a phone the photo is cropped to the screen's height, so it is
// drawn about 1.33 times the screen's height wide (the photos are 4:3); the browser needs that to
// pick a sharp enough copy.
const HERO_WIDTHS = [640, 828, 1200, 1920];
const HERO_SIZES = "(max-width: 767px) 133vh, 100vw";
const HERO_FALLBACK_WIDTH = 1200;
const heroSrc = (image) => sizedPhoto(image.src, HERO_FALLBACK_WIDTH);

export default function Hero() {
    // The first photo and the heading's font are what a visitor sees first: fetch them at once,
    // before the page's scripts have run.
    preload(heroSrc(heroImages[0]), {
        as: "image",
        imageSrcSet: srcSetFor(heroImages[0].src, HERO_WIDTHS),
        imageSizes: HERO_SIZES,
        fetchPriority: "high",
    });
    preload("/fonts/Gambarino-Regular.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });

    const [currentImage, setCurrentImage] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [direction, setDirection] = useState(1);
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    // Minimum swipe distance (in px)
    const minSwipeDistance = 50;

    const goToNext = useCallback(() => {
        setDirection(1);
        setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, []);

    const goToPrevious = useCallback(() => {
        setDirection(-1);
        setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length);
    }, []);

    const goToSlide = useCallback((index) => {
        setDirection(index > currentImage ? 1 : -1);
        setCurrentImage(index);
    }, [currentImage]);

    useEffect(() => {
        if (!isHovered) {
            const interval = setInterval(() => {
                goToNext();
            }, 4000);
            return () => clearInterval(interval);
        }
    }, [isHovered, goToNext]);

    // Fetch the next photo while the current one is on screen, so a slide never arrives empty.
    useEffect(() => {
        const next = heroImages[(currentImage + 1) % heroImages.length];
        const image = new window.Image();
        image.sizes = HERO_SIZES;
        image.srcset = srcSetFor(next.src, HERO_WIDTHS);
    }, [currentImage]);

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe) {
            goToNext();
        } else if (isRightSwipe) {
            goToPrevious();
        }
    };

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 1,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction) => ({
            x: direction > 0 ? '-100%' : '100%',
            opacity: 1,
        }),
    };

    return (
        <>
            <section
                className="hero-section flex items-start justify-center overflow-hidden bg-black"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >

                {/* Animated overlay for slide transitions */}
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.div
                        key={currentImage}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "tween", duration: 0.5, ease: "easeInOut" },
                            opacity: { duration: 0.5 }
                        }}
                        className="absolute inset-0 hero-slide"
                        style={{ zIndex: 1 }}
                    >
                        <img
                            src={heroSrc(heroImages[currentImage])}
                            srcSet={srcSetFor(heroImages[currentImage].src, HERO_WIDTHS)}
                            sizes={HERO_SIZES}
                            fetchPriority={currentImage === 0 ? "high" : "auto"}
                            alt={heroImages[currentImage].alt}
                            className="w-full h-full object-cover"
                            style={{ width: '100vw', height: '100vh' }}
                            draggable={false}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Over the photo: the arrows in the band above the text, then the text. The arrows sit at
                    the middle of the screen as before and move up only when the text reaches that high
                    (short laptop and phone screens), so they never cover the heading. */}
                <div className="absolute inset-0 z-20 flex flex-col pointer-events-none">
                    <div className="relative flex-1 min-h-0">
                        {/* Left Arrow */}
                        <button
                            onClick={goToPrevious}
                            className="hero-arrow absolute left-4 md:left-8 -translate-y-1/2 pointer-events-auto bg-white/20 backdrop-blur-sm text-white p-3 md:p-5 rounded-full shadow-lg"
                            aria-label="Previous slide"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8 md:h-12 md:w-12"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Right Arrow */}
                        <button
                            onClick={goToNext}
                            className="hero-arrow absolute right-4 md:right-8 -translate-y-1/2 pointer-events-auto bg-white/20 backdrop-blur-sm text-white p-3 md:p-5 rounded-full shadow-lg"
                            aria-label="Next slide"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8 md:h-12 md:w-12"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>

                    {/* Bottom Left Text - Panevino Ristorante */}
                    {/* Slides in with CSS (globals.css), so the name shows before the page's scripts have run */}
                    <div className="hero-copy self-start ml-4 sm:ml-8 mb-24 sm:mb-8 max-w-[90%] pb-2 sm:pb-0">
                        {/* One heading: what the place is (small line) and its name (the wordmark). A search
                            engine reads both; the name alone said nothing about Italian food or Naples. */}
                        <h1 className="text-white">
                            <span className="hero-kicker block font-semibold uppercase">
                                Italian restaurant in North Naples
                            </span>{" "}
                            <span className="gambarino-font block text-7xl md:text-9xl leading-none" style={{ textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)' }}>
                                Panevino <br />Ristorante
                            </span>
                        </h1>
                        <p className="gambarino-font text-3xl md:text-5xl text-white mt-2 font-medium" style={{ textShadow: '2px 2px 6px rgba(0, 0, 0, 0.5)' }}>
                            A Taste of Italy in the Heart of Naples, since 1994
                        </p>

                        {/* Slide Indicators */}
                        <div className="flex gap-3 mt-4 pointer-events-auto">
                            {heroImages.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`transition-all duration-300 rounded-full ${
                                        index === currentImage
                                            ? 'bg-white w-12 h-3'
                                            : 'bg-white/50 hover:bg-white/75 w-3 h-3'
                                    }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile Sticky Button Bar */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-md flex sm:hidden z-50">
                <a
                    href="#menu"
                    className="w-1/2 text-center py-4 text-lg font-semibold text-primary border-r border-gray-200 hover:bg-gray-50"
                >
                    View Menu
                </a>
                <a
                    href="tel:2395148655"
                    data-cta="mobile_sticky"
                    className="w-1/2 text-center py-4 text-lg font-semibold bg-primary text-white hover:bg-primary-dark"
                >
                    Call Us
                </a>
            </div>
        </>
    );
}
