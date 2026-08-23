import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import { decryptFernetData } from '@/utils/crypto';
import PropertyGallery from './components/PropertyGallery';
import Link from 'next/link';
// Icons
import { IoWifi } from "react-icons/io5";
import { TbAirConditioning } from "react-icons/tb";
import { FaSwimmingPool } from "react-icons/fa";
import { IoIosTv } from "react-icons/io";
import { MdOutlineSportsVolleyball } from "react-icons/md";
import { BiCameraMovie } from "react-icons/bi";

const CarDetails = ({ canonicalUrl, selectedAtt, farmproduct, propertyId }) => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Section Refs for smooth scrolling and scrollSpy
  const overviewRef = useRef(null);
  const amenitiesRef = useRef(null);
  const activitiesRef = useRef(null);
  const aboutRef = useRef(null);
  const locationRef = useRef(null);

  useEffect(() => {
    if (selectedAtt) {
      setLoading(false);
    }
  }, [selectedAtt]);
  console.log(selectedAtt, 'sel');


  // Handle section scrolling on tab click
  const scrollToSection = (elementRef, tabName) => {
    setActiveTab(tabName);
    if (elementRef.current) {
      const yOffset = -80; // height offset for sticky navigation bar
      const element = elementRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };
  const allowedAmenities = ['Swimming pool', 'Geyser', 'AC', 'Wifi', 'Inverter', 'Projector', 'Bonfire', 'Kids Play Area', 'TV', 'Fridge', 'BBQ'];
  // ScrollSpy to update active navigation item while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      const sections = [
        { id: 'overview', ref: overviewRef },
        { id: 'amenities', ref: amenitiesRef },
        { id: 'activities', ref: activitiesRef },
        { id: 'about', ref: aboutRef },
        { id: 'location', ref: locationRef },
      ];

      for (const section of sections) {
        if (section.ref.current) {
          const top = section.ref.current.offsetTop;
          const height = section.ref.current.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', ref: overviewRef },
    { id: 'amenities', label: 'Amenities', ref: amenitiesRef },
    { id: 'activities', label: 'Activities', ref: activitiesRef },
    { id: 'about', label: 'About Farmhouse', ref: aboutRef },
    { id: 'location', label: 'Location', ref: locationRef },
  ];

  return (
    <div className='bg-white text-black mont-text relative'>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Private Farmhouse Rental @ 6K/Day - Cheapest FarmStay Near U</title>
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="farmhouses in Hyderabad, cheapest farmhouse rentals, farmhouses near me, farmhouse rentals, top farmhouses in Hyderabad, private farmhouses for rent, rent a farmhouse, farmhouses for celebrations" />
        <meta name="description" content="1 Day Free Farmhouse @ New User - Full Privacy for Couples & Friends – Private Swimming Pool - Box Cricket - Cycling - Private Theater - Kayaking" />
        <link rel="canonical" href={canonicalUrl} />
      </Head>

      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-NFJZZ34X"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>

      {/* Top Gallery Section */}
      <div>
        <PropertyGallery selectedAtt={selectedAtt} />
      </div>

      {/* Sticky Navigation Tabs Bar - Fixed at top with high z-index */}
      <div className="sticky top-[76px] z-40 bg-white border-b border-gray-200 shadow-sm mt-6">
        <div className="max-w-7xl mx-auto px-4 flex gap-x-8 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => scrollToSection(tab.ref, tab.id)}
              className={`py-4 text-sm font-medium transition-all whitespace-nowrap border-b-2 ${activeTab === tab.id
                  ? 'border-[#109675] text-[#109675] font-semibold'
                  : 'border-transparent text-gray-600 hover:text-black'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Page Layout - items-start added to align sticky bounding height */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative">

        {/* Left Scrollable Content Sections */}
        <div className="lg:col-span-2 space-y-10">

          {/* 1. Overview Section */}
          <section ref={overviewRef} id="overview" className="scroll-mt-24 space-y-4">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-snug">
              {selectedAtt?.title || "3BR Retreat Pool Farmhouse in Moinabad - Net Cricket | Kids Play Area | Projectors | Swimming Pool"}
            </h1>
            <p className="text-sm text-gray-500">
              Location - <span className='text-[#556ee6]'>{selectedAtt?.property_details?.[0]?.area_name || selectedAtt?.property_details?.area_name}</span>
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-xs font-medium">Up to 20 Guests</span>
              <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-xs font-medium">3 Rooms</span>
              <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-xs font-medium">6 Bathrooms</span>
              <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-xs font-medium">Checkin: 1:00 PM</span>
              <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-xs font-medium">Checkout: 11:00 AM</span>
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* 2. Amenities Section */}
          

          <hr className="border-gray-200" />

          {/* 3. Activities Section */}
          <section ref={activitiesRef} id="activities" className="scroll-mt-24 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold border-l-4 border-[#109675] pl-3 text-gray-900">
                Activities
              </h2>
              <button className="text-xs text-[#109675] font-semibold hover:underline">
                View all activities
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <MdOutlineSportsVolleyball className="text-xl text-gray-700" />
                <span className="text-sm font-medium">Net Cricket</span>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <FaSwimmingPool className="text-xl text-gray-700" />
                <span className="text-sm font-medium">Swimming Pool</span>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <BiCameraMovie className="text-xl text-gray-700" />
                <span className="text-sm font-medium">Outdoor Projector</span>
              </div>
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* 4. About Farmhouse Section */}
          <section ref={aboutRef} id="about" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-bold border-l-4 border-[#109675] pl-3 text-gray-900">
              About Farmhouse
            </h2>
            <div className="text-sm text-gray-600 leading-relaxed space-y-3">
              <p>
                This farmhouse features a swimming pool with a kids pool, perfect for family-friendly fun. Enjoy Net cricket, along with a kids play area and indoor games like carroms and chess. Indoor and outdoor projectors with speakers ensure great entertainment for any group.
              </p>
              <p>
                This farmhouse offers 3 AC bedrooms with attached bathrooms and extra mattresses to accommodate up to 20 guests, along with an AC hall featuring a TV, sofas, and Wi-Fi. It includes two equipped kitchens, one indoor and a large outdoor kitchen, perfect for group cooking. A spacious lawn, along with BBQ and bonfire facilities, makes it ideal for relaxed gatherings and celebrations. It is located 10 minutes away from the Moinabad ORR Exit.
              </p>
            </div>
          </section>

          <hr className="border-gray-200" />

          {/* 5. Location Section */}
          <section ref={locationRef} id="location" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-bold border-l-4 border-[#109675] pl-3 text-gray-900">
              Location
            </h2>
            <p className="text-sm text-gray-600">
              {selectedAtt?.property_details?.[0]?.area_name || selectedAtt?.property_details?.area_name}
            </p>
            <div className="w-full h-64 bg-gray-100 rounded-xl overflow-hidden border border-gray-200 flex items-center justify-center">
              <p className="text-gray-400 text-sm">Google Map Location View Placeholder</p>
            </div>
          </section>

        </div>

        {/* Right Sticky Booking Box */}
        <div className="lg:col-span-1 sticky top-24 z-20">
          <div className="border border-gray-200 shadow-xl rounded-2xl p-6 space-y-5 bg-white">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-bold">₹20,355</span>
                <span className="text-xs text-gray-500 ml-1">Per Night + Taxes</span>
              </div>
            </div>



            <div className="border rounded-xl p-3 bg-gray-50 text-xs">
              <span className="text-gray-400 block font-medium">Guests</span>
              <span className="font-semibold text-gray-700">2 Guests</span>
            </div>

            <div className="border-t pt-4 space-y-2 text-xs">
              <span className="font-bold text-sm text-gray-800">Pricing Information</span>
              <div className="flex justify-between text-gray-600">
                <span>Rent for 1 night</span>
                <span>₹20,355</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-sm pt-2 border-t">
                <span>Total</span>
                <span>₹20,355</span>
              </div>
            </div>
            <div className="w-full bg-[#556ee6]  text-white hover:bg-black font-semibold py-3 rounded-xl transition duration-200 text-sm capitalize text-center cursor-pointer">
              <Link href={''} >
                book now
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CarDetails;

export async function getServerSideProps({ req, params }) {
  const { farmproduct } = params;

  // 1. Extract property ID
  const propertyId = farmproduct?.split("-").pop();
  const SECRET_KEY = process.env.DOZZY_SECRET_KEY;

  if (!propertyId || isNaN(propertyId)) {
    return { notFound: true };
  }

  // 2. Canonical URL
  const host = req.headers.host;
  const canonicalUrl = host.includes(".in")
    ? `https://www.dozzy.in/${farmproduct}`
    : `https://www.dozzy.com/${farmproduct}`;

  try {
    if (!SECRET_KEY) {
      throw new Error("Missing DOZZY_SECRET_KEY");
    }

    // 3. Fetch API
    const response = await fetch(
      `https://api.dozzy.com/site/property-data?property_id=${propertyId}`
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const result = await response.json();

    if (!result?.data) {
      throw new Error("No data in API response");
    }

    // 4. Clean encrypted string
    const encryptedString =
      typeof result.data === "string"
        ? result.data.replace(/['"]+/g, "").trim()
        : null;

    if (!encryptedString) {
      throw new Error("Invalid encrypted string");
    }

    // 5. Decrypt
    let decryptedData = decryptFernetData(encryptedString, SECRET_KEY);

    // 6. Handle string → JSON
    if (typeof decryptedData === "string") {
      try {
        decryptedData = JSON.parse(decryptedData);
      } catch (err) {
        throw new Error("Failed to parse decrypted JSON");
      }
    }

    // 7. Validate object
    if (!decryptedData || typeof decryptedData !== "object") {
      throw new Error("Invalid decrypted data format");
    }

    return {
      props: {
        canonicalUrl,
        propertyId,
        selectedAtt: decryptedData,
      },
    };
  } catch (error) {
    console.error("SSR ERROR:", error.message);

    return {
      props: {
        canonicalUrl,
        propertyId,
        selectedAtt: null,
      },
    };
  }
}