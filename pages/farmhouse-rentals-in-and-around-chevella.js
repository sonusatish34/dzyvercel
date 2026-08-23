import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function ChevellaFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1583", bedrooms: "2", price: "₹6000 / 11 hrs and ₹7000 / 22 hrs", people: "18" },
        { name: "Dozzy 1749", bedrooms: "2", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", people: "12" },
        { name: "Dozzy 1715", bedrooms: "3", price: "₹8500 / 11 hrs, ₹9500 / 22 hrs", people: "15" },
        { name: "Dozzy 1674", bedrooms: "3", price: "₹9000 / 11 hrs, ₹10500 / 22 hrs", people: "18" },
        { name: "Dozzy 1862", bedrooms: "3", price: "₹10000 / 11 hrs, ₹12000 / 22 hrs", people: "20" },
        { name: "Dozzy 1754", bedrooms: "3", price: "₹9000 / 11 hrs, ₹10000 / 22 hrs", people: "18" },
        { name: "Dozzy 1825", bedrooms: "3", price: "₹9500 / 11 hrs, ₹10500 / 22 hrs", people: "20" },
        { name: "Dozzy 1837", bedrooms: "4", price: "₹9500 / 11 hrs, ₹10500 / 22 hrs", people: "20" }
    ];

    const chevellaHighlights = [
        "Many Chevella farmhouses include pools, lawns, BBQ setups, and music systems.",
        "Some also allow alcohol and offer outdoor games like cricket and football, making it a go-to spot for all kinds of gatherings.",
        "Eight distinct properties are currently listed here, spanning a genuinely wide range from a compact 2-bedroom stay for 18 guests at ₹6000 right up to a 4-bedroom villa.",
        "Works equally well for a budget-conscious group and one that's willing to spend a bit more for extra space and finish."
    ];

    const trustPoints = [
        "A wide list of farmhouses in and around Chevella",
        "Verified photos and amenities",
        "Secure booking with no hidden fees",
        "Flexible 11-hour and 22-hour stay slots",
        "Farmhouse in Hyderabad with price details clearly listed",
        "Options from budget-friendly to luxury stays",
        "Amenities like pools, lawns, BBQ setups, and indoor/outdoor games"
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Lawns, pools, and private dining spaces" },
        { title: "Corporate Outings", description: "Outdoor games, seating, and peaceful event setups" },
        { title: "Family Gatherings", description: "Bonfires, kids' play zones, and open lawns" },
        { title: "Couple-Friendly Stays", description: "Private retreats surrounded by greenery" },
        { title: "Bachelor & Bachelorette Nights", description: "Music, alcohol-permitted spaces, and late-night fun" },
        { title: "Pre-Wedding Shoots", description: "Scenic farmhouse backdrops for memorable photos" }
    ];

    const nearbyAttractions = [
        { name: "Ananthagiri Hills", description: "Famous for trekking, camping, and scenic drives" },
        { name: "Kotepally Reservoir", description: "Great for kayaking, boating, and water activities" },
        { name: "Mrugavani National Park", description: "A wildlife sanctuary with deer, peacocks, and lush greenery" },
        { name: "Chilkur Balaji Temple", description: "The popular \"Visa Balaji Temple\" is just a short drive away" },
        { name: "Srisailam Highway Scenic Drive", description: "Known for its greenery and peaceful views" }
    ];

    const faqs = [
        {
            question: "1. Can I find a budget-friendly farmhouse in Chevella?",
            answer: "Yes, we list affordable farmhouses starting around ₹7000, ideal for smaller groups and quick getaways."
        },
        {
            question: "2. What is the price range for a farmhouse in Hyderabad (Chevella)?",
            answer: "Most farmhouses range from ₹6000 to ₹15000 depending on the property size, amenities, and rental duration."
        },
        {
            question: "3. Is Chevella good for corporate or team outings?",
            answer: "Absolutely. With big lawns, indoor halls, and outdoor games, Chevella is a popular choice for office trips and team bonding."
        },
        {
            question: "4. Which is the best farmhouse near Hyderabad for events?",
            answer: "Chevella is one of the top areas. On Dozzy, you can filter listings by budget, guest capacity, and facilities to find the best farmhouse for your event."
        },
        {
            question: "5. How can I book a farmhouse in Chevella with Dozzy?",
            answer: "Visit the Dozzy website or app, enter your budget, date, and group size, compare listings with real photos, and book instantly."
        },
        {
            question: "6. Which Chevella farmhouse gives the best value for a large group on a budget?",
            answer: "Dozzy 1583 stands out clearly; ₹6000 for 18 guests is one of the strongest price-to-capacity ratios across the entire Chevella list."
        },
        {
            question: "7. What if I specifically want more bedrooms rather than just a higher guest limit?",
            answer: "Dozzy 1837 is the only 4-bedroom property listed in Chevella, making it the natural choice for groups prioritising indoor space."
        },
        {
            question: "8. Can I combine outdoor activities like boating or trekking with my Chevella stay?",
            answer: "Yes, Kotepally Reservoir offers boating and kayaking, while Ananthagiri Hills is well suited for trekking, both reachable within the same trip."
        },
        {
            question: "9. Is Chevella a good pick specifically for pre-wedding photography?",
            answer: "Yes, more so than some flatter locations; the hilly terrain and farmland scenery give photos a distinct backdrop that's harder to find elsewhere near Hyderabad."
        },
        {
            question: "10. How do I choose between similarly priced options like Dozzy 1754 and Dozzy 1825?",
            answer: "Since both fit a similar guest count at close price points, it's worth comparing their specific amenities and photos directly rather than deciding on price alone."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Private Farmhouse for Rent in Chevella, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for a private farmhouse for rent in Chevella, Hyderabad? Discover scenic getaway stays with pools, lush greenery, verified listings, and transparent pricing." />
                <meta property="og:title" content="Private Farmhouse for Rent in Chevella, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for a private farmhouse for rent in Chevella, Hyderabad? Discover scenic getaway stays with pools, lush greenery, verified listings, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                        Private Farmhouse for Rent in Chevella, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for the best farmhouse near Hyderabad to celebrate, relax, or host a private gathering? Chevella is one of the most scenic spots for farmhouse rentals, surrounded by hills, farmlands, and a peaceful countryside vibe. Just a short drive from the city, it's ideal if you want a quiet yet well-connected getaway. With Dozzy, you can explore verified listings of farmhouses in Hyderabad with price details shown upfront. From budget-friendly rentals to premium villas with pools and lawns, you'll find the right choice for your event or family stay.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Chevella.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for rent in Chevella, Hyderabad, featuring private swimming pool, outdoor barbecue setup, scenic hilly landscapes, and wide green lawns with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        What sets Chevella apart from some of the flatter, more built-up farmhouse belts around Hyderabad is genuinely the terrain itself – hills and open farmland rather than just cleared plots, which gives the whole area a slightly more scenic, unhurried feel than locations closer to the city's edges.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Chevella */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Chevella
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Chevella is loved for its fresh air, greenery, and open landscapes. Its calm setting makes it perfect for parties, weekend stays, or private celebrations. Whether you're planning a birthday, bachelor party, corporate outing, or just a peaceful family get-together, you'll find everything from affordable rentals to the best farmhouse Hyderabad has for luxury experiences.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {chevellaHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Chevella Area)
                    </h2>

                    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200">
                        <table className="w-full text-left border-collapse bg-white">
                            <thead>
                                <tr className="bg-[#556ee6] text-white">
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Farmhouse Name</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">No of Bedrooms</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Price</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">People Allowed</th>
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
                        Looking closely at this table, Dozzy 1583 is the clear standout for value. ₹6000 for 18 guests is a notably strong price-to-capacity ratio compared to everything else on this list, including some 3-bedroom properties that fit fewer people at a higher cost. On the other end, Dozzy 1837 is the only 4-bedroom option, making it the natural pick if your group specifically wants more indoor space rather than just a higher guest limit. Worth noting too that Dozzy 1754 and Dozzy 1825 both fit around the same 18–20 guests at very close price points, so choosing between them likely comes down to amenities or exact location within Chevella rather than cost alone.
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
                    <p className="leading-relaxed text-gray-700 mt-2">
                        With eight properties spread across a fairly wide price band, verified photos matter more here than they might elsewhere. The terrain in Chevella varies more than in flatter locations, so confirming what a specific property's lawn and surroundings actually look like before booking is genuinely useful.
                    </p>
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
                        The hilly, scenic backdrop unique to Chevella does particularly heavy lifting for two of these use cases in particular: pre-wedding shoots and couple retreats both benefit directly from a setting that looks genuinely different from the flatter farmland found around some other Hyderabad locations.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Chevella, Hyderabad
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        Five attractions is a genuinely strong spread, and two of them, Kotepally Reservoir and Ananthagiri Hills, offer actual outdoor activities (boating, trekking) rather than just sightseeing, which makes Chevella a stronger pick than most locations for groups wanting to build a full day trip around their farmhouse stay.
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
                        Whether it's a weekend party, family get-together, or private function, Dozzy makes it easy to find and book verified farmhouses in Chevella.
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
                        If you're planning a party, trip, or family celebration, Chevella is one of the best areas to rent a farmhouse near Hyderabad. With options ranging from budget stays to luxury villas  and a hilly, scenic backdrop that sets it apart from flatter farmhouse belts nearby, it's simple to find and book the right one.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's for a poolside party, a corporate event, a scenic pre-wedding shoot, or a weekend escape, booking with Dozzy ensures a smooth, secure, and stress-free experience.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-chevella`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-chevella`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}