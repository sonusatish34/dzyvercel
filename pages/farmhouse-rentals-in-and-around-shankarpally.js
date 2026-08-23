import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function ShankarpallyFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        {
            name: "Dozzy 1700",
            bedrooms: "3",
            price: "₹9000 / 11 hrs; ₹10000 / 22 hrs",
            people: "15"
        }
    ];

    const shankarpallyHighlights = [
        "Ideal for birthday parties, bachelor nights, corporate outings, and family celebrations.",
        "Wide range of budget and premium farmhouses to suit different group sizes.",
        "Most properties include private swimming pools, BBQ areas, spacious lawns, and sound systems.",
        "Many farmhouses allow alcohol and offer outdoor spaces for cricket, football, and bonfire nights.",
        "Great option for those looking for a farmhouse for rent in Hyderabad under ₹10,000 without compromising on quality.",
        "Close proximity to the Financial District makes it perfect for spontaneous weekend plans, even with last-minute bookings."
    ];

    const trustPoints = [
        "Verified listings with real photos and amenities",
        "Flexible 11-hour and 22-hour booking slots",
        "Transparent farmhouse in Shankarpally with price details upfront",
        "Options ranging from budget stays to premium villas with pools and lawns"
    ];

    const eventTypes = [
        {
            title: "Birthday Parties",
            description: "Pools, lawns, and music-ready setups"
        },
        {
            title: "Corporate Outings",
            description: "Outdoor team activities with spacious seating areas"
        },
        {
            title: "Family Gatherings",
            description: "Kid-friendly play areas, bonfires, and cozy spaces"
        },
        {
            title: "Couple-Friendly Stays",
            description: "Peaceful retreats surrounded by greenery"
        },
        {
            title: "Bachelor & Bachelorette Nights",
            description: "Alcohol-permitted stays with sound systems"
        },
        {
            title: "Pre-Wedding Shoots",
            description: "Scenic farmhouse backdrops with wide lawns and open skies"
        }
    ];

    const nearbyAttractions = [
        {
            name: "Gandipet Lake (Osman Sagar)",
            description: "Great for boating and picnics"
        },
        {
            name: "Mrugavani National Park",
            description: "A wildlife sanctuary filled with deer and birds"
        },
        {
            name: "Chilkur Balaji Temple",
            description: "Known as the \"Visa Balaji Temple\""
        },
        {
            name: "Ananthagiri Hills",
            description: "Famous for trekking, camping, and road trips"
        },
        {
            name: "Financial District (Gachibowli)",
            description: "Just a short drive away, making it super accessible"
        }
    ];

    const faqs = [
        {
            question: "1. Is Shankarpally a good option if I'm booking last-minute for the weekend?",
            answer: "Yes, because it's so close to Gachibowli and the Financial District, Shankarpally is one of the easier farmhouse areas to book on short notice without the longer commute some other locations require."
        },
        {
            question: "2. Is the ₹9000 farmhouse in Shankarpally worth it compared to cheaper options elsewhere?",
            answer: "For a 3-bedroom property that fits up to 15 guests with a pool, lawn, and BBQ setup included, it's a solid mid-range pick, especially once you factor in the small price difference between the 11-hour and 22-hour slots."
        },
        {
            question: "3. Can I combine a Shankarpally farmhouse stay with sightseeing nearby?",
            answer: "Yes, easily. Gandipet Lake, Mrugavani National Park, and Chilkur Balaji Temple are all close enough to fit into the same trip without extending your travel time much."
        },
        {
            question: "4. Is Shankarpally better for parties or quiet family stays?",
            answer: "Both, actually. The same property-type  pool, lawn, and BBQ setup  work equally well for a lively birthday party or a low-key family weekend, depending on how you use the space."
        },
        {
            question: "5. What's the easiest way to lock in a Shankarpally farmhouse before it gets booked out for the weekend?",
            answer: "Booking directly through the Dozzy app or website is fastest; you can check real-time availability, confirm your date, and lock in your slot instantly instead of waiting on a call-back."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouses with Pool in Shankarpally, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouses with pool in Shankarpally, Hyderabad? Discover verified Dozzy listings with open lawns, private pools, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Farmhouses with Pool in Shankarpally, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouses with pool in Shankarpally, Hyderabad? Discover verified Dozzy listings with open lawns, private pools, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouses with Pool in Shankarpally, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        If you're looking for a weekend escape that's neither too crowded nor too far from Hyderabad, Shankarpally is an ideal choice. With open lawns, private pools, easy ORR access, and a mix of budget and premium farmhouses, it offers a relaxing getaway without spending your entire weekend on travel.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Shankarpally.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse with pool in Shankarpally, Hyderabad, featuring spacious lawns, outdoor BBQ area, swimming pool, and event spaces. Ideal for weekend escapes, birthday parties, corporate outings, and family gatherings with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, browsing these options is straightforward: verified listings, clear pricing, and real photos, so you know exactly what you're booking before you commit to a date.
                    </p>
                </section>

                {/* Section: Why Shankarpally Keeps Pulling People Back */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Shankarpally Keeps Pulling People Back
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Shankarpally is a popular farmhouse destination because it combines peaceful surroundings with easy access from Hyderabad. Just a short drive from Gachibowli and the Financial District, it's an excellent choice for weekend getaways, parties, and family events.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {shankarpallyHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Top Farmhouse Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouse for Rent in Hyderabad (Shankarpally Area)
                    </h2>

                    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200">
                        <table className="w-full text-left border-collapse bg-white">
                            <thead>
                                <tr className="bg-[#556ee6] text-white">
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Farmhouse Name</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">No of Bedrooms</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Price</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Number of People Allowed</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-gray-700">
                                {pricingData.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium border-r border-gray-100">{row.name}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.bedrooms}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.price}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.people}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="leading-relaxed text-gray-700 italic text-sm mt-2">
                        We also allow you to include additional guests beyond the listed capacity at ₹400 per person, making it easier for larger groups to enjoy the farmhouse together.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        The 22-hour stay offers excellent value, costing just ₹1,000 more than the 11-hour option while giving you double the time. For a group of 15, that's only about ₹67 extra per person for an overnight stay. If your group exceeds 15 guests, the ₹400 per-person add-on is often more affordable than booking a larger farmhouse.
                    </p>
                </section>

                {/* Section: Why You Can Trust Dozzy */}
                <section className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        Why You Can Trust Dozzy
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {trustPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Event-Specific Farmhouses */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Event-Specific Farmhouses
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {eventTypes.map((event, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                                <h3 className="font-bold text-[#556ee6] mb-1">{event.title}</h3>
                                <p className="text-sm text-gray-600">{event.description}</p>
                            </div>
                        ))}
                    </div>

                    <p className="leading-relaxed text-gray-700">
                        The range of use cases here says a lot about why Shankarpally works for almost any group size or occasion. A birthday group of ten leaning on the pool and music setup has just as good an experience as a corporate team of twenty using the open lawn for outdoor games – the property flexes to whatever the day actually calls for rather than being built around one specific type of event.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Shankarpally, Hyderabad
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        These nearby spots turn a straightforward farmhouse stay into something closer to a mini day-trip. A family booking the 22-hour slot, for example, could easily start the next morning with a quiet visit to Mrugavani National Park before heading back into the city. A group looking for something more scenic could build in a short detour to Ananthagiri Hills without adding much to the overall drive.
                    </p>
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
                        If you've been waiting for a reason to actually take that weekend break, this is it. Shankarpally gives you the rare combination of genuine greenery, a short drive, and pricing that doesn't punish you for wanting a bit more space and privacy.
                    </p>
                    <p className="text-gray-600 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's a farmhouse for rent in Hyderabad under ₹10,000 or something with a bit more room for a bigger group, Dozzy makes the whole process – browsing, comparing, and booking – quick and transparent from start to finish.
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
                        If you are in search of a scenic but accessible place in Hyderabad, Shankarpally is one of the greatest options for a farmhouse break. Its nearness to Gachibowli, its blend of budget and quality alternatives, and its simple matching with adjacent lakes and hills make it a genuinely well-rounded pick – not just for one kind of event but for practically any group considering a vacation from the city.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Dozzy’s verified listings and transparent prices make booking one easy, reliable and refreshingly stress-free.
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
        ? `https://www.dozzy.in/farmhouses-with-pool-in-shankarpally-hyderabad`
        : `https://www.dozzy.com/farmhouses-with-pool-in-shankarpally-hyderabad`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}