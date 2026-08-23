"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import {
  MapPin,
  Users,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check,
  Search,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Slide Data with Image + Corresponding Text
const slides = [
  {
    image: "/heroimages/1.webp",
    title: "Luxury Villas & Farmhouses",
    subtitle: "Book Premium Holiday Homes Across India",
  },
  {
    image: "/heroimages/2.webp",
    title: "Exclusive Private Stays",
    subtitle: "Experience Hospitality Tailored Just For You",
  },
  {
    image: "/heroimages/3.webp",
    title: "Unforgettable Getaways",
    subtitle: "Discover Scenic Views & Unmatched Comfort",
  },
];

const cityOptions = [
  "Hyderabad",
  "North Goa",
  "South Goa",
  "Coorg",
  "Kasauli",
  "Jaipur",
  "Udaipur",
  "Alappuzha",
  "Bengaluru",
  "Lonavala",
  "Rishikesh",
];

const guestOptions = ["1 Guest", "2 Guests", "4 Guests", "6+ Guests"];

const SLIDE_DURATION = 5000;

export default function HeroSection() {
  const router = useRouter();

  const [current, setCurrent] = useState(0);
  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const [selectedGuests, setSelectedGuests] = useState("1 Guest");

  // Search input state inside destination dropdown
  const [citySearchQuery, setCitySearchQuery] = useState("");

  // Dropdown Toggle State: 'city' | 'guests' | null
  const [activeDropdown, setActiveDropdown] = useState(null);
  const searchBarRef = useRef(null);

  // Sync query parameters on route load
  useEffect(() => {
    if (router.isReady && router.query.city) {
      setSelectedCity(String(router.query.city));
    }
  }, [router.isReady, router.query.city]);

  // Automatic Carousel Interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, []);

  // Close custom dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent scroll propagation from dropdown to main page body
  const stopScrollPropagation = (e) => {
    e.stopPropagation();
  };

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  // Filter cities based on search query
  const filteredCities = cityOptions.filter((city) =>
    city.toLowerCase().includes(citySearchQuery.toLowerCase())
  );

  return (
    <section className="relative flex h-[80dvh] w-full flex-col bg-[#123936] sm:h-[80vh]">
      {/* ===================================================== */}
      {/* 1. BACKGROUND CAROUSEL WRAPPER                       */}
      {/* ===================================================== */}
      <div className="absolute inset-0 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-bottom transition-opacity duration-[1400ms] ease-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          >
            {index === current && (
              <div
                key={current}
                className="ken-burns absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${slide.image}')` }}
              />
            )}
          </div>
        ))}

        {/* Scrim Overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#2A1608]/70 via-[#2A1608]/10 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#123936]/35 via-transparent to-transparent" />

        {/* Ambient Light Blooms */}
        <div className="pointer-events-none absolute inset-0 z-[11] overflow-hidden">
          <div className="drift-a absolute -top-16 left-[8%] h-64 w-64 rounded-full bg-[#F2B84B]/30 blur-3xl" />
          <div className="drift-b absolute top-[55%] right-[6%] h-72 w-72 rounded-full bg-[#556EE6]/25 blur-3xl" />
        </div>
      </div>

      {/* Nav Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all duration-300 hover:border-[#F2B84B] hover:bg-white/20 sm:flex md:left-8"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 p-2.5 text-white backdrop-blur-md transition-all duration-300 hover:border-[#F2B84B] hover:bg-white/20 sm:flex md:right-8"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute top-5 right-4 z-30 flex gap-1.5 sm:top-7 sm:right-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className="relative h-[3px] w-6 overflow-hidden rounded-full bg-white/30 sm:w-8"
          >
            {index === current && (
              <span
                key={current}
                className="track-fill absolute inset-y-0 left-0 rounded-full bg-[#F2B84B]"
              />
            )}
          </button>
        ))}
      </div>

      {/* ===================================================== */}
      {/* 2. HERO CONTENT                                       */}
      {/* ===================================================== */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 pt-24 pb-4 sm:pt-16">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-2.5 sm:mb-6">
          <span className="line-draw h-px w-6 bg-[#F2B84B]/80 sm:w-10" />
          <span
            className="rise-word text-[10px] font-semibold uppercase tracking-[0.28em] text-[#FCE3B0] sm:text-[11px] sm:tracking-[0.32em]"
            style={{ animationDelay: "0.15s" }}
          >
            India&apos;s Finest Private Stays
          </span>
          <span className="line-draw h-px w-6 bg-[#F2B84B]/80 sm:w-10" />
        </div>

        {/* Headline */}
        <div className="relative mb-7 max-w-3xl px-1 text-center sm:mb-9 sm:max-w-4xl">
          <span className="glow-pulse pointer-events-none absolute left-1/2 top-1/2 -z-10 h-40 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F2B84B]/25 blur-3xl sm:h-56 sm:w-96" />

          {slides.map((slide, index) =>
            index === current ? (
              <div key={index}>
                <h1
                  className="mb-3 text-[2.1rem] font-medium leading-[1.1] tracking-tight text-white sm:mb-4 sm:text-5xl lg:text-[4rem]"
                  style={{ textShadow: "0 2px 24px rgba(0,0,0,0.25)" }}
                >
                  {slide.title.split(" ").map((word, i) => (
                    <span
                      key={i}
                      className="rise-word mr-[0.26em] inline-block"
                      style={{ animationDelay: `${0.28 + i * 0.09}s` }}
                    >
                      {word}
                    </span>
                  ))}
                </h1>
                <p
                  className="rise-word text-sm font-medium text-white/85 sm:text-lg lg:text-xl"
                  style={{ animationDelay: "0.75s" }}
                >
                  {slide.subtitle}
                </p>
              </div>
            ) : null
          )}
        </div>

        {/* ===================================================== */}
        {/* 3. CUSTOM FLOATING SEARCH CARD                         */}
        {/* ===================================================== */}
        <div
          ref={searchBarRef}
          className="rise-word-up relative z-50 mt-auto w-full max-w-2xl px-2 pb-6 sm:px-3 sm:pb-10"
          style={{ animationDelay: "1.0s" }}
        >
          <div className="flex flex-col rounded-3xl border border-white/70 bg-white/90 p-2 shadow-[0_20px_50px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_25px_60px_rgba(15,23,42,0.22)] sm:flex-row sm:items-center sm:rounded-full sm:p-2 sm:pl-6">
            
            {/* DESTINATION FIELD */}
            <div className="relative flex-[1.3]">
              <button
                type="button"
                onClick={() => {
                  setActiveDropdown(activeDropdown === "city" ? null : "city");
                  setCitySearchQuery(""); // Reset search on open
                }}
                className={`group flex w-full flex-col rounded-2xl p-3 text-left transition-all duration-200 sm:p-2.5 sm:pr-5 ${
                  activeDropdown === "city"
                    ? "bg-violet-50/80 shadow-inner"
                    : "hover:bg-slate-100/70"
                }`}
              >
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
                  <MapPin className="h-3 w-3 text-violet-600" />
                  Destination
                </span>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="text-base font-bold text-slate-900 sm:text-lg">
                    {selectedCity}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                      activeDropdown === "city"
                        ? "rotate-180 text-violet-600"
                        : "group-hover:translate-y-0.5"
                    }`}
                  />
                </div>
              </button>

              {/* Destination Dropdown Popover */}
              <AnimatePresence>
                {activeDropdown === "city" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute left-0 top-full z-50 mt-2.5 w-full rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl sm:w-72"
                  >
                    {/* Search Input Field */}
                    <div className="relative mb-2 px-1">
                      <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={citySearchQuery}
                        onChange={(e) => setCitySearchQuery(e.target.value)}
                        placeholder="Search location..."
                        className="w-full rounded-xl bg-slate-100/80 py-2 pl-9 pr-3 text-xs font-semibold text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-violet-500/30"
                        autoFocus
                      />
                    </div>

                    {/* Scrollable City List with Fixed Overflow Isolation */}
                    <div
                      onWheel={stopScrollPropagation}
                      onTouchStart={stopScrollPropagation}
                      data-dropdown-list
                      className="max-h-52 overflow-y-auto pr-1 text-left sm:max-h-60"
                    >
                      {filteredCities.length > 0 ? (
                        filteredCities.map((city) => {
                          const isSelected = selectedCity === city;
                          return (
                            <button
                              key={city}
                              type="button"
                              onClick={() => {
                                setSelectedCity(city);
                                setActiveDropdown(null);
                              }}
                              className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold sm:text-sm transition-colors ${
                                isSelected
                                  ? "bg-violet-50 text-violet-700"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                              }`}
                            >
                              <span>{city}</span>
                              {isSelected && (
                                <Check className="h-4 w-4 text-violet-600" />
                              )}
                            </button>
                          );
                        })
                      ) : (
                        <div className="p-3 text-center text-xs font-medium text-slate-400">
                          No locations found
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* DIVIDER */}
            <div className="mx-3 h-px bg-slate-200/80 sm:h-9 sm:w-px" />

            {/* GUESTS FIELD */}
            <div className="relative flex-[0.9]">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "guests" ? null : "guests"
                  )
                }
                className={`group flex w-full flex-col rounded-2xl p-3 text-left transition-all duration-200 sm:p-2.5 sm:pl-5 sm:pr-4 ${
                  activeDropdown === "guests"
                    ? "bg-violet-50/80 shadow-inner"
                    : "hover:bg-slate-100/70"
                }`}
              >
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-violet-700">
                  <Users className="h-3 w-3 text-violet-600" />
                  Guests
                </span>
                <div className="mt-0.5 flex items-center justify-between">
                  <span className="text-base font-bold text-slate-900 sm:text-lg">
                    {selectedGuests}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                      activeDropdown === "guests"
                        ? "rotate-180 text-violet-600"
                        : "group-hover:translate-y-0.5"
                    }`}
                  />
                </div>
              </button>

              {/* Guests Dropdown Popover */}
              <AnimatePresence>
                {activeDropdown === "guests" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute right-0 top-full z-50 mt-2.5 w-full rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl sm:w-48"
                  >
                    <div
                      onWheel={stopScrollPropagation}
                      onTouchStart={stopScrollPropagation}
                      data-dropdown-list
                      className="max-h-48 overflow-y-auto pr-1 text-left"
                    >
                      {guestOptions.map((guest) => {
                        const isSelected = selectedGuests === guest;
                        return (
                          <button
                            key={guest}
                            type="button"
                            onClick={() => {
                              setSelectedGuests(guest);
                              setActiveDropdown(null);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold sm:text-sm transition-colors ${
                              isSelected
                                ? "bg-violet-50 text-violet-700"
                                : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                          >
                            <span>{guest}</span>
                            {isSelected && (
                              <Check className="h-4 w-4 text-violet-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SEARCH BUTTON */}
            <div className="mt-2 p-1 sm:mt-0 sm:p-0">
              <button
                type="button"
                onClick={() =>
                  router.push(
                    `?city=${encodeURIComponent(
                      selectedCity
                    )}&guests=${encodeURIComponent(selectedGuests)}`
                  )
                }
                className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl bg-violet-600 px-7 font-sans text-xs font-bold tracking-wider text-white shadow-lg shadow-violet-600/30 transition-all duration-300 hover:bg-violet-700 hover:shadow-violet-600/40 active:scale-[0.98] sm:h-14 sm:w-auto sm:rounded-full sm:text-sm"
                aria-label="Search stays"
              >
                <span>Search Stays</span>
                <ArrowRight className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* KEYFRAMES & STYLING CUSTOMIZATIONS                     */}
      {/* ===================================================== */}
      <style jsx global>{`
        /* Smooth Scrollbar for Dropdown List */
        [data-dropdown-list]::-webkit-scrollbar {
          width: 5px;
        }
        [data-dropdown-list]::-webkit-scrollbar-track {
          background: transparent;
        }
        [data-dropdown-list]::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 9999px;
        }
        [data-dropdown-list]::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes riseUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes lineDraw {
          from {
            transform: scaleX(0);
            opacity: 0;
          }
          to {
            transform: scaleX(1);
            opacity: 1;
          }
        }
        @keyframes trackFill {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        @keyframes kenBurns {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.08);
          }
        }
        @keyframes glowPulse {
          0%,
          100% {
            opacity: 0.55;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.9;
            transform: translate(-50%, -50%) scale(1.12);
          }
        }
        @keyframes driftA {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(24px, 30px);
          }
        }
        @keyframes driftB {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-28px, -24px);
          }
        }
        .rise-word {
          opacity: 0;
          animation: riseIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .rise-word-up {
          opacity: 0;
          animation: riseUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .line-draw {
          transform-origin: center;
          animation: lineDraw 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .track-fill {
          animation: trackFill ${SLIDE_DURATION}ms linear forwards;
        }
        .ken-burns {
          animation: kenBurns ${SLIDE_DURATION + 1500}ms ease-out forwards;
        }
        .glow-pulse {
          animation: glowPulse 5s ease-in-out infinite;
        }
        .drift-a {
          animation: driftA 12s ease-in-out infinite;
        }
        .drift-b {
          animation: driftB 14s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .rise-word,
          .rise-word-up,
          .line-draw,
          .track-fill,
          .ken-burns,
          .glow-pulse,
          .drift-a,
          .drift-b {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}