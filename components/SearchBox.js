"use client";

import { ArrowRight } from "lucide-react";

export default function SearchBox() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-5 overflow-hidden rounded-[36px] border border-white/30 bg-white/15 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)]">

        {/* Location */}
        <div className="flex flex-col justify-center border-r border-white/20 px-10 py-5">
          <p className="text-sm font-medium text-white/80">
            City / Villa / Location
          </p>

          <input
            type="text"
            placeholder="Select destination"
            className="mt-1 bg-transparent text-xl font-semibold text-white placeholder:text-white outline-none"
          />
        </div>

        {/* Check In */}
        <div className="flex flex-col justify-center border-r border-white/20 px-8 py-5">
          <p className="text-sm font-medium text-white/80">
            Check-In
          </p>

          <input
            type="date"
            className="mt-1 bg-transparent text-xl font-semibold text-white outline-none [&::-webkit-calendar-picker-indicator]:invert"
          />
        </div>

        {/* Check Out */}
        <div className="flex flex-col justify-center border-r border-white/20 px-8 py-5">
          <p className="text-sm font-medium text-white/80">
            Check-Out
          </p>

          <input
            type="date"
            className="mt-1 bg-transparent text-xl font-semibold text-white outline-none [&::-webkit-calendar-picker-indicator]:invert"
          />
        </div>

        {/* Guests */}
        <div className="flex flex-col justify-center px-8 py-5">
          <p className="text-sm font-medium text-white/80">
            Guests
          </p>

          <select className="mt-1 bg-transparent text-xl font-semibold text-white outline-none">
            <option className="text-black">1 Guest</option>
            <option className="text-black">2 Guests</option>
            <option className="text-black">4 Guests</option>
            <option className="text-black">6 Guests</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="flex items-center justify-center p-2">
          <button className="flex h-full w-full items-center justify-center rounded-[28px] bg-[#8B0025] text-white transition hover:bg-[#73001e]">
            <ArrowRight size={34} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  );
}