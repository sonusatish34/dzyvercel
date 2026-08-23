import React from 'react'
import Image from 'next/image';
import grpfarm from '../../images/sectio.png'
import { BiPhoneCall } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa";
import Link from 'next/link';
import LinkCall from '../LinkCall';
import handleStoreRedirect from '@/utils/redirectUtils'; // Adjust the import path as necessary
import { trackEvent } from '@/utils/trackEvent';
const FarmStarts = () => {

    return (
        <div className='py-6 lg:py-16 px-4 md:px-20'>
            <p className='pb-4 font-semibold text-xl lg:text-3xl pt-4 lg:pt-1 md:pb-7 font-opensans'>Luxury Farm Houses under 20,000</p>
            <div className='flex'>
                <div>
                    <Image
                        src={grpfarm}
                        alt='farm house in hyderabad '
                        className='w-[644px] '
                        height={800}
                        width={1000}
                        unoptimized
                        
                    />
                </div>
                <div className='w-3/5 lg:pl-10 flex flex-col jus lea'>
                    <p className='text-[10px] font-normal pl-3  md:text-xl lg:text-3xl lg:w-[70%] '>Dozzy Has 1,000+ Attached Farmhouses From Basic - Luxury It's Just Starting At  5,999/Day </p>
                    <p className='text-[11px] font-semibold pl-3  md:text-xl lg:text-3xl pt-1 lg:pt-8'>To View More</p>
                    <div className='flex gap-1 lg:gap-3 text-white pt-2  md:pt-6 pl-1'>
                        <button className='bg-green-500 rounded-md py-1 px-1 md:px-4 md:py-2'>
                            <Link 
                            onClick={() => trackEvent({ eventName: 'Contact', customData: { content_name: 'WhatsApp Button' } })}
                            href="https://api.whatsapp.com/send/?phone=919111911162&text=Hi+I+am+looking+for+farmhouse+booking&type=phone_number&app_absent=0" target='_blank'>
                                <p className=' flex gap-1 lg:gap-2 items-center text-[8px] lg:text-lg'><span><FaWhatsapp className='lg:size-6' size={10} /></span> <span>Whatsapp</span></p>
                            </Link>
                        </button>
                        <button
                        onClick={() => trackEvent({ eventName: 'Contact', customData: { content_name: 'Call Button' } })} 
                        className='bg-blue-500 rounded-md py-1 px-1 w-16 lg:w-28'>
                            <Link onClick={(e) => LinkCall(e, "tel:9111911162")} href="tel:9111911162" target='_blank'>
                                <p className='flex gap-1 items-center text-[8px] lg:text-lg'><span><BiPhoneCall className='lg:size-6' size={10} /></span> <span>Call Us</span></p>
                            </Link>
                        </button>
                    </div>
                </div>
            </div>
            <div className='pt-10 lg:pt-20'>
                <p className="lg:flex hidden text-4xl font-bold ">Offers And Discounts</p>
                <div className='lg:flex-row flex flex-col gap-10 justify-center lg:px-1 lg:pt-5'>
                    <Link href={'tel:9111911162'}>
                        <Image
                            className="h-fit w-full rounded-md"
                            src={'/offers/casebeer2.webp'}
                            alt={"Dozzy App For Farmhouse Booking"}
                            width={1000}
                            height={1000}
                            unoptimized
                        />
                    </Link>
                    <Link href={'tel:9111911162'}>
                        <Image
                            className="h-fit w-full rounded-md"
                            src={'/offers/Refer-&-Earn.jpg.webp'}
                            alt={"Dozzy App For Farmhouse Booking"}
                            width={1000}
                            height={1000}
                            unoptimized
                        />
                    </Link>
                    <div onClick={handleStoreRedirect}>
                        <Image
                            className="h-fit w-full rounded-md"
                            src={'/offers/firstbook.webp'}
                            alt={"Dozzy App For Farmhouse Booking"}
                            width={1000}
                            height={1000}
                            unoptimized
                        />
                    </div>
                    <div onClick={handleStoreRedirect}>
                        <Image
                            className="h-fit w-full rounded-md"
                            src={'/offers/cake2.webp'}
                            alt={"Dozzy App For Farmhouse Booking"}
                            width={1000}
                            height={1000}
                            unoptimized
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FarmStarts;