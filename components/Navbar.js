"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

const destinations = [
  "Goa",
  "Lonavala",
  "Alibaug",
  "Coorg",
  "Ooty",
  "Udaipur",
];

const experiences = [
  "Pool Villas",
  "Pet Friendly",
  "Corporate Retreats",
  "Family Getaways",
  "Romantic Escapes",
  "Luxury Stays",
];

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-10 py-8">

        {/* Logo */}
        <Link href="/">
          <div>
            <h1 className=" text-4xl font-semibold tracking-[0.18em] text-white">
              DOZZY APP
            </h1>

          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-12 lg:flex">

          <Link
            href="#"
            className="text-[16px] font-light tracking-wide text-white transition hover:text-[#D4AF37]"
          >
            Farmhouses
          </Link>

          <Link
            href="#"
            className="text-[16px] font-light tracking-wide text-white transition hover:text-[#D4AF37]"
          >
            Villas
          </Link>

          {/* Destinations */}
          <div className="group relative">
            <button className="flex items-center gap-1 text-[16px] font-light tracking-wide text-white transition hover:text-[#D4AF37]">
              Destinations
              <ChevronDown
                size={18}
                className="transition group-hover:rotate-180"
              />
            </button>

            <div className="invisible absolute left-0 top-10 w-56 rounded-xl bg-white py-3 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
              {destinations.map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block px-5 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-black"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Experiences */}
          <div className="group relative">
            <button className="flex items-center gap-1 text-[16px] font-light tracking-wide text-white transition hover:text-[#D4AF37]">
              Experiences
              <ChevronDown
                size={18}
                className="transition group-hover:rotate-180"
              />
            </button>

            <div className="invisible absolute left-0 top-10 w-60 rounded-xl bg-white py-3 opacity-0 shadow-2xl transition-all duration-300 group-hover:visible group-hover:opacity-100">
              {experiences.map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block px-5 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-black"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

        </nav>

        {/* Contact */}
        <button className="rounded-full border border-white px-7 py-3 text-sm tracking-wide text-white transition duration-300 hover:bg-white hover:text-black">
          Contact Us
        </button>

      </div>
    </header>
  );
}