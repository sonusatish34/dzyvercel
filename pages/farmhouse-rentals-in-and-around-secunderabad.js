import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function SecunderabadFarmhousePage({ canonicalUrl }) {
    const comparisonData = [
        {
            name: "Dozzy 1880 Farmhouse",
            suitedFor: "Refreshing, nature-focused stays",
            feature: "Swimming pool set amid dense natural surroundings"
        },
        {
            name: "Dozzy 1958 Farmhouse",
            suitedFor: "Family reunions and group vacations",
            feature: "Fully furnished rooms with fridge and TV for extended comfort"
        },
        {
            name: "Dozzy 1844 Farmhouse",
            suitedFor: "Premium short or extended stays",
            feature: "High-end amenities paired with a dedicated BBQ area"
        }
    ];

    const secunderabadHighlights = [
        "Historic landmarks like Trimulgherry Fort, Trinity Church, Rashtrapati Nilayam, and Sangeet Cinema.",
        "Popular shopping areas such as MG Road, SD Road, and Subhash Road for sarees, jewellery, and electronics.",
        "A vibrant food scene with numerous restaurants and local dhabas.",
        "Excellent connectivity, with nearby farmhouses providing a peaceful weekend escape from the city's fast-paced lifestyle."
    ];

    const rentalKeyPoints = [
        "Closer locations (around 50 km): Ideal for one-day farmhouse plans, quick weekend breaks, and short family outings.",
        "Further locations (up to 90 km): Better suited for overnight stays, celebrations, and extended getaways to enjoy the experience without rushing.",
        "Perfect for all occasions: Suitable for birthday parties, family events, friend gatherings, and relaxing weekend escapes.",
        "Peaceful surroundings: Enjoy open spaces, private amenities, and a refreshing break away from city traffic.",
        "Plan travel time: Checking the route and drive duration in advance helps you spend more time enjoying the farmhouse experience."
    ];

    const faqs = [
        {
            question: "1. How far are these farmhouses from Secunderabad, and how long is the drive?",
            answer: "Properties range from about 50 to 90 km away, so drive time varies, generally an hour and a half to a little over two hours depending on the specific farmhouse and traffic."
        },
        {
            question: "2. Given the distance, is an overnight stay better than a day trip from Secunderabad?",
            answer: "For farmhouses toward the higher end of the 50–90 km range, yes, an overnight stay makes better use of the travel time than trying to fit everything into a single day."
        },
        {
            question: "3. Which farmhouse near Secunderabad suits a family reunion best?",
            answer: "Dozzy 1958 Farmhouse is particularly well-suited for this, with fully furnished rooms and fridges that make longer family stays more comfortable."
        },
        {
            question: "4. Are any of these Secunderabad-area farmhouses good for a premium, high-end experience?",
            answer: "Dozzy 1844 Farmhouse is positioned as the more premium option, with high-end amenities and a dedicated BBQ area for a fuller experience."
        },
        {
            question: "5. Can these farmhouses be booked for both short weekend trips and longer vacations?",
            answer: "Yes, Dozzy 1844 Farmhouse in particular is built to comfortably handle both short getaways and extended stays without compromising on comfort either way."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Private Farmhouse for Rent Near Secunderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for a private farmhouse for rent near Secunderabad? Discover top-rated getaway properties around Shamshabad with pools, greenery, and verified Dozzy listings." />
                <meta property="og:title" content="Private Farmhouse for Rent Near Secunderabad | Dozzy" />
                <meta property="og:description" content="Looking for a private farmhouse for rent near Secunderabad? Discover top-rated getaway properties around Shamshabad with pools, greenery, and verified Dozzy listings." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Private Farmhouse for Rent Near Secunderabad - Book Your Weekend Escape
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Secunderabad, a sister city to Hyderabad, shares the city's historic charm while standing apart as a vibrant and bustling area. Originally established as a British cantonment, Secunderabad has grown into a thriving centre for trade, IT, and tourism. Divided from Hyderabad by the picturesque Hussain Sagar Lake, Secunderabad offers a unique blend of history, culture, and modern living.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Secunderabad.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for rent near Secunderabad featuring a private swimming pool, outdoor barbecue setup, lush natural surroundings, and air-conditioned furnished rooms with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        That blend of old and new is exactly what makes Secunderabad such an interesting base  but it also means there's rarely a dull, quiet corner to actually switch off in. Between the markets, the cantonment-era landmarks, and the steady flow of people through MG Road and SD Road, a proper break usually means leaving the city limits altogether, which is where a farmhouse stay comes in.
                    </p>
                </section>

                {/* Section: Why Secunderabad? */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Secunderabad?
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Secunderabad offers a perfect mix of history, shopping, and food, making it one of Hyderabad's busiest destinations. Key highlights include the following:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {secunderabadHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Farmhouse Rentals Near Secunderabad */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Farmhouse Rentals Near Secunderabad
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        If you're based in Secunderabad or nearby areas and looking for a peaceful escape, Dozzy Farmhouses offers excellent options located around 50 to 90 km from Secunderabad. These farmhouses combine comfort, privacy, and easy accessibility, making them suitable for weekend trips, family gatherings, and special events. Since Secunderabad is located farther from popular farmhouse zones like Shamshabad, travel distance can vary depending on the property location.
                    </p>
                    <p className="leading-relaxed text-gray-700 font-medium">
                        Key points to consider:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {rentalKeyPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Comparison Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Comparing the Top Farmhouses Near Secunderabad
                    </h2>

                    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200">
                        <table className="w-full text-left border-collapse bg-white">
                            <thead>
                                <tr className="bg-[#556ee6] text-white">
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Farmhouse</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Best Suited For</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Standout Feature</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-gray-700">
                                {comparisonData.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium border-r border-gray-100">{row.name}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.suitedFor}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.feature}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Section: Featured Farmhouses */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Featured Farmhouses Near Secunderabad
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Dozzy 1880 Farmhouse */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-[#556ee6] mb-3 text-center">Dozzy 1880</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Dozzy offers some of the finest farmhouses for rent near Secunderabad, including Dozzy 1880 Farmhouse, a peaceful retreat surrounded by nature. With amenities like a swimming pool, air-conditioned rooms, comfortable beds, and entertainment options, it provides a relaxing stay for families and groups.
                                </p>
                                <p className="text-sm text-gray-600 leading-relaxed mt-2">
                                    Away from Secunderabad’s busy city life, Dozzy 1880 offers a simple escape where greenery, privacy, and a refreshing pool create the perfect setting to unwind.
                                </p>
                            </div>
                        </div>

                        {/* Dozzy 1958 Farmhouse */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-[#556ee6] mb-3 text-center">Dozzy 1958</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Located in the peaceful surroundings of Shamshabad, Dozzy’s Dozzy 1958 Farmhouse offers a comfortable escape with lush greenery and modern amenities. The farmhouse includes air-conditioned rooms, TVs, fridges, and cosy beds, making it ideal for families and groups.
                                </p>
                                <p className="text-sm text-gray-600 leading-relaxed mt-2">
                                    Its self-contained setup makes it a convenient choice for guests travelling from Secunderabad, offering a relaxing stay without the need for extra planning.
                                </p>
                            </div>
                        </div>

                        {/* Dozzy 1844 Farmhouse */}
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-[#556ee6] mb-3 text-center">Dozzy 1844</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    Located near Shamshabad, Dozzy 1844 Farmhouse offers a premium stay experience with modern amenities, comfortable spaces, and a dedicated BBQ area for outdoor gatherings. It is ideal for weekend getaways, family trips, and group celebrations.
                                </p>
                                <p className="text-sm text-gray-600 leading-relaxed mt-2">
                                    For guests travelling from Secunderabad, its flexible stay options make it a convenient choice, whether planning a short visit or an extended relaxing getaway.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white p-5 rounded-lg border border-gray-200">
                                <h3 className="font-semibold text-gray-900 mb-2">
                                    {faq.question}
                                </h3>
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section: Book Your Farmhouse Today (SEPARATE CONTAINER WITH DOWNLOAD BUTTONS) */}
                <section className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-center space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900">Book Your Farmhouse Today</h2>
                    <p className="text-gray-700 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                        Farmhouse rentals near Secunderabad offer a perfect escape from the fast-paced city life. Surrounded by nature and equipped with modern amenities, these farmhouses provide a peaceful retreat ideal for family and friends to relax, recharge, and enjoy each other's company.
                    </p>
                    <p className="text-gray-600 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether you're hosting a celebration or simply enjoying a weekend break, these farmhouses offer the perfect setting for any occasion.
                    </p>
                    
                    {/* App Download Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
                        <a
                            href="https://play.google.com/store/apps/details?id=com.dozzy_customer"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-xl shadow-md transition-all duration-200 border border-gray-800"
                        >
                            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L18.81,13.12C19.46,12.47 19.46,11.53 18.81,10.88L16.81,8.88L14.81,10.88L16.81,12.88M4.27,1.44L14.81,11.98L17.53,9.26L5.3,2.15C4.92,1.93 4.56,1.69 4.27,1.44M4.27,22.56C4.56,22.31 4.92,22.07 5.3,21.85L17.53,14.74L14.81,12.02L4.27,22.56Z" />
                            </svg>
                            <div className="text-left">
                                <div className="text-[10px] uppercase tracking-wider text-gray-300">GET IT ON</div>
                                <div className="text-sm font-semibold leading-none">Google Play</div>
                            </div>
                        </a>

                        <a
                            href="https://apps.apple.com/in/app/dozzy-farmhouse-rental/id6670319530"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-black text-white hover:bg-gray-800 px-6 py-3 rounded-xl shadow-md transition-all duration-200 border border-gray-800"
                        >
                            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                            </svg>
                            <div className="text-left">
                                <div className="text-[10px] uppercase tracking-wider text-gray-300">Download on the</div>
                                <div className="text-sm font-semibold leading-none">App Store</div>
                            </div>
                        </a>
                    </div>
                </section>

                {/* Section: Conclusion (SEPARATE CONTAINER) */}
                <section className="bg-[#556ee6] text-white rounded-2xl p-8 text-center space-y-4">
                    <h2 className="text-2xl font-bold">Conclusion</h2>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                        Secunderabad's rich mix of history, shopping, and food is exactly what makes it such a lively place to live and work and exactly why a genuine break from it matters. Whether it's the effortless calm of Dozzy 1880, the family-ready comfort of Dozzy 1958, or the premium flexibility of Dozzy 1844 Farmhouse, the 50–90 km stretch toward Shamshabad offers a real change of pace for anyone based in Secunderabad.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        With Dozzy, planning that escape is simple, verified, and built around giving you back the quiet that the city rarely offers on its own.
                    </p>
                    <div className="pt-4">
                        <a
                            href="https://www.dozzy.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-white text-emerald-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-emerald-50 transition-colors"
                        >
                            Visit Dozzy.com or Download the App
                        </a>
                    </div>
                </section>

            </main>
        </div>
    );
}

export async function getServerSideProps({ req, query, params }) {
    const host = req.headers.host;
    const canonicalUrl = host.includes('.in')
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-secunderabad`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-secunderabad`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}