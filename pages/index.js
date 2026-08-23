import Head from "next/head";
import dynamic from "next/dynamic";
import { Suspense, useState, useEffect, startTransition } from "react";
import { useRouter } from "next/router";
import handleStoreRedirect from "@/utils/redirectUtils";
import Image from "next/image";
import HomeStay from './components/HomeStay';

// Above-the-fold list components
import FHLPage from './components/FarmProductLPage/FHLPage';
import FarmProductLPage from './components/FarmProductLPage/FarmProductLPage';
import HeroSection from "./components/HeroSection";
import SmoothScroll from "./components/SmoothScroll";
import CitySelector from "./components/CitySelector";

// Below-the-fold components (Lazy loaded dynamically)
const HomeBanner = dynamic(() => import('./components/HomeBanner.js/HomeBanner'), { ssr: false });
const FarmStarts = dynamic(() => import('./components/FarmStarts/FarmStarts'), { ssr: false });
const CareGuests = dynamic(() => import('./components/CareGuests/CareGuests'), { ssr: false });
const FAQComponent = dynamic(() => import('./components/FAQComponent/FAQComponent'), { ssr: false });

export default function Home() {
  const router = useRouter();
  const { city } = router.query;

  const skeletonStyle = "bg-gray-200 animate-pulse h-[300px] w-full rounded-lg";
  const [filteredFHS, setFilteredFHS] = useState([]);
  const [loading, setLoading] = useState(true);

  const selectedCity = typeof city === "string" ? city : "Hyderabad";
  const canonicalUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.dozzy.com";

  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      try {
        const region = encodeURIComponent(selectedCity);
        const response = await fetch(
          `/api/properties?property_region=${region}`,
          {
            method: "GET",
          }
        );

        if (!response.ok) {
          const errorBody = await response.text();
          throw new Error(`API proxy request failed with status: ${response.status} - ${errorBody}`);
        }

        const result = await response.json();
        if (!result || !result.data || !Array.isArray(result.data)) {
          throw new Error("API proxy returned invalid data.");
        }

        const processedFHS = result.data
          .filter((car) => car.property_price && car.property_price !== 0)
          .map((car) => {
            return {
              property_price: car.property_price,
              no_of_bedrooms: car.no_of_bedrooms,
              customer_night_prices: car.customer_night_prices,
              images:
                car?.duplicate_farmhouse_front_view ||
                car?.farmhouse_front_view ||
                null,
              link: `/${car.property_id}`,
              area_name: car.area_name,
              property_name: `Dozzy ${car.property_id}`,
            };
          });

        startTransition(() => {
          setFilteredFHS(processedFHS);
        });
      } catch (error) {
        console.error("Error fetching properties on client:", error);
        setFilteredFHS([]);
      } finally {
        setLoading(false);
      }
    }

    if (router.isReady) {
      fetchProperties();
    }
  }, [selectedCity, router.isReady]);

  return (
    <div className="text-black">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Private Farmhouse Rental @ 6K/Day - Cheapest FarmStay Near U</title>
        <meta name="robots" content="index, follow" />
        <meta name="description" content="1 Day Free Farmhouse @ New User - Full Privacy for Couples & Friends – Private Swimming Pool - Box Cricket - Cycling - Private Theater - Kayaking" />
        <meta property="og:title" content="Private Farmhouse Rental @ 6K/Day - Cheapest FarmStay Near U" />
        <meta name="og:description" content="1 Day Free Farmhouse @ New User - Full Privacy for Couples & Friends – Private Swimming Pool - Box Cricket - Cycling - Private Theater - Kayaking" />
        <link rel="canonical" href={canonicalUrl} />
      </Head>
      <SmoothScroll>


        <main>
          
          <div>
            <HeroSection />

            <div className="w-full min-h-[400px]">
              {loading ? (
                <div className={skeletonStyle} />
              ) : (
                <HomeStay list={filteredFHS} />
              )}
            </div>

            {/* HomeBanner */}
            <div className="w-full min-h-[400px]">
              <Suspense fallback={<div className={skeletonStyle} />}>
                <HomeBanner />
              </Suspense>
            </div>

            {/* FarmStarts */}
            <div className="w-full min-h-[400px]">
              <Suspense fallback={<div className={skeletonStyle} />}>
                <FarmStarts />
              </Suspense>
            </div>

            {/* FAQ Section */}
            <div className="w-full">
              <Suspense fallback={<div className="min-h-[500px] animate-pulse bg-gray-100" />}>
                <FAQComponent />
              </Suspense>
            </div>

            {/* CareGuests */}
            <div className="w-full min-h-[300px]">
              <Suspense fallback={<div className={skeletonStyle} />}>
                <CareGuests />
              </Suspense>
            </div>
          </div>
        </main>


        <HeroSection />

        <div className="w-full min-h-[400px]">
          {loading ? (
            <div className={skeletonStyle} />
          ) : (
            <HomeStay list={filteredFHS} />
          )}
        </div>

        {/* HomeBanner */}
        <div className="w-full min-h-[400px]">
          <Suspense fallback={<div className={skeletonStyle} />}>
            <HomeBanner />
          </Suspense>
        </div>

        {/* FarmStarts */}
        <div className="w-full min-h-[400px]">
          <Suspense fallback={<div className={skeletonStyle} />}>
            <FarmStarts />
          </Suspense>
        </div>

        {/* FAQ Section */}
        <div className="w-full">
          <Suspense fallback={<div className="min-h-[500px] animate-pulse bg-gray-100" />}>
            <FAQComponent />
          </Suspense>
        </div>

        {/* CareGuests */}
        <div className="w-full min-h-[300px]">
          <Suspense fallback={<div className={skeletonStyle} />}>
            <CareGuests />
          </Suspense>
        </div>

      </SmoothScroll>
    </div>
  );
}