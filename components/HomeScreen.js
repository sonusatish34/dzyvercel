"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const cities = [
  { name: "Hyderabad", icon: "/places/North_Goa.png", count: "120+ Stays" },
  { name: "Goa", icon: "/places/North_Goa.png", count: "350+ Stays" },
  { name: "Coorg", icon: "/places/North_Goa.png", count: "80+ Stays" },
  { name: "Kasauli", icon: "/places/North_Goa.png", count: "45+ Stays" },
  { name: "Jaipur", icon: "/places/North_Goa.png", count: "190+ Stays" },
  { name: "Udaipur", icon: "/places/North_Goa.png", count: "150+ Stays" },
  { name: "Alappuzha", icon: "/places/North_Goa.png", count: "60+ Stays" },
  { name: "Bangalore", icon: "/places/North_Goa.png", count: "210+ Stays" },
  { name: "Lonavala", icon: "/places/North_Goa.png", count: "110+ Stays" },
  { name: "Rishikesh", icon: "/places/North_Goa.png", count: "95+ Stays" },
];

const propertyTypes = [
  { id: "Farmhouse", label: "Farmhouse", icon: "🌿", desc: "Private nature retreats" },
  { id: "Villa", label: "Luxury Villa", icon: "🏡", desc: "Premium private stays" },
];

export default function CitySelector() {
  const router = useRouter();

  const [selectedCity, setSelectedCity] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const handleContinue = () => {
    if (!selectedCity || !selectedType) return;
    router.push(`/home?city=${selectedCity}&type=${selectedType}`);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-50 font-sans text-zinc-900">
      {/* Light Clean Overlay over Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/Website footer image.png')" }}
        />
        <div className="absolute inset-0 bg-slate-900/40" />
      </div>

      {/* Main Container locked to screen height */}
      <div className="relative z-10 flex h-full flex-col justify-between px-4 py-4 md:px-8 md:py-6">
        
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto flex w-full max-w-4xl items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            {/* <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 font-bold text-white text-sm tracking-widest shadow-sm">
              D
            </span> */}
            <span className="md:text-base lg:text-2xl text-sm font-bold tracking-wider text-white">DOZZY</span>
          </div>
          <span className="rounded-full bg-white/90 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
            Exclusive Retreats
          </span>
        </motion.header>

        {/* Center Panel */}
        <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center py-2">
          
          {/* Header Typography */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-3 text-center"
          >
            <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl">
              Select Your Destination
            </h1>
            <p className="mt-1 text-xs font-medium text-slate-100 sm:text-sm drop-shadow-sm">
              Discover handpicked luxury stays across top regions
            </p>
          </motion.div>

          {/* Clean Solid White Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl max-w-5xl"
          >
            {/* Step 1: Destination Selection */}
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Choose City
              </span>
              {selectedCity && (
                <span className="text-xs font-semibold text-violet-600">
                  Selected: {selectedCity}
                </span>
              )}
            </div>

            {/* City Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
              {cities.map((city) => {
                const isSelected = selectedCity === city.name;
                return (
                  <button
                    key={city.name}
                    onClick={() => setSelectedCity(city.name)}
                    className={`group relative flex h-32 w-32  overflow-hidden rounded-xl border p-1 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-violet-600 bg-violet-50 ring-2 ring-violet-600/30"
                        : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/80"
                    }`}
                  >
                    <Image
                      src={city.icon}
                      alt={city.name}
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                    {/* <div className="relative z-10 flex h-full w-full flex-col justify-end p-1">
                      <p className="text-xs font-bold text-white leading-tight">
                        {city.name}
                      </p>
                      <p className="text-[9px] text-slate-200">{city.count}</p>
                    </div> */}

                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-[9px] font-bold text-white shadow-sm">
                        ✓
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Step 2: Property Type */}
            <div className="mt-4 border-t border-slate-100 pt-3.5">
              <span className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Select Property Type
              </span>

              <div className="grid grid-cols-2 gap-2.5">
                {propertyTypes.map((type) => {
                  const isSelected = selectedType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-violet-600 bg-violet-50/70 ring-2 ring-violet-600/30"
                          : "border-slate-200 bg-slate-50 hover:border-slate-300 hover:bg-slate-100/80"
                      }`}
                    >
                      <span className="text-lg">{type.icon}</span>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{type.label}</p>
                        <p className="text-[10px] font-medium text-slate-500">{type.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="mt-4 flex justify-center">
              <button
                onClick={handleContinue}
                disabled={!selectedCity || !selectedType}
                className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 sm:w-2/3 ${
                  selectedCity && selectedType
                    ? "bg-violet-600 text-white hover:bg-violet-700 active:scale-[0.99] shadow-md shadow-violet-600/20"
                    : "cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400"
                }`}
              >
                <span>Continue to Search</span>
                <span className="text-xs">→</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="text-center text-[10px] font-medium text-slate-300">
          © {new Date().getFullYear()} DOZZY Stays Inc. All rights reserved.
        </footer>
      </div>
    </section>
  );
}