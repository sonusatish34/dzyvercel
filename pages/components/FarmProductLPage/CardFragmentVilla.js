import React, { useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { BiPhoneCall } from "react-icons/bi";
import { FaWhatsapp, FaMapMarkerAlt, FaParking, FaWifi, FaElevator } from "react-icons/fa";
import { MdDownloadForOffline } from "react-icons/md";
import handleStoreRedirect from "@/utils/redirectUtils";
import { useRouter } from "next/router";
import { trackEvent } from "@/utils/trackEvent";

const CardFragmentVilla = ({ item }) => {
  const router = useRouter();

  // Early return if item or property_name is missing
  if (!item?.property_name) return null;

  // Memoizing the safe property name and display name
  const safePropertyName = useMemo(() => {
    return item.property_name
      .toLowerCase()
      .replace(/_/g, " ")
      .trim()
      .replace(/ /g, "-");
  }, [item.property_name]);

  const safeDisplayName = useMemo(() => {
    return item.property_name
      .replace(/_/g, " ")
      .trim()
      .toLowerCase();
  }, [item.property_name]);

  // Memoizing the link click handler
  const handleLinkClick = useCallback(() => {
    sessionStorage.setItem("farmhouse_scroll", window.scrollY);
    trackEvent({ eventName: 'ViewContent', customData: { content_name: `${item.link}` } })
  }, []);

  return (
    <div className="bg-white rounded-lg overflow-hidden flex flex-col w-full xl:w-[380px] lg:w-[380px] md:w-80 shadow-md relative border border-gray-100">
      <Link href={`${item?.link}`} onClick={handleLinkClick}>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
          <Image
            className="object-cover transition-transform duration-300 hover:scale-105"
            src={
              typeof item?.images === 'string' && item.images.trim() !== ''
                ? item.images
                : '/fallback.webp' // Make sure this image exists in your /public folder
            }
            alt={`Farmhouse ${safeDisplayName} Image`}
            fill
            sizes="(max-width: 768px) 100vw, 380px"
            priority={true}
          />
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-y-3">
        {/* Title and Rating (Placeholder for now) */}
        <div className="flex items-center justify-between">
          <Link
            href={`${item?.link}`}
            onClick={handleLinkClick}
            className="text-lg font-semibold text-gray-900 line-clamp-1 capitalize hover:text-[#556ee6]"
          >
            {safeDisplayName} | Pet-friendly {item.no_of_bedrooms} BHK Opul...
          </Link>
        </div>

        {/* Location */}
        <div className="flex items-center gap-x-2 text-gray-600">
          <FaMapMarkerAlt className="size-4 shrink-0 text-gray-500" />
          <p className="text-sm line-clamp-1">{item.location_name || 'Amaush North Goa'}</p>
        </div>

        {/* Amenities */}
        <div className="flex items-center gap-x-4 text-gray-600 text-sm">
          <div className="flex items-center gap-x-1">
            <FaParking className="size-4" />
            <span>Parking</span>
          </div>
          <div className="flex items-center gap-x-1">
            <FaWifi className="size-4" />
            <span>Wifi</span>
          </div>
          <div className="flex items-center gap-x-1">
            <FaElevator className="size-4" />
            <span>Lift</span>
          </div>
        </div>

        {/* Price and Original Price */}
        <div className="flex items-baseline justify-between gap-x-2 border-t border-gray-100 pt-3">
          <div className="flex items-baseline gap-x-1">
            <span className="text-2xl font-bold text-gray-950">
              ₹ {item?.customer_night_prices}
            </span>
            <span className="text-sm font-medium text-gray-600">/ Day</span>
          </div>
          <span className="text-base font-semibold text-gray-500 line-through">
            13000
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-y-3 mt-1">
          {/* Contact Buttons Row */}
          <div className="flex justify-center gap-x-2 w-full">
            <Link
              onClick={() => trackEvent({ eventName: 'Contact', customData: { content_name: 'WhatsApp Button' } })}
              href="https://api.whatsapp.com/send/?phone=919111911162&text=Hi+I+am+looking+for+farmhouse+booking&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#74C184] flex-1 py-2.5 px-2 text-center rounded-md hover:bg-green-600 transition-colors"
            >
              <p className="flex gap-1.5 text-sm justify-center items-center font-semibold text-white">
                <FaWhatsapp size={18} /> <span>Whatsapp Us</span>
              </p>
            </Link>
            <Link
              onClick={() => trackEvent({ eventName: 'Contact', customData: { content_name: 'Call Button' } })}
              href="tel:9111911162"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#556EE6] flex-1 py-2.5 px-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              <p className="flex gap-1.5 text-sm justify-center items-center font-semibold text-white">
                <BiPhoneCall size={18} /> <span>Call Us</span>
              </p>
            </Link>
          </div>

          {/* Download App Button */}
          <button
            onClick={handleStoreRedirect}
            className="w-full bg-gradient-to-r from-blue-500 via-blue-700 to-gray-800 text-white text-base font-semibold py-2.5 px-2 rounded-md flex gap-x-2 justify-center items-center hover:from-blue-600 hover:via-blue-800 hover:to-gray-900 transition-all shadow-sm"
          >
            <span>Download Dozzy App</span>
            <MdDownloadForOffline className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardFragmentVilla;