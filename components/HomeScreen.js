"use client";

import Image from "next/image";

const cities = [
  {
    name: "Hyderabad",
    icon: "/cities/hyderabad.svg",
  },
  {
    name: "Goa",
    icon: "/cities/goa.svg",
  },
  {
    name: "Coorg",
    icon: "/cities/coorg.svg",
  },
  {
    name: "Kasauli",
    icon: "/cities/kasauli.svg",
  },
  {
    name: "Jaipur",
    icon: "/cities/jaipur.svg",
  },
  {
    name: "Udaipur",
    icon: "/cities/udaipur.svg",
  },
  {
    name: "Alappuzha",
    icon: "/cities/alappuzha.svg",
  },
  {
    name: "Bangalore",
    icon: "/cities/bangalore.svg",
  },
  {
    name: "Lonavala",
    icon: "/cities/lonavala.svg",
  },
  {
    name: "Rishikesh",
    icon: "/cities/rishikesh.svg",
  },
];

export default function CitySelector() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/bg.jpg')",
        }}
      />

      {/* Blur Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md" />

      {/* Card */}
      <div className="relative flex min-h-screen items-center justify-center px-5">
        <div className="w-full max-w-4xl rounded-[30px] bg-white p-10 shadow-2xl">

          <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
            Please Select City
          </h2>

          <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">

            {cities.map((city) => (
              <button
                key={city.name}
                className="group flex flex-col items-center transition duration-300"
              >
                <div className="relative h-16 w-16 transition group-hover:scale-110">
                  <Image
                    src={city.icon}
                    alt={city.name}
                    fill
                    className="object-contain"
                  />
                </div>

                <span className="mt-3 text-sm font-medium text-gray-700 group-hover:text-violet-700">
                  {city.name}
                </span>
              </button>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}