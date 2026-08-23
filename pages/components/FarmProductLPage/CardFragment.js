// components/FarmProductLPage/CardFragment.js

import React, { useMemo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { BiPhoneCall } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa";
import { MdDownloadForOffline } from "react-icons/md";
import handleStoreRedirect from "@/utils/redirectUtils";
import { useRouter } from "next/router";
import { trackEvent } from "@/utils/trackEvent";

const CardFragment = ({ item }) => {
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
    <div className="bg-red-2 rounded-lg overflow-hidden flex flex-col w-full xl:w-[380px] lg:w-[380px] px- lg:px-0 md:w-80 lg:h-[555px] h-[510px] mxs:h-[550px] relative ">
      <Link href={`${item?.link}`} onClick={handleLinkClick}>
        <Image
          className="rounded-t-lg xl:h-[410px] lg:h-[370px] h-[395px] mxs:h-[400px] object-cover"
          src={
            typeof item?.images === 'string' && item.images.trim() !== ''
              ? item.images
              : '/fallback.webp' // Make sure this image exists in your /public folder
          }
          alt={`Farmhouse ${safeDisplayName} Image`}
          width={533}
          height={400}
          sizes="(max-width: 768px) 100vw, 533px"
          fetchPriority="high"
          loading="eager"
        />
      </Link>


      <div className="flex flex-col justify-center">
        <div className="flex items-baseline justify-between pt-2 lg:h-14 relative bottom-[2.5rem] lg:bottom-[3.5rem] bg-gradient-to-t from-black opacity-90 text-white px-3 py-2 font-semibold">
          <Link
            href={`${item?.link}`}
            onClick={handleLinkClick}
            className="lg:text-lg text-sm mxs:text-base  uppercase"
          >
            {safeDisplayName} <span className="text-xs">{item.no_of_bedrooms} BHK</span>
          </Link>

          <p className="text-white text-base font-bold lg:text-base font-Montserrat">
            ₹ {item?.customer_night_prices} / Day
          </p>
        </div>
        <div className="flex flex-col justify-between text-white relative bottom-[1.5rem] lg:bottom-[2.5rem] w-full px-3 gap-y-2">
          {/* Contact Buttons Row */}
          <div className="flex justify-center gap-x-2 w-full">
            <Link
              onClick={() => trackEvent({ eventName: 'Contact', customData: { content_name: 'WhatsApp Button' } })}
              href="https://api.whatsapp.com/send/?phone=919111911162&text=Hi+I+am+looking+for+farmhouse+booking&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#74C184] flex-1 py-2 px-2 text-center rounded-md hover:bg-green-600 transition-colors"
            >
              <p className="flex gap-1 lg:text-sm text-xs justify-center items-center font-medium">
                <FaWhatsapp size={16} /> <span>Whatsapp Us</span>
              </p>
            </Link>
            <Link
              onClick={() => trackEvent({ eventName: 'Contact', customData: { content_name: 'Call Button' } })}
              href="tel:9111911162"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#556EE6] flex-1 py-2 px-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              <p className="flex gap-1 lg:text-sm text-xs justify-center items-center font-medium">
                <BiPhoneCall size={16} /> <span>Call Us</span>
              </p>
            </Link>
          </div>

          {/* Download App Button */}
          <button
            onClick={handleStoreRedirect}
            className="w-full bg-gradient-to-r from-blue-500 via-blue-700 to-gray-800 text-white text-base font-medium py-2 px-2 rounded-md flex gap-x-1 justify-center items-center hover:from-blue-600 hover:via-blue-800 hover:to-gray-900 transition-all"
          >
            <span>Download Dozzy App</span>
            <MdDownloadForOffline className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardFragment;
