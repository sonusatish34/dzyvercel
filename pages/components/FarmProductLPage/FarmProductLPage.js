import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { RiArrowDownWideLine } from "react-icons/ri";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import 'swiper/css';
import { CiCircleRemove } from "react-icons/ci";
import { FaChevronDown } from "react-icons/fa";
import Cardfragment from './CardFragment'
import  handleStoreRedirect  from "@/utils/redirectUtils";
import { useRouter } from "next/router";
const FarmProductLPage = ({ count, FHList, place }) => {
    const router = useRouter();
    const [mobileC, setMobileC] = useState(false);
    const [showDrop, setShowDrop] = useState(false);
    const [placeNow, setPlaceNow] = useState(place ? place : 'Hyderabad');
    const dropdownRef = useRef(null); // Create a ref for the dropdown

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBHK, setSelectedBHK] = useState('');
    const [priceRange, setPriceRange] = useState('');
    const [sortOrder, setSortOrder] = useState('asc');

    const sortedData = FHList?.sort(
        (a, b) => a.property_price - b.property_price
    );

    const groupByPrice = sortedData?.reduce((acc, curr) => {
        const price = curr?.property_price;
        if (!acc[price]) {
            acc[price] = [];
        }
        acc[price].push(curr);
        return acc;
    }, {});

    const filteredData = sortedData
        ?.filter((item) =>
            item.property_name.toLowerCase().includes(searchTerm.toLowerCase())
        )
        ?.filter((item) => {
            if (!selectedBHK) return true;
            return `${item.no_of_bedrooms}` === selectedBHK;
        })
        ?.filter((item) => {
            if (!priceRange) return true;
            const price = item.property_price;
            const [min, max] = priceRange.split('-').map(Number);
            return price >= min * 1000 && price <= max * 1000;
        })
        ?.sort((a, b) => {
            return sortOrder === 'asc'
                ? a.property_price - b.property_price
                : b.property_price - a.property_price;
        });

    const handleSelect = (city) => {
        setPlaceNow(city);
        setShowDrop(false);
    };

    const clearFilters = () => {
        setSearchTerm("");
        setSelectedBHK("");
        setPriceRange("");
        setSortOrder("asc");
        router.replace(router.pathname, undefined, { shallow: true });
    };


    useEffect(() => {
        const savedScroll = sessionStorage.getItem('farmhouse_scroll');
        if (savedScroll) {
            window.scrollTo(0, parseInt(savedScroll));
            sessionStorage.removeItem('farmhouse_scroll');
        }
    }, []);

    // Close dropdown when clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDrop(false);
            }
        };

        // Add event listener for outside click
        document.addEventListener("mousedown", handleClickOutside);

        // Cleanup the event listener on component unmount
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const updateQueryParams = (key, value) => {
        const query = { ...router.query };
        if (value) {
            query[key] = value;
        } else {
            delete query[key];
        }
        router.replace({
            pathname: router.pathname,
            query,
        }, undefined, { shallow: true });
    };
    useEffect(() => {
        if (router.query.bhk) setSelectedBHK(router.query.bhk);
        if (router.query.price) setPriceRange(router.query.price);
        if (router.query.sort) setSortOrder(router.query.sort);
        if (router.query.search) setSearchTerm(router.query.search);
    }, [router.query]);


    return (
        <>
           <div className="w-full max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
    {/* Header Section */}
    <div className="mb-5 text-left">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
        <span>Top FarmHouses In</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 font-extrabold capitalize">
          {place || "Hyderabad"}
        </span>
      </h2>
      <p className="mt-1 text-sm text-gray-500 font-medium">
        Unbeatable prices compared to market rates
      </p>
    </div>

    {/* Filter Bar Section */}
    <div className="w-full mb-6 flex flex-col gap-3 md:flex-row md:items-center md:flex-wrap">
      {/* Search Input - Full Width on Mobile */}
      <div className="w-full md:max-w-xs relative">
        <input
          type="text"
          placeholder="Search farmhouse name or location..."
          className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => {
            const value = e.target.value;
            setSearchTerm(value);
            updateQueryParams("search", value);
          }}
        />
      </div>

      {/* Filter Selects Grid for Mobile (2 Columns) */}
      <div className="grid grid-cols-2 gap-2.5 w-full md:flex md:w-auto md:flex-1 md:items-center">
        {/* BHK Select */}
        <select
          className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-sm cursor-pointer"
          value={selectedBHK}
          onChange={(e) => {
            const value = e.target.value;
            setSelectedBHK(value);
            updateQueryParams("bhk", value);
          }}
        >
          <option value="">All BHK</option>
          <option value="1">1 BHK</option>
          <option value="2">2 BHK</option>
          <option value="3">3 BHK</option>
          <option value="4">4 BHK</option>
          <option value="5">5 BHK</option>
          <option value="6">6 BHK</option>
          <option value="7">7 BHK</option>
        </select>

        {/* Price Range Select */}
        <select
          className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-sm cursor-pointer"
          value={priceRange}
          onChange={(e) => {
            const value = e.target.value;
            setPriceRange(value);
            updateQueryParams("price", value);
          }}
        >
          <option value="">All Prices</option>
          <option value="6-8">6K - 8K</option>
          <option value="8-10">8K - 10K</option>
          <option value="10-12">10K - 12K</option>
          <option value="12-14">12K - 14K</option>
          <option value="14-18">14K - 18K</option>
        </select>

        {/* Sort Order Select */}
        <select
          className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all shadow-sm cursor-pointer"
          value={sortOrder}
          onChange={(e) => {
            const value = e.target.value;
            setSortOrder(value);
            updateQueryParams("sort", value);
          }}
        >
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>

        {/* Clear Filters Button */}
        <button
          onClick={clearFilters}
          className="w-full active:scale-[0.98] px-3 py-2.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-xl text-sm font-medium flex items-center justify-center gap-1.5 transition-all shadow-sm"
        >
          <span>Clear All</span>
          <CiCircleRemove className="text-lg text-red-500 shrink-0" />
        </button>
      </div>
    </div>

    {/* Content Loop Section */}
    {searchTerm?.length >= 1 || selectedBHK || priceRange ? (
      filteredData
        ?.slice(
          0,
          searchTerm || selectedBHK || priceRange
            ? filteredData?.length
            : count
            ? filteredData?.length
            : mobileC
            ? 10
            : 12
        )
        .map((item, index) => (
          <Cardfragment
            key={item.property_id || index}
            item={item}
            index={index}
            place={place}
          />
        ))
    ) : (
      groupByPrice &&
      typeof groupByPrice === "object" &&
      Object?.keys(groupByPrice)
        .sort((a, b) => a - b)
        ?.map((priceKey) => (
          <div
            key={priceKey}
            className="slider-container flex flex-col justify-center h-fit mx-auto py-2"
          >
            {groupByPrice[priceKey].length > 1 ? (
              <div>
                {priceKey === "10000" && (
                  <div className="pb-6">
                    <Link href={"tel:9111911162"}>
                      <Image
                        className="w-full h-auto rounded-xl shadow-sm"
                        src={"/offers/firstbook.webp"}
                        alt={"Dozzy App For Farmhouse Booking"}
                        width={1000}
                        height={1000}
                        unoptimized
                      />
                    </Link>
                  </div>
                )}
                {priceKey === "15000" && (
                  <div onClick={handleStoreRedirect} className="pb-6 cursor-pointer">
                    <Image
                      className="w-full h-auto rounded-xl shadow-sm"
                      src={"/offers/newuserdozzy2.webp"}
                      alt={"Dozzy App For Farmhouse Booking"}
                      width={1000}
                      height={1000}
                      unoptimized
                    />
                  </div>
                )}
                <Swiper
                  modules={[Autoplay]}
                  loop={true}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  slidesPerView={1}
                  onTouchStart={(swiper) => swiper.autoplay.stop()}
                  onTouchEnd={(swiper) => swiper.autoplay.start()}
                  style={{ maxWidth: "800px", margin: "auto" }}
                >
                  {groupByPrice[priceKey].map((item, index) => (
                    <SwiperSlide
                      key={item.id || item.property_id || index}
                    >
                      <Cardfragment
                        item={item}
                        index={index}
                        place={place}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            ) : (
              groupByPrice[priceKey].map((item, index) => (
                <Cardfragment
                  key={item.id || item.property_id || index}
                  item={item}
                  index={index}
                  place={place}
                />
              ))
            )}
          </div>
        ))
    )}

    {/* Empty State */}
    {filteredData?.length < 1 && (
      <div className="text-center py-12 flex flex-col items-center justify-center gap-3">
        <Image
          alt="No farmhouses found"
          width={120}
          height={120}
          src={"/notfound.webp"}
          className="opacity-80"
          unoptimized
        />
        <p className="text-base font-semibold text-gray-700">
          Sorry! No Farmhouses Found
        </p>
      </div>
    )}

    {/* View All Button */}
    <div
      className={`${
        count?.length ? "hidden" : "flex"
      } text-center py-8 justify-center items-center`}
    >
      <Link
        href={`${
          place === "hyderabad" ? "" : place
        }/explore-all-farmhouses-in-${
          place ? place.toLowerCase() : "hyderabad"
        }`}
        className="group flex flex-col items-center justify-center gap-1 text-base font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 active:scale-95 w-full max-w-sm py-3.5 px-6 rounded-2xl transition-all border border-indigo-100 shadow-sm capitalize"
      >
        <span>View all farm houses</span>
        <RiArrowDownWideLine className="animate-bounce text-indigo-600 text-xl" />
      </Link>
    </div>
  </div>
        </>
    );
};

export default FarmProductLPage;
