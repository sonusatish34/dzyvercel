// "use client";
// import { useEffect } from "react";
// import Image from "next/image";
// export default function InstallPage() {
//   useEffect(() => {
//     const ua = navigator.userAgent || navigator.vendor || window.opera;

//     // Android
//     if (/android/i.test(ua)) {
//       window.location.href =
//         "https://play.google.com/store/apps/details?id=com.dozzy_customer";
//     }

//     else if (/iPad|iPhone|iPod/.test(ua)) {
//       window.location.href =
//         "https://apps.apple.com/app/dozzy-farmhouse-rental/id6670319530";
//     }

//     else {
//       window.location.href = "http://localhost:3000/app-download";
//     }
//   }, []);

//   return (
//     <div className="relative h-screen w-full overflow-hidden flex justify-center items-center">
//       <Image
//         src="/offers/casebeer.webp"
//         alt="Dozzy App Promotion"
//         width={500}
//         height={500}
//         priority
//         className="h-screen" 
//       />
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function InstallPage() {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || navigator.vendor || "";

    const isAndroid = /android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isInAppBrowser =
      /FBAN|FBAV|Instagram|Line|Twitter|wv/i.test(ua);

    let redirectUrl = "https://www.dozzy.com/app-download";

    if (isAndroid) {
      redirectUrl =
        "https://play.google.com/store/apps/details?id=com.dozzy_customer";
    } else if (isIOS) {
      redirectUrl =
        "https://apps.apple.com/app/dozzy-farmhouse-rental/id6670319530";
    }

    // Slight delay improves success rate in mobile browsers
    const timer = setTimeout(() => {
      window.location.replace(redirectUrl);
    }, 800);

    // If blocked / in-app browser -> show buttons
    if (isInAppBrowser) {
      setShowButtons(true);
    }

    // Show fallback buttons after 2.5 sec
    const fallback = setTimeout(() => {
      setShowButtons(true);
    }, 2500);

    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white flex flex-col justify-center items-center px-4">
      
      <Image
        src="/offers/casebeer2.webp"
        alt="Dozzy App"
        width={420}
        height={420}
        priority
        className="rounded-2xl shadow-xl max-w-full h-auto"
      />

      <p className="mt-4 text-sm text-gray-600 font-medium animate-pulse">
        Redirecting to App Store...
      </p>

      {showButtons && (
        <div className="mt-6 flex flex-col gap-3 w-full max-w-xs">
          <a
            href="https://play.google.com/store/apps/details?id=com.dozzy_customer"
            className="bg-black text-white text-center py-3 rounded-xl font-semibold"
          >
            Download for Android
          </a>

          <a
            href="https://apps.apple.com/app/dozzy-farmhouse-rental/id6670319530"
            className="border border-black text-center py-3 rounded-xl font-semibold"
          >
            Download for iPhone
          </a>
        </div>
      )}
    </div>
  );
}