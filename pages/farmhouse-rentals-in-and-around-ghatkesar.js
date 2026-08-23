import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function GhatkesarFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1643", bedrooms: "1", price: "₹5000 / 11 hrs; ₹6000 / 22 hrs", people: "-" },
        { name: "Dozzy 1725", bedrooms: "1", price: "₹5000 / 11 hrs; ₹6000 / 22 hrs", people: "6" },
        { name: "Dozzy 1795", bedrooms: "1", price: "₹6000 / 11 hrs; ₹8000 / 22 hrs", people: "12" },
        { name: "Dozzy 1697", bedrooms: "3", price: "₹7000 / 11 hrs; ₹9000 / 22 hrs", people: "12" },
        { name: "Dozzy 1671", bedrooms: "3", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "15" },
        { name: "Dozzy 1550", bedrooms: "4", price: "₹10000 / 11 hrs; ₹12000 / 22 hrs", people: "20" }
    ];

    const ghatkesarHighlights = [
        "Spacious lawns, private pools, games, bonfire areas, and BBQ setups for a memorable experience.",
        "Perfect for birthdays, family outings, and group celebrations.",
        "With options ranging from budget-friendly 1-bedroom stays to spacious 4-bedroom villas, Ghatkesar caters to different group sizes and budgets.",
        "Smooth access through the Warangal Highway and Outer Ring Road makes travel quick and hassle-free."
    ];

    const trustPoints = [
        "Verified listings with real photos and amenities",
        "Flexible booking slots (11 hours and 22 hours)",
        "Transparent pricing with no hidden charges",
        "Options from budget stays to premium villas with lawns and pools"
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Pools, lawns and private setups" },
        { title: "Corporate Outings", description: "Spacious outdoor areas and team games" },
        { title: "Family Gatherings", description: "Bonfires, kids' play zones and large dining areas" },
        { title: "Couple-Friendly Stays", description: "Private retreats with complete privacy" },
        { title: "Bachelor & Bachelorette Nights", description: "Music, alcohol-permitted options and fun until late" },
        { title: "Pre-Wedding Shoots", description: "Scenic farmhouse backdrops and greenery" }
    ];

    const nearbyAttractions = [
        { name: "Keesaragutta Temple", description: "A famous Shiva temple surrounded by hills" },
        { name: "Ramoji Film City", description: "A must-visit for entertainment and themed experiences" },
        { name: "Pocharam Reservoir", description: "Great for nature lovers and peaceful walks" },
        { name: "Yadagirigutta Temple", description: "A scenic spiritual spot, perfect for a short trip" }
    ];

    const faqs = [
        {
            question: "1. Can I book a farmhouse with a pool in Ghatkesar?",
            answer: "Yes, several farmhouses in Ghatkesar include private pools, making them perfect for parties, family stays, and weekend relaxation."
        },
        {
            question: "2. What is the price range of farmhouses in Ghatkesar?",
            answer: "Most farmhouses range from ₹8000 to ₹15000 depending on amenities, capacity, and duration of stay."
        },
        {
            question: "3. Is Ghatkesar a good spot for weekend trips?",
            answer: "Absolutely. With lakes, temples, and quick access through the Outer Ring Road, it's a top choice for weekend getaways."
        },
        {
            question: "4. How do I book a farmhouse near Ghatkesar?",
            answer: "You can browse verified listings on Dozzy, compare photos and prices, and book instantly with secure payment options."
        },
        {
            question: "5. Are farmhouses in Ghatkesar suitable for birthdays and events?",
            answer: "Yes, most farmhouses come with lawns, music systems, and event setups ideal for birthdays, anniversaries, and private parties."
        },
        {
            question: "6. Which Ghatkesar farmhouse is the cheapest option with a confirmed guest capacity?",
            answer: "Dozzy 1725 offers the lowest confirmed entry point, ₹5000, for 6 guests, making it ideal for a small, tight-budget group."
        },
        {
            question: "7. Is it worth paying a bit more for a higher guest capacity in Ghatkesar?",
            answer: "Often, yes, Dozzy 1795 fits double the guests of Dozzy 1725 for only ₹1,000 more, offering noticeably better value for slightly larger groups."
        },
        {
            question: "8. What's the best option for a bigger family celebration in Ghatkesar?",
            answer: "Dozzy 1550 is the only 4-bedroom property listed, comfortably hosting up to 20 guests, making it the natural choice for larger events."
        },
        {
            question: "9. Is Ghatkesar a good first-time farmhouse booking option?",
            answer: "Yes, its lower entry-level pricing and short 25 km distance make it a popular, low-risk choice for groups trying a farmhouse stay for the first time."
        },
        {
            question: "10. Can I plan a temple visit and a farmhouse stay in Ghatkesar on the same trip?",
            answer: "Yes, easily. Keesaragutta Temple and Yadagirigutta Temple are both close enough to combine with a farmhouse booking without much added travel time."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Affordable Farmhouses for Rent in Ghatkesar, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for affordable farmhouses for rent in Ghatkesar, Hyderabad? Discover verified Dozzy listings with private pools, spacious lawns, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Affordable Farmhouses for Rent in Ghatkesar, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for affordable farmhouses for rent in Ghatkesar, Hyderabad? Discover verified Dozzy listings with private pools, spacious lawns, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Affordable Farmhouses for Rent in Ghatkesar, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        If you're looking for a peaceful yet well-connected escape, renting a Ghatkesar farmhouse is a perfect choice. Located along the Warangal Highway and just a short drive from Hyderabad, Ghatkesar is known for its clean air, scenic lakes, and open landscapes. It has become a favourite weekend spot for families, youngsters, and corporate groups who want to celebrate in privacy while staying close to the city. The area also offers smooth access through the Outer Ring Road, making travel quick and hassle-free.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Ghatkesar.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Affordable farmhouse for rent in Ghatkesar, Hyderabad, featuring private swimming pool, spacious outdoor lawns, BBQ setup, bonfire area, and party spaces with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        What makes Ghatkesar particularly appealing compared to some farther-out locations is exactly this combination of highway and ring-road connectivity; it's genuinely one of the more effortless drives among Hyderabad's farmhouse belts, which is a big part of why it attracts such a broad mix of visitors, from student groups to families to office teams.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Ghatkesar */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Ghatkesar
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Choosing a farmhouse near Ghatkesar offers more than just accommodation, with spacious lawns, private pools, games, bonfire areas, and BBQ setups for a memorable experience. These farmhouses are perfect for birthdays, family outings, and group celebrations.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {ghatkesarHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Ghatkesar Area)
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
                        Dozzy 1725 is the most budget-friendly option at ₹5000 for 6 guests, making it ideal for small groups. Dozzy 1795 offers double the capacity at 12 guests for only ₹1000 more, while Dozzy 1550 is the best choice for larger gatherings with its 4-bedroom setup for 20 guests.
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
                        Given how accessible Ghatkesar's smaller properties are in price, it's become a particularly popular pick for first-time farmhouse bookers — student groups celebrating a birthday or a small bachelor gathering, testing out the experience before committing to a bigger, pricier property elsewhere.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Ghatkesar, Hyderabad
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        With two temples, a reservoir, and Ramoji Film City all within reach, Ghatkesar offers a genuinely balanced mix of spiritual, natural, and entertainment options – useful for a family looking to combine a quiet farmhouse stay with a short temple visit or a group wanting a fuller day out at Ramoji.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Ghatkesar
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
                        A Ghatkesar farmhouse gives you the perfect balance of nature, privacy, and comfort for your next getaway. Whether it's a party, family outing, or corporate trip, booking through Dozzy ensures you get the right farmhouse at the right price without any hassle.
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
                        A Ghatkesar farmhouse gives you the perfect balance of nature, privacy, and comfort for your next getaway. With entry-level pricing starting around ₹5000 and options scaling up to a 20-guest villa, Ghatkesar genuinely covers more of the budget spectrum than many other locations near Hyderabad – making it an easy first pick for both small groups and bigger family celebrations.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's a party, family outing, or corporate trip, booking through Dozzy ensures you get the right farmhouse at the right price without any hassle.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-ghatkesar`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-ghatkesar`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}