"use client"

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SearchBox from "./SearchBox";

const images = [
  "/Website footer image.png",
  "/farmhouseandvilla/1.webp",
  "/farmhouseandvilla/2.jpg",
  "/farmhouseandvilla/3.webp",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="relative h-[80vh] overflow-hidden">
      {/* Background Images */}
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${image}')`,
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white/40"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 z-30 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white/40"
      >
        <ChevronRight size={24} />
      </button>

      {/* Content */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="mb-6 text-6xl font-serif font-bold text-white">
            Luxury Villas & Farmhouses
          </h1>

          <p className="text-xl text-white/90">
            Book Premium Holiday Homes Across India
          </p>
        </div>

        <div className="absolute bottom-14 w-full px-8">
          <SearchBox />
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-32 left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              current === index
                ? "w-8 bg-white"
                : "bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}