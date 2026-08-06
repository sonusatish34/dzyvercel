"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Suspense, useState } from "react";

// Mock Database of Properties
const mockProperties = [
  {
    id: "1",
    title: "The Heritage Palms Retreat",
    city: "Goa",
    type: "Farmhouse",
    price: "₹12,500 / night",
    rating: 4.9,
    reviews: 28,
    image: "/places/North_Goa.png",
    bedrooms: 3,
    guests: 8,
    amenities: ["Private Pool", "Lush Lawn", "Chef Service", "WiFi"],
  },
  {
    id: "2",
    title: "Sunset Bay Luxury Estate",
    city: "Goa",
    type: "Villa",
    price: "₹24,000 / night",
    rating: 4.95,
    reviews: 42,
    image: "/places/North_Goa.png",
    bedrooms: 5,
    guests: 12,
    amenities: ["Sea View", "Infinity Pool", "Jacuzzi", "Full Staff"],
  },
  {
    id: "3",
    title: "Green Meadows Oasis",
    city: "Goa",
    type: "Farmhouse",
    price: "₹9,800 / night",
    rating: 4.7,
    reviews: 15,
    image: "/places/North_Goa.png",
    bedrooms: 2,
    guests: 6,
    amenities: ["Fruit Orchard", "Pet Friendly", "BBQ Area", "Power Backup"],
  },
  {
    id: "4",
    title: "Coorg Mist Organic Farm",
    city: "Coorg",
    type: "Farmhouse",
    price: "₹11,000 / night",
    rating: 4.8,
    reviews: 31,
    image: "/places/North_Goa.png",
    bedrooms: 3,
    guests: 7,
    amenities: ["Coffee Plantation Tour", "Campfire", "Homecooked Meals"],
  },
  {
    id: "5",
    title: "Deccan Manor Villa",
    city: "Hyderabad",
    type: "Villa",
    price: "₹18,000 / night",
    rating: 4.85,
    reviews: 19,
    image: "/places/North_Goa.png",
    bedrooms: 4,
    guests: 10,
    amenities: ["Private Theater", "Swimming Pool", "Billiards Table"],
  },
];

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Extract query parameters from URL
  const selectedCity = searchParams.get("city") || "";
  const selectedType = searchParams.get("type") || "";

  // Active Filter state (initialized with URL parameters)
  const [activeType, setActiveType] = useState(selectedType);

  // Filter properties according to city and type
  const filteredProperties = mockProperties.filter((property) => {
    const matchesCity = selectedCity
      ? property.city.toLowerCase() === selectedCity.toLowerCase()
      : true;
    const matchesType = activeType
      ? property.type.toLowerCase() === activeType.toLowerCase()
      : true;
    return matchesCity && matchesType;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white px-4 py-3 shadow-sm md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-slate-600 transition hover:text-slate-900"
          >
            <span className="text-sm font-bold">← Back to Search</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-violet-600 font-bold text-white text-xs">
              D
            </span>
            <span className="text-base font-bold tracking-wider text-slate-900">
              DOZZY
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        {/* Results Banner Header */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-violet-600">
                Search Results
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {selectedCity ? `${selectedCity} Stays` : "All Stays"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Showing {filteredProperties.length} verified available properties
              </p>
            </div>

            {/* Quick Type Filter Toggle */}
            <div className="flex items-center gap-2 rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setActiveType("Farmhouse")}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                  activeType === "Farmhouse"
                    ? "bg-white text-violet-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🌿 Farmhouse
              </button>
              <button
                onClick={() => setActiveType("Villa")}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition ${
                  activeType === "Villa"
                    ? "bg-white text-violet-600 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🏡 Villas
              </button>
              {activeType && (
                <button
                  onClick={() => setActiveType("")}
                  className="px-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-lg"
              >
                {/* Image Container */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    {property.type}
                  </span>
                  <span className="absolute top-3 right-3 flex items-center gap-1 rounded-md bg-white/90 px-2 py-0.5 text-xs font-bold text-slate-900 backdrop-blur-sm">
                    ★ {property.rating}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {property.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      📍 {property.city} • {property.bedrooms} Bedrooms • Up to {property.guests} Guests
                    </p>

                    {/* Amenities Badges */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {property.amenities.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-400">Starts from</p>
                      <p className="text-base font-bold text-slate-900">
                        {property.price}
                      </p>
                    </div>
                    <button className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-700">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <span className="text-4xl">🏡</span>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              No properties found
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              There are currently no {activeType} options matching "{selectedCity}".
            </p>
            <button
              onClick={() => setActiveType("")}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
            >
              Show All Stays in {selectedCity}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default function HomeSearchResults() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center text-sm font-semibold text-slate-500">
          Loading properties...
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}