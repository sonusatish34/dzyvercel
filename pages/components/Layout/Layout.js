import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import CitySelector from '../CitySelector';
import { Montserrat, Fraunces, Manrope } from "next/font/google";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["500","600"], variable: "--font-fraunces" });
const manrope = Manrope({ subsets: ["latin"], weight: ["500","600","700"], variable: "--font-manrope" });
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const Layout = ({ children }) => {
  const router = useRouter();
  const [hasSearched, setHasSearched] = useState(false);
  const [searchParams, setSearchParams] = useState({ city: "", type: "" });
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    if (!router.isReady) return;

    const { city, type } = router.query;

    // Check if query parameters exist in the URL (e.g. refresh or direct link)
    if (city && type) {
      setSearchParams({ city: String(city), type: String(type) });
      setHasSearched(true);
    } else {
      // Check optional persistent storage backup
      const savedCity = localStorage.getItem("selectedCity");
      const savedType = localStorage.getItem("selectedType");

      if (savedCity && savedType) {
        setSearchParams({ city: savedCity, type: savedType });
        setHasSearched(true);
      } else {
        setHasSearched(false);
      }
    }
    setIsInitializing(false);
  }, [router.isReady, router.query]);

  const handleSearchSubmit = ({ city, type }) => {
    localStorage.setItem("selectedCity", city);
    localStorage.setItem("selectedType", type);
    setSearchParams({ city, type });
    setHasSearched(true);
  };

  // Prevent flicker during router hydration
  if (isInitializing) {
    return null; // Or render a light loader component
  }

  return (
    <div className={`flex flex-col min-h-screen ${montserrat.className} ${fraunces.variable} ${manrope.variable}`}>
      {!hasSearched ? (
        <CitySelector onContinue={handleSearchSubmit} />
      ) : (
        <div className="flex flex-col min-h-screen">
          <Header searchParams={searchParams} />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      )}
    </div>
  );
};

export default Layout;