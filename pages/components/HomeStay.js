import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { 
  FaMapMarkerAlt, 
  FaCar, 
  FaWifi, 
  FaFilter, 
  FaTimes, 
  FaSortAmountDown, 
  FaSearch, 
  FaShieldAlt, 
  FaCheckCircle, 
  FaHeadset, 
  FaChevronLeft, 
  FaChevronRight 
} from 'react-icons/fa';
import { FaRotateLeft } from 'react-icons/fa6';
import { MdElevator } from 'react-icons/md';
import Link from 'next/link';

const HomeStay = ({ list = [] }) => {
  // Search & Filter & Sort States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBhk, setSelectedBhk] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'low-high' | 'high-low' | 'default'
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const priceRanges = [
    { label: '₹4,000 - ₹5,000', min: 4000, max: 5000 },
    { label: '₹6,000 - ₹8,000', min: 6000, max: 8000 },
    { label: '₹10,000 - ₹12,000', min: 10000, max: 12000 },
    { label: '₹14,000 - ₹16,000', min: 14000, max: 16000 },
    { label: 'Above ₹20,000', min: 20000, max: Infinity },
  ];

  const bhkOptions = [2, 3, 5, 6];

  // Lock body scroll when mobile filter sidebar is open
  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileFilterOpen]);

  // Helper to extract BHK from item
  const getBhkCount = (item) => {
    if (item.bhk) return Number(item.bhk);
    const match = item.property_name?.match(/(\d+)\s*-?\s*BHK/i);
    return match ? parseInt(match[1], 10) : null;
  };

  // Helper to extract Price numeric value safely
  const getPrice = (item) => {
    if (typeof item.property_price === 'number') return item.property_price;
    if (typeof item.property_price === 'string') {
      return parseFloat(item.property_price.replace(/,/g, '')) || 0;
    }
    return 0;
  };

  // Filtered & Sorted List
  const filteredList = useMemo(() => {
    let result = [...list];

    // 0. Search Term Filter (Name or Area)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (item) =>
          item.property_name?.toLowerCase().includes(term) ||
          item.area_name?.toLowerCase().includes(term)
      );
    }

    // 1. Filter by BHK
    if (selectedBhk) {
      result = result.filter((item) => {
        const bhk = getBhkCount(item);
        if (selectedBhk === 6) return bhk >= 6; // 6 or more
        return bhk === selectedBhk;
      });
    }

    // 2. Filter by Price Range
    if (selectedPriceRange) {
      const range = priceRanges.find((r) => r.label === selectedPriceRange);
      if (range) {
        result = result.filter((item) => {
          const price = getPrice(item);
          return price >= range.min && price <= range.max;
        });
      }
    }

    // 3. Sorting Logic
    if (sortBy === 'low-high') {
      result.sort((a, b) => getPrice(a) - getPrice(b));
    } else if (sortBy === 'high-low') {
      result.sort((a, b) => getPrice(b) - getPrice(a));
    }

    return result;
  }, [list, searchTerm, selectedBhk, selectedPriceRange, sortBy]);

  // Reset page to 1 whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedBhk, selectedPriceRange, sortBy]);

  // Calculate Pagination Slices
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedList = useMemo(() => {
    return filteredList.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredList, startIndex, itemsPerPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 150, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedBhk('');
    setSelectedPriceRange('');
    setSortBy('default');
  };

  const hasActiveFilters = searchTerm || selectedBhk || selectedPriceRange || sortBy !== 'default';

  return (
    <div className="w-full px-4 lg:px-20 py-8">
      {/* Mobile Top Header for Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
        <p className="text-xs font-medium text-gray-600">
          Showing <span className="font-semibold text-gray-900">{filteredList.length}</span> properties
        </p>
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-md active:scale-95 transition-all"
        >
          <FaFilter /> Filter Properties
          {hasActiveFilters && (
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          )}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start w-full">
        {/* ===================================================== */}
        {/* SIDEBAR FILTERS (MOBILE SCROLLING FIXED)             */}
        {/* ===================================================== */}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 flex flex-col h-full max-h-screen w-80 bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:h-auto lg:max-h-none lg:w-72 lg:shrink-0 lg:shadow-none lg:translate-x-0 lg:bg-transparent
            ${isMobileFilterOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          {/* Mobile Drawer Fixed Top Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-white lg:hidden shrink-0">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gray-50 text-gray-900">
                <FaFilter className="text-xs" />
              </div>
              <h2 className="text-sm font-bold text-gray-900">Filter Properties</h2>
            </div>
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="p-2 text-gray-500 hover:text-gray-800 rounded-lg bg-gray-100 active:scale-95 transition-all"
            >
              <FaTimes />
            </button>
          </div>

          {/* Scrollable Container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6 overscroll-contain touch-pan-y lg:p-0">
            {/* Filter Controls Box */}
            <div className="bg-white lg:rounded-2xl lg:border lg:border-gray-100 lg:p-5 lg:shadow-sm">
              {/* Desktop Header Only */}
              <div className="hidden lg:flex items-center justify-between pb-4 mb-5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-gray-50 text-gray-900">
                    <FaFilter className="text-xs" />
                  </div>
                  <h2 className="text-sm font-bold text-gray-900">Filter Properties</h2>
                </div>
              </div>

              {/* Sort By Section */}
              <div className="mb-5">
                <label className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
                  <FaSortAmountDown className="text-gray-400" /> Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-800 text-xs font-medium rounded-xl p-2.5 focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                >
                  <option value="default">Featured / Default</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                </select>
              </div>

              {/* BHK Options Filter */}
              <div className="mb-5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
                  Bedrooms (BHK)
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {bhkOptions.map((bhk) => {
                    const isSelected = selectedBhk === bhk;
                    return (
                      <button
                        key={bhk}
                        onClick={() => setSelectedBhk(isSelected ? '' : bhk)}
                        className={`py-2 text-[11px] font-medium rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-black text-white border-black shadow-xs scale-105'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        {bhk === 6 ? '6+ BHK' : `${bhk} BHK`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
                  Price Range (/Day)
                </label>
                <div className="space-y-1.5">
                  {priceRanges.map((range) => {
                    const isSelected = selectedPriceRange === range.label;
                    return (
                      <button
                        key={range.label}
                        onClick={() => setSelectedPriceRange(isSelected ? '' : range.label)}
                        className={`w-full text-left px-3 py-2 text-xs font-medium rounded-xl border transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#556ee6] text-white border-black shadow-xs'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <span>{range.label}</span>
                        {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white"></span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop Clear Filter Button */}
              {hasActiveFilters && (
                <div className="hidden lg:block pt-3 border-t border-gray-100">
                  <button
                    onClick={handleReset}
                    className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-gray-600 hover:text-black py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
                  >
                    <FaRotateLeft className="text-[10px]" /> Clear All Filters
                  </button>
                </div>
              )}
            </div>

            {/* WHY CHOOSE DOZZY WIDGET */}
            <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-900 to-gray-800 p-5 text-white shadow-md">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-4 border-b border-gray-700/60 pb-2">
                Why Choose Dozzy?
              </h3>
              
              <div className="space-y-3.5 text-xs">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-white/10 rounded-lg text-emerald-400 shrink-0 mt-0.5">
                    <FaCheckCircle className="text-xs" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">100% Verified Stays</p>
                    <p className="text-[11px] text-gray-400">Inspected properties for guaranteed quality & safety.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-white/10 rounded-lg text-blue-400 shrink-0 mt-0.5">
                    <FaShieldAlt className="text-xs" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Zero Hidden Charges</p>
                    <p className="text-[11px] text-gray-400">Transparent pricing with no unexpected fees.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-white/10 rounded-lg text-purple-400 shrink-0 mt-0.5">
                    <FaHeadset className="text-xs" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">24/7 Concierge Support</p>
                    <p className="text-[11px] text-gray-400">Dedicated assistance throughout your entire stay.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Drawer Fixed Bottom Action Bar */}
          <div className="p-4 border-t border-gray-100 bg-white flex items-center gap-3 lg:hidden shrink-0">
            {hasActiveFilters && (
              <button
                onClick={handleReset}
                className="flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-gray-700 bg-gray-100 rounded-xl active:scale-95 transition-all"
              >
                <FaRotateLeft className="text-[10px]" /> Reset
              </button>
            )}
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="flex-1 py-3 text-xs font-bold text-white bg-black rounded-xl shadow-md active:scale-95 transition-all"
            >
              Apply Filters ({filteredList.length})
            </button>
          </div>
        </aside>

        {/* Mobile Backdrop Overlay */}
        {isMobileFilterOpen && (
          <div
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          ></div>
        )}

        {/* ===================================================== */}
        {/* MAIN CONTENT AREA / GRID                             */}
        {/* ===================================================== */}
        <div className="flex-1 w-full">
          {/* SEARCH BAR (PLACED DIRECTLY ABOVE ITEMS GRID) */}
          <div className="mb-6 w-full">
            <div className="relative flex items-center shadow-xs rounded-2xl bg-white border border-gray-200 overflow-hidden focus-within:border-black transition-all">
              <div className="pl-4 text-gray-400">
                <FaSearch className="text-sm" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search homestays by name or location (e.g. Goa, Pool Villa)..."
                className="w-full py-3 px-3 text-xs sm:text-sm font-medium text-gray-800 placeholder-gray-400 outline-none bg-transparent"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="pr-4 text-gray-400 hover:text-gray-600 text-xs"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {/* Results Count & Active Filter summary */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <p className="text-xs font-medium text-gray-500">
              Showing <span className="font-bold text-gray-900">{filteredList.length}</span> properties
            </p>

            {hasActiveFilters && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Active filters:</span>
                {searchTerm && (
                  <span className="text-[11px] font-medium bg-gray-100 text-gray-800 px-2.5 py-1 rounded-full">
                    "{searchTerm}"
                  </span>
                )}
                {selectedBhk && (
                  <span className="text-[11px] font-medium bg-gray-100 text-gray-800 px-2.5 py-1 rounded-full">
                    {selectedBhk} BHK
                  </span>
                )}
                {selectedPriceRange && (
                  <span className="text-[11px] font-medium bg-gray-100 text-gray-800 px-2.5 py-1 rounded-full">
                    {selectedPriceRange}
                  </span>
                )}
                <button
                  onClick={handleReset}
                  className="text-xs text-rose-600 underline font-medium ml-2 hover:text-rose-700"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Cards Grid */}
          {paginatedList.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {paginatedList.map((item, index) => (
                  <Link
                    href={`/${item.property_name ? item.property_name.replace(" ", '-') : ''}`}
                    key={item.id || index}
                    className="group overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 w-full flex flex-col justify-between"
                  >
                    {/* Property Image Container */}
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-gray-100">
                      <Image
                        src={item.images || item.image || '/farmhouseandvilla/1.webp'}
                        alt={item.property_name || 'HomeStay Property'}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Carousel Dots Overlay */}
                      <div className="absolute bottom-3 right-3 flex gap-1 rounded-full bg-black/40 px-2 py-1 backdrop-blur-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-white/50"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-white/50"></span>
                        <span className="h-1.5 w-1.5 rounded-full bg-white/50"></span>
                      </div>
                    </div>

                    {/* Card Content Area */}
                    <div className="p-4 flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 truncate tracking-tight">
                          {item.property_name || 'Amayah Rasa | Pet-friendly'}
                        </h3>

                        {/* Location & Pricing Row */}
                        <div className="mt-2 flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-xs text-gray-700">
                            <FaMapMarkerAlt className="text-gray-900 shrink-0 text-[11px]" />
                            <span className="truncate">{item.area_name || 'North Goa'}</span>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold text-gray-900">
                              ₹{getPrice(item).toLocaleString()}{' '}
                              <span className="text-[11px] font-normal text-gray-500">/ Day</span>
                            </div>
                            {item.originalPrice && (
                              <div className="text-[11px] text-gray-400 line-through">
                                ₹{item.originalPrice.toLocaleString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Amenities Bar */}
                      <div className="mt-4 flex items-center gap-4 text-[11px] text-gray-600 border-t border-gray-100 pt-3">
                        <div className="flex items-center gap-1">
                          <FaCar className="text-gray-500 text-xs" />
                          <span>Parking</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <FaWifi className="text-gray-500 text-xs" />
                          <span>Wifi</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <MdElevator className="text-gray-500 text-sm" />
                          <span>Lift</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* MOBILE RESPONSIVE PAGINATION CONTROLS */}
              {totalPages > 1 && (
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 pt-6">
                  <p className="text-xs text-gray-500">
                    Showing <span className="font-semibold text-gray-900">{startIndex + 1}</span> to{' '}
                    <span className="font-semibold text-gray-900">
                      {Math.min(startIndex + itemsPerPage, filteredList.length)}
                    </span>{' '}
                    of <span className="font-semibold text-gray-900">{filteredList.length}</span> properties
                  </p>

                  <div className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      <FaChevronLeft className="text-[10px]" /> Prev
                    </button>

                    {/* Page Numbers */}
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`h-8 w-8 text-xs font-semibold rounded-xl transition-all ${
                            currentPage === page
                              ? 'bg-black text-white shadow-xs'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    {/* Next Button */}
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                    >
                      Next <FaChevronRight className="text-[10px]" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-16 px-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
              <div className="p-3 bg-white rounded-full shadow-xs mb-3 text-gray-400">
                <FaFilter className="text-xl" />
              </div>
              <h3 className="text-sm font-semibold text-gray-900">No properties found</h3>
              <p className="text-xs text-gray-500 mt-1">
                Try adjusting or clearing your filters to see more results.
              </p>
              <button
                onClick={handleReset}
                className="mt-4 px-4 py-2 bg-black text-white text-xs font-semibold rounded-xl shadow-xs"
              >
                Reset Filters & Search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeStay;