import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { RiArrowDownWideLine } from "react-icons/ri";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import { CiCircleRemove } from "react-icons/ci";
import Cardfragment from "./CardFragment";
import { useRouter } from "next/router";
import { useSearchParams } from "next/navigation";

const FarmProductLPage = ({ count, FHList, place }) => {
    const searchParams = useSearchParams();
  const selectedCity = searchParams.get("city") || "";
  console.log(selectedCity,"selectedCity");
  
  const [mobileC, setMobileC] = useState(false);
  const [showDrop, setShowDrop] = useState(false);
  const [placeNow, setPlaceNow] = useState(place ? place : 'Hyderabad');
  const dropdownRef = useRef(null); // Create a ref for the dropdown

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBHK, setSelectedBHK] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const router = useRouter();
  useEffect(() => {
    if (window.innerWidth < 700) {
      setMobileC(true);
    }
  }, []);

  useEffect(() => {
    const savedScroll = sessionStorage.getItem('farmhouse_scroll');
    if (savedScroll) {
      window.scrollTo(0, parseInt(savedScroll));
      sessionStorage.removeItem('farmhouse_scroll'); // optional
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

  const handleSelect = (city) => {
    setPlaceNow(city);
    setShowDrop(false);
  };

  const sortedData = FHList?.sort((a, b) => a.property_price - b.property_price);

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

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBHK("");
    setPriceRange("");
    setSortOrder("asc");
    router.replace(router.pathname, undefined, { shallow: true });
  };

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
    <div className="">
      {/* Heading */}
      <div className="space-y-2 lg:px-20 py-6 lg:py-0 lg:pt-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 flex flex-wrap items-center gap-x-2.5 leading-tight">
          <span>Top FarmHouses In</span>
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent inline-block pb-1">
            {selectedCity}
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-xl text-gray-600 lg:pt-2 font-medium">
          Get Very Low prices Compar--ed To Others
        </p>
      </div>

      <div className="w-full py-4 lg:py-10 px-4 md:px-8 lg:px-12 flex flex-wrap gap-3 text-black justify-center md:justify-start items-center lg:px-20">
        <input
          type="text"
          placeholder="Search Farmhouse"
          className="px-4 py-3 border-2 border-gray-300 rounded-md text-sm w-full md:max-w-sm h-12"
          value={searchTerm}
          onChange={(e) => {
            const value = e.target.value;
            setSearchTerm(value);
            updateQueryParams('search', value);
          }}
        />
        <select
          className="px-4 py-2 border border-gray-300 rounded-md text-sm h-12 min-w-[120px]"
          value={selectedBHK}
          onChange={(e) => {
            const value = e.target.value;
            setSelectedBHK(value);
            updateQueryParams('bhk', value);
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
        <select
          className="px-4 py-2 border border-gray-300 rounded-md text-sm h-12 min-w-[140px]"
          value={priceRange}
          onChange={(e) => {
            const value = e.target.value;
            setPriceRange(value);
            updateQueryParams('price', value);
          }}
        >
          <option value="">All Prices</option>
          <option value="6-8">6K - 8K</option>
          <option value="8-10">8K - 10K</option>
          <option value="10-12">10K - 12K</option>
          <option value="12-14">12K - 14K</option>
          <option value="14-18">14K - 18K</option>
        </select>
        <select
          className="px-4 py-2 border border-gray-300 rounded-md text-sm h-12 min-w-[150px]"
          value={sortOrder}
          onChange={(e) => {
            const value = e.target.value;
            setSortOrder(value);
            updateQueryParams('sort', value);
          }}
        >
          <option value="asc">Sort: Low to High</option>
          <option value="desc">Sort: High to Low</option>
        </select>
        <button
          onClick={clearFilters}
          className="px-4 py-2 border border-gray-300 lg:hover:bg-red-300 rounded-md text-sm flex gap-x-1 justify-center items-center h-12 whitespace-nowrap"
        >
          <span>Clear All Filters</span>  <span><CiCircleRemove size={20} color="red" /></span>
        </button>
      </div>

      {/* Farmhouse Cards */}
      <div className="flex flex-wrap xl:gap-x-12 xl:gap-y-8 md:gap-x-6 md:gap-y-6 gap-y-6 lg:items-stretch justify-ceter xl:px-20 md:px-8 px-4 lg:pt-4">
        {filteredData?.slice(
          0,
          searchTerm || selectedBHK || priceRange ? filteredData?.length : (count ? filteredData?.length : mobileC ? 10 : 12)
        ).map((item, index) => (
          <Cardfragment key={item.id || item.property_id || index} item={item} index={index} place={place} />
        ))}
      </div>

      {(filteredData?.length < 1) && (
        <p className="text-lg font-semibold text-red-500 text-center py-8 flex flex-col gap-y-4 justify-center items-center">
          <span><Image alt="famhouses for rent" width={100} height={100} src={'/notfound.webp'} /></span>
          <span>Sorry! No Farmhouses</span>
        </p>
      )}

      {/* View All */}
      <div className={`${count?.length ? 'hidden' : 'block'} text-center cuso py-4 lg:px-2 px-10 flex justify-center items-center`}>
        <Link href={`${place == 'hyderabad' ? '' : place}/explore-all-farmhouses-in-${place?.toLowerCase() || 'hyderabad'}`} className="flex flex-col items-center spinner-border text-lg lg:text-2xl font-bold text-[#556ee6] w-full lg:w-96 py-8 rounded-full capitalize">
          <p>View all farm houses</p>
          <RiArrowDownWideLine className="animate-pulse text-black" size={40} />
        </Link>
      </div>
    </div>
  );
};

export default FarmProductLPage;
