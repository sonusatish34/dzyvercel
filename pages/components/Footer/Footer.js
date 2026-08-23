import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FiPhoneCall } from "react-icons/fi";
import phone from '../../images/newddss.webp'
import gplay from '../../images/ppp.png'
import appstore from '../../images/ooo.svg'
import LinkCall from '../LinkCall';
import { useRouter } from 'next/router';

const Footer = ({ place, forblog }) => {
    let areas = ['Farmhouse Rentals in and around Ameerpet', 'Farmhouse Rentals in and around Moinabad', 'Farmhouse Rentals in and around Vikarabad', 'Farmhouse Rentals in and around Ecil', 'Farmhouse Rentals in and around Gachibowli', 'Farmhouse Rentals in and around Kukatpally', 'Farmhouse Rentals in and around Lb Nagar', 'Farmhouse Rentals in and around Secunderabad', 'Farmhouse Rentals in and around Shamshabad', 'Farmhouse Rentals in and around Uppal', 'Farmhouse Rentals in and around Rangareddy', 'Farmhouse Rentals in and around Medchal', 'Farmhouse Rentals in and around Ibrahimpatnam', 'Farmhouse Rentals in and around chevella', 'Farmhouse Rentals in and around Shamirpet', 'Farmhouse Rentals in and around Shankarpally', 'Farmhouse Rentals in and around Ghatkesar', 'Farmhouse Rentals in and around Pedda Amberpet', 'Farmhouse Rentals in and around Keesara', 'Farmhouse Rentals in and around Shadnagar', 'Farmhouse Rentals in and around Choutuppal', 'Farmhouse Rentals in and around Manneguda', 'Farmhouse Rentals in and Around Gandi Maisamma', 'Farmhouse Rentals in and Around Dammaiguda']
    const router = useRouter();

    let areasbng = [
        'Farmhouse Rentals in and around Achalu Forest',
        'Farmhouse Rentals in and around Alakabelalu',
        'Farmhouse Rentals in and around Bande Kodigehalli',
        'Farmhouse Rentals in and around Dasenahalli',
        'Farmhouse Rentals in and around Doddamuddenahalli',
        'Farmhouse Rentals in and around Gejjala Gere',
        'Farmhouse Rentals in and around Kadukothnahally',
        'Farmhouse Rentals in and around Kadusonnapanahalli',
        'Farmhouse Rentals in and around Karahalli Amanikere',
        'Farmhouse Rentals in and around Keeranagere',
        'Farmhouse Rentals in and around Mathikere',
        'Farmhouse Rentals in and around Melahalli',
        'Farmhouse Rentals in and around Mugenahalli',
        'Farmhouse Rentals in and around Nagenahalli',
        'Farmhouse Rentals in and around Nidamakanahalli',
        'Farmhouse Rentals in and around Rajanukunte',
        'Farmhouse Rentals in and around Ramanagara',
        'Farmhouse Rentals in and around Tharalu',
        'Farmhouse Rentals in and around Tumakuru',
        'Farmhouse Rentals in and around Bangalore'
    ];

    return (
        <>
            <div className={`px-4 py-4 lg:px-24 ${(forblog || router.pathname.includes('bangalore')) ? 'hidden' : ''} `}>
                <div className={`flex p-2 justify-center text-white bg-[#556ee6] rounded-md items-center`}>
                    <div className='xl:text-left xl:text-sm lg:text-xs mxs:text-xs text-[10px] font-semibold'>
                        <ul className='xl:gap-x-16 lg:gap-x-2 lg:gap-y-5 gap-y-4 grid justify-center pl-2 lg:grid-cols-3 grid-cols-1 py-7 capitalize'>
                            {areas.map((item, index) => (
                                <li key={index} className="relative group">
                                    <Link href={`${item.toLowerCase().replace(/\s+/g, '-')}`}>
                                        <p className="cursor-pointer inline-block relative">{item}<span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></span>
                                        </p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className={`xl:px-20 lg:px-20 xl:py-20 lg:py-12 px-4 py-4 ${(forblog || router.pathname.includes('bangalore')) ? 'block' : 'hidden'} `}>
                <div className={`flex py-5 px-1 justify-center text-white bg-[#556ee6] rounded-md items-center`}>
                    <div className='xl:text-[14px] lg:text-xs mxs:text-sm text-[10px] font-semibold'>
                        <ul className='xl:gap-x-5 lg:gap-x-5 lg:gap-y-5 gap-y-4 grid justify-center pl-2 lg:grid-cols-3 grid-cols-1 py-7 capitalize'>
                            {areasbng.map((item, index) => (
                                <li key={index} className="relative group capitalize">
                                    <Link className='' href={`/bangalore/${item.replace(/\s+/g, '-').toLowerCase()}`}>
                                        <p className="cursor-pointer inline-block relative">{item}<span className="absolute left-0 bottom-0 w-0 h-[2px] bg-white transition-all duration-500 group-hover:w-full"></span>
                                        </p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className='bg-[url("/footer.png")] lg:bg-center bg-bottom bg-cover z-0'>
                <div className='flex flex-row items-center gap-4 lg:gap-8 text-white lg:pt-24 lg:pl-32 py-6 px-3'>
                    <Image
                        src={phone}
                        alt='from houses near hyderabad'
                        width={1000}
                        height={1000}
                        className='w-20 sm:w-24 lg:w-56 h-auto scale-75 relative lg:top-8 -top-5p lg:rounded-[2rem] rounded-2xl hidden xs:block'
                        unoptimized
                    />
                    <div className="relative lg:top-4 overflow-hidden rounded-2xl shadow-xl text-white w-full">
                        {/* Dark Overlay gradient for contrast and readability */}
                        <div className="absolute inset-0 bg-black/50 z-0" />

                        {/* Main Content Container */}
                        <div className="relative z-10 lg:max-w-5xl mx-auto px- sm:px-6 py-2 lg:py-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8 items-center">

                                {/* Column 1: Title & Store Buttons */}
                                <div className="flex flex-col w-full md:w-auto items-center md:items-start text-center md:text-left space-y-3 lg:space-y-6">
                                    <h2 className="text-md sm:text-2xl lg:text-2xl font-extrabold tracking-tight text-white flex flex-nowrap items-center gap-2 whitespace-nowrap">
                                        <span>Your All-In-One App</span>
                                        <span className="text-[#556ee6] px-25 py-0.5 rounded-lg shadow-lg font-black tracking-wide">
                                            Dozzy
                                        </span>
                                    </h2>

                                    {/* App Store / Play Store Links */}
                                    <div className="flex items-center gap-2 sm:gap-3">
                                        <Link
                                            href="https://play.google.com/store/apps/details?id=com.dozzy_customer"
                                            className="transition-transform duration-200 hover:scale-105"
                                        >
                                            <Image
                                                src={gplay}
                                                alt="Get it on Google Play"
                                                width={135}
                                                height={40}
                                                className="h-7 sm:h-9 lg:h-10 w-auto object-contain rounded-md"
                                                unoptimized
                                            />
                                        </Link>
                                        <Link
                                            href="https://apps.apple.com/in/app/dozzy-farmhouse-rental/id6670319530"
                                            className="transition-transform duration-200 hover:scale-105"
                                        >
                                            <Image
                                                src={appstore}
                                                alt="Download on the App Store"
                                                width={135}
                                                height={40}
                                                className="h-7 sm:h-9 lg:h-10 w-auto object-contain rounded-md"
                                                unoptimized
                                            />
                                        </Link>
                                    </div>
                                </div>

                                {/* Column 2: Contact Info */}
                                <div className="flex flex-col items-center justify-center text-center space-y-1 sm:space-y-2">
                                    <span className="text-[10px] sm:text-xs lg:text-xl uppercase tracking-wider text-gray-300 font-semibold">
                                        Need assistance?
                                    </span>
                                    <Link
                                        href="tel:9111911162"
                                        onClick={(e) => LinkCall && LinkCall(e, "tel:9111911162")}
                                        className="group inline-flex items-center gap-2 sm:gap-3 text-lg sm:text-2xl lg:text-4xl font-bold hover:text-blue-400 transition-colors"
                                    >
                                        <div className="p-1 sm:p-1.5 rounded-full bg-white/10 group-hover:bg-blue-500/20 transition-colors">
                                            <FiPhoneCall className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-blue-400" />
                                        </div>
                                        <span>9111-9111-62</span>
                                    </Link>
                                </div>

                                {/* Column 3: Policy Navigation */}
                                <div className="flex flex-col items-center md:items-end text-left">
                                    <nav className="flex flex-col space-y-1.5 sm:space-y-2.5 text-xs sm:text-sm lg:text-base font-medium text-gray-200">
                                        <Link
                                            href={'/privacy-policy'}
                                            className="hover:text-blue-400 transition-colors"
                                        >
                                            Privacy Policy
                                        </Link>
                                        <Link
                                            href={'/terms-and-conditions'}
                                            className="hover:text-blue-400 transition-colors"
                                        >
                                            Terms & Conditions
                                        </Link>
                                        <Link
                                            href={'/cancellation-and-refund'}
                                            className="hover:text-blue-400 transition-colors"
                                        >
                                            Cancellation & Refund
                                        </Link>
                                        <Link
                                            href={'/shipping-and-delivery'}
                                            className="hover:text-blue-400 transition-colors"
                                        >
                                            Shipping & Delivery
                                        </Link>
                                    </nav>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <div className='bg-white py-2 lg:py-1 px-2 lg:px-20 text-center text-black lg:text-sm text-[10px] sm:text-xs'>
                    <p>Copyright © 2026 Dozzy Services Private Limited | All Rights Reserved.</p>
                </div>
            </div>
        </>
    )
}

export default Footer;