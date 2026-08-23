import React from 'react';
import Link from 'next/link'; // Or 'react-router-dom' depending on your router
import { 
  FaSwimmingPool, FaWhatsapp, FaIndianRupeeSign 
} from 'react-icons/fa6';
import { IoMdPhotos } from 'react-icons/io';
import { SiPrivateinternetaccess } from 'react-icons/si';
import { BiPhoneCall, BiCameraMovie, BiFridge } from 'react-icons/bi';
import { CgSmartHomeBoiler } from 'react-icons/cg';
import { TbAirConditioning } from 'react-icons/tb';
import { IoWifi } from 'react-icons/io5';
import { GiBatteryPack, GiBarbecue } from 'react-icons/gi';
import { IoIosBonfire, IoIosTv } from 'react-icons/io';
import { MdOutlineSportsVolleyball } from 'react-icons/md';

export default function PropertyDetailsPage({ selectedAtt, allowedAmenities = [], capitalizeFirstLetter, trackEvent }) {
  if (!selectedAtt?.property_details) {
    return <div className="text-center py-20 text-xl font-medium">Page Not Found</div>;
  }

  const propDetails = selectedAtt.property_details[0] || {};

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-gray-800">
      {/* Dynamic Sub-Menu Navigation */}
      <nav className="sticky top-0 z-20 bg-white border-b border-gray-200 mb-8 flex gap-6 overflow-x-auto text-sm font-semibold text-gray-600">
        {[
          { name: 'Overview', id: 'overview' },
          { name: 'Amenities', id: 'amenities' },
          { name: 'Property Rules', id: 'rules' },
          { name: 'Additional Charges', id: 'charges' },
          { name: 'Description', id: 'description' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => scrollToSection(tab.id)}
            className="py-3 hover:text-emerald-600 border-b-2 border-transparent hover:border-emerald-600 whitespace-nowrap transition-colors"
          >
            {tab.name}
          </button>
        ))}
      </nav>

      {/* Main Container: Left Content, Right Sticky Booking Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Section (2 Columns on Large Screens) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Header & Badges (Overview Section) */}
          <section id="overview" className="scroll-mt-16 space-y-4">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold capitalize text-gray-900 leading-tight">
              Dozzy {propDetails.property_id || 'N/A'}{' '}
              {selectedAtt?.property_name ? capitalizeFirstLetter(selectedAtt.property_name.replaceAll(/_/g, " ").trim().toLowerCase()) : ''}
              {' '}({selectedAtt?.no_of_bedrooms || 'N/A'} BHK)
            </h1>

            {/* Quick Specs Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                Up to {propDetails.property_capacity || 'N/A'} Guests Free
              </span>
              <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-3 py-1.5 rounded-full">
                {selectedAtt?.no_of_bedrooms || 'N/A'} Rooms
              </span>
            </div>

            {/* Quick Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              <div className="flex items-center gap-3 p-3 border rounded-lg hover:shadow-sm transition-shadow">
                <IoMdPhotos className="text-[#556ee6] text-xl" />
                <span className="text-sm font-medium">Check Real Photos & Book</span>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg hover:shadow-sm transition-shadow">
                <SiPrivateinternetaccess className="text-[#556ee6] text-xl" />
                <span className="text-sm font-medium">Full Privacy For Couples & Friends</span>
              </div>
              <div className="flex items-center gap-3 p-3 border rounded-lg hover:shadow-sm transition-shadow">
                <FaSwimmingPool className="text-[#556ee6] text-xl" />
                <span className="text-sm font-medium">Private Swimming Pool</span>
              </div>
            </div>
          </section>

          {/* Amenities Section */}
          <section id="amenities" className="scroll-mt-16 border-t pt-8">
            <h2 className="text-xl lg:text-2xl font-bold mb-6 pl-2 border-l-4 border-emerald-600">
              Our Amenities
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {selectedAtt?.amenities
                ?.filter(
                  item =>
                    allowedAmenities.includes(item.attribute_name) &&
                    parseInt(item.attribute_value) >= 1
                )
                ?.map((item) => (
                  <li key={item.attribute_name} className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50">
                    {item.attribute_name === "Swimming pool" && <FaSwimmingPool className="text-green-700 text-2xl" />}
                    {item.attribute_name === "Geyser" && <CgSmartHomeBoiler className="text-blue-700 text-2xl" />}
                    {item.attribute_name === "AC" && <TbAirConditioning className="text-red-700 text-2xl" />}
                    {item.attribute_name === "Wifi" && <IoWifi className="text-black text-2xl" />}
                    {item.attribute_name === "Inverter" && <GiBatteryPack className="text-pink-600 text-2xl" />}
                    {item.attribute_name === "Projector" && <BiCameraMovie className="text-blue-700 text-2xl" />}
                    {item.attribute_name === "Bonfire" && <IoIosBonfire className="text-orange-700 text-2xl" />}
                    {item.attribute_name === "BBQ" && <GiBarbecue className="text-orange-700 text-2xl" />}
                    {item.attribute_name === "Kids Play Area" && <MdOutlineSportsVolleyball className="text-purple-700 text-2xl" />}
                    {item.attribute_name === "TV" && <IoIosTv className="text-black text-2xl" />}
                    {item.attribute_name === "Fridge" && <BiFridge className="text-blue-700 text-2xl" />}
                    <span className="text-sm font-medium">
                      {item.attribute_name === "Kids Play Area" ? "In/Out Door Games" : item.attribute_name}
                    </span>
                  </li>
                ))}
            </ul>
          </section>

          {/* Property Rules Section */}
          <section id="rules" className="scroll-mt-16 border-t pt-8">
            <h2 className="text-xl lg:text-2xl font-bold mb-4 pl-2 border-l-4 border-emerald-600">
              Property Rules
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-700 list-disc list-inside bg-gray-50 p-4 rounded-lg border">
              <li>Check in after 1pm | Check Out before 12pm</li>
              <li>Alcohol Consumption Is Allowed</li>
              <li>Pets are allowed</li>
              <li>Guests are responsible for their safety and belongings</li>
              <li>Cooking and Barbequee available on demand</li>
              <li>Aadhar photo is compulsory for each & every person</li>
              <li>No delay in Checkout (Another Booking Scheduled)</li>
              <li>Any Damage Customer has to Pay</li>
              <li>Drugs/Hookah Not Allowed</li>
            </ul>
          </section>

          {/* Additional Charges Section */}
          <section id="charges" className="scroll-mt-16 border-t pt-8">
            <h2 className="text-xl lg:text-2xl font-bold mb-4 pl-2 border-l-4 border-emerald-600">
              Additional Charges
            </h2>
            <div className="border rounded-lg divide-y bg-white text-sm max-w-md">
              {parseInt(selectedAtt?.addons?.find(addon => addon.attribute_name === "addon_Kitchen")?.attribute_value) > 0 && (
                <div className="flex justify-between p-3">
                  <span>Self Cooking Access</span>
                  <span className="font-semibold flex items-center gap-1">
                    <FaIndianRupeeSign className="text-xs" /> 
                    {selectedAtt.addons.find(addon => addon.attribute_name === "addon_Kitchen")?.attribute_value}
                  </span>
                </div>
              )}
              {parseInt(selectedAtt?.addons?.find(addon => addon.attribute_name === "addon_BBQ")?.attribute_value) > 0 && (
                <div className="flex justify-between p-3">
                  <span>Barbecue Setup</span>
                  <span className="font-semibold flex items-center gap-1">
                    <FaIndianRupeeSign className="text-xs" /> 
                    {selectedAtt.addons.find(addon => addon.attribute_name === "addon_BBQ")?.attribute_value}
                  </span>
                </div>
              )}
              <div className="flex justify-between p-3">
                <span>Cleaning Charges</span>
                <span className="font-semibold flex items-center gap-1">
                  <FaIndianRupeeSign className="text-xs" /> 500
                </span>
              </div>
              {parseInt(selectedAtt?.addons?.find(addon => addon.attribute_name === "addon_extra_person")?.attribute_value) > 0 && (
                <div className="flex justify-between p-3">
                  <span>Extra Per Person (after limit)</span>
                  <span className="font-semibold flex items-center gap-1">
                    <FaIndianRupeeSign className="text-xs" /> 
                    {selectedAtt.addons.find(addon => addon.attribute_name === "addon_extra_person")?.attribute_value}
                  </span>
                </div>
              )}
              {parseInt(selectedAtt?.addons?.find(addon => addon.attribute_name === "addon_KayaKing")?.attribute_value) > 0 && (
                <div className="flex justify-between p-3">
                  <span>Kayaking</span>
                  <span className="font-semibold flex items-center gap-1">
                    <FaIndianRupeeSign className="text-xs" /> 
                    {selectedAtt.addons.find(addon => addon.attribute_name === "addon_KayaKing")?.attribute_value}
                  </span>
                </div>
              )}
              {parseInt(selectedAtt?.addons?.find(addon => addon.attribute_name === "addon_Bonfire")?.attribute_value) > 0 && (
                <div className="flex justify-between p-3">
                  <span>Bonfire Setup</span>
                  <span className="font-semibold flex items-center gap-1">
                    <FaIndianRupeeSign className="text-xs" /> 
                    {selectedAtt.addons.find(addon => addon.attribute_name === "addon_Bonfire")?.attribute_value}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Description Section */}
          <section id="description" className="scroll-mt-16 border-t pt-8">
            <h2 className="text-xl lg:text-2xl font-bold mb-4 pl-2 border-l-4 border-emerald-600">
              Description
            </h2>
            <div className="space-y-3 text-gray-600 leading-relaxed text-sm lg:text-base">
              <p>
                Dozzy Farmhouses offer a peaceful escape from the city's hustle, set across scenic natural locations just beyond the urban edge. Whether you're traveling solo, as a couple, or with a group, each farmhouse provides a serene and comfortable environment designed for relaxation. With expansive green spaces and tranquil surroundings, guests can enjoy leisurely walks, outdoor activities, or simply unwind in nature’s calm embrace.
              </p>
              <p>
                Inside, every farmhouse is thoughtfully equipped with cozy, air-conditioned rooms featuring double beds, flat-screen TVs, mini-fridges, and ample storage for a restful stay. Whether you're planning a weekend getaway or an extended retreat, Dozzy Farmhouses are the perfect place to disconnect, recharge, and reconnect with nature.
              </p>
            </div>
          </section>

        </div>

        {/* Right Sticky Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 border rounded-2xl p-6 shadow-md bg-white space-y-6">
            
            {/* Price display */}
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold flex items-center">
                  <FaIndianRupeeSign className="text-xl inline" />
                  {propDetails.property_price || 'N/A'}
                </span>
                <span className="text-xs text-gray-500">Per Night + Taxes</span>
              </div>
            </div>

            {/* Capacity Rules Info */}
            <div className="bg-gray-50 p-3 rounded-lg text-xs text-gray-600 space-y-1">
              <p>
                Up to <span className="font-bold text-gray-800">{propDetails.property_capacity || 'N/A'}</span> People Free.
              </p>
              <p>
                Extra person charges: <span className="font-semibold text-indigo-600">₹400/Person</span>
              </p>
            </div>

            {/* Contact Action Buttons */}
            <div className="space-y-3 pt-2">
              <h3 className="font-semibold text-sm text-gray-700">Contact Us By</h3>
              <div className="flex flex-col gap-2">
                <Link 
                  onClick={() => trackEvent?.({ eventName: 'Contact', customData: { content_name: 'WhatsApp Button' } })} 
                  href="https://api.whatsapp.com/send/?phone=919111911162&text=Hi+I+am+looking+for+farmhouse+booking&type=phone_number&app_absent=0"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>WhatsApp</span>
                </Link>

                <Link 
                  onClick={() => trackEvent?.({ eventName: 'Contact', customData: { content_name: 'Call Button' } })} 
                  href="tel:9111911162" 
                  target="_blank"
                  className="w-full border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm"
                >
                  <BiPhoneCall className="text-lg" />
                  <span>Call Us</span>
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}