import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function GandiMaisammaFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1721", bedrooms: "2", price: "₹8000 / 11 hrs; ₹9000 / 22 hrs", people: "10" }
    ];

    const gandiMaisammaHighlights = [
        "Spacious lawns and gardens",
        "Private swimming pools",
        "Barbecue and bonfire setups",
        "Indoor game rooms and outdoor sports areas",
        "Music systems for parties",
        "Event-friendly open spaces"
    ];

    const trustPoints = [
        "Verified farmhouse listings with real photos",
        "Transparent pricing and no hidden fees",
        "Options from budget-friendly to premium villas",
        "11-hour and 22-hour flexible booking slots",
        "Amenities like pools, BBQ areas, sports courts, and music setups"
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Private lawns, pools, and music for fun celebrations" },
        { title: "Corporate Outings", description: "Team bonding with outdoor games and event-friendly lawns" },
        { title: "Family Gatherings", description: "Safe and cozy setups for all age groups" },
        { title: "Couple Retreats", description: "Peaceful and private spaces away from the city" },
        { title: "Bachelor & Bachelorette Nights", description: "Alcohol-friendly farmhouses with sound systems" },
        { title: "Pre-Wedding Shoots", description: "Green and scenic backdrops for stunning photos" }
    ];

    const nearbyAttractions = [
        { name: "Durgam Cheruvu Lake", description: "A peaceful outing spot nearby" },
        { name: "Kompally Zone", description: "Popular for restaurants and quick getaways" },
        { name: "Shamirpet Lake", description: "Perfect for boating and birdwatching" },
        { name: "Cine Planet Multiplex", description: "A casual entertainment option within reach" },
        { name: "Sanghi Temple", description: "Scenic temple visits on a hilltop" }
    ];

    const faqs = [
        {
            question: "1. What is the price range for farmhouses here?",
            answer: "They start around ₹5000 and go up to ₹15000, depending on size and amenities."
        },
        {
            question: "2. Are farmhouses in this area family-friendly?",
            answer: "Yes, many include kids' play areas and safe lawns."
        },
        {
            question: "3. Can I book a farmhouse for a day?",
            answer: "Yes, Dozzy offers flexible 11-hour and 22-hour stays."
        },
        {
            question: "4. Do farmhouses include swimming pools?",
            answer: "Yes, several listings come with private pools."
        },
        {
            question: "5. Can these farmhouses host corporate events?",
            answer: "Absolutely, they provide large lawns and spaces for team activities."
        },
        {
            question: "6. Is the 22-hour slot worth booking over the 11-hour option for Dozzy 1721?",
            answer: "Yes, given the price gap is only ₹1000, the overnight stay offers noticeably better value if your group doesn't need to leave the same evening."
        },
        {
            question: "7. What if my group is slightly bigger than 10 guests?",
            answer: "The ₹400 per-person add-on makes it easy to accommodate a group of up to around 12–14 without needing to look for a different property."
        },
        {
            question: "8. Is Gandi Maisamma better suited for small gatherings or large events?",
            answer: "With the currently listed property capped at 10 guests, it currently works best for smaller, more intimate gatherings rather than large-scale events."
        },
        {
            question: "9. Can I combine sightseeing with a Gandi Maisamma farmhouse stay?",
            answer: "Yes, easily. Shamirpet Lake and Sanghi Temple are both close enough to fit comfortably into the same day."
        },
        {
            question: "10. Is there more than one farmhouse option to compare in Gandi Maisamma?",
            answer: "Currently only one property, Dozzy 1721, is listed for this location, though it's worth checking back, as more may be added over time."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Book Cheap Farmhouse Rentals in Gandi Maisamma, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Book cheap farmhouse rentals in Gandi Maisamma, Hyderabad. Explore verified Dozzy listings with private pools, lawns, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Book Cheap Farmhouse Rentals in Gandi Maisamma, Hyderabad | Dozzy" />
                <meta property="og:description" content="Book cheap farmhouse rentals in Gandi Maisamma, Hyderabad. Explore verified Dozzy listings with private pools, lawns, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Book Cheap Farmhouse Rentals in Gandi Maisamma, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Planning a party, weekend getaway, or family reunion? Choosing a farmhouse near Gandi Maisamma is a great way to escape the busy city and enjoy fresh air, wide lawns, and peaceful surroundings. Just a short drive from Hyderabad, this location is popular for private gatherings, birthday celebrations, corporate team outings, and pre-wedding shoots.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Gandi-Maisamma.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse rental in Gandi Maisamma, Hyderabad, featuring a swimming pool, open lawns, BBQ setup, and peaceful surroundings with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can explore verified farmhouses in Gandi Maisamma, from budget-friendly stays to premium villas with private pools and spacious lawns. Whether you need an affordable farmhouse under ₹5000 or a luxury option under ₹10000, there are choices for every occasion.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        Located near Kompally and Shamirpet, Gandi Maisamma offers easy access to nearby attractions, making it a convenient destination for relaxing getaways and day outings.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Gandi Maisamma */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Gandi Maisamma
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {gandiMaisammaHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        This list reads simply, but it covers a genuinely widespread range of use cases. The same property can host a quiet family lunch by the pool in the afternoon and shift into a bonfire-and-music evening later the same day, without needing to change locations.
                    </p>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Gandi Maisamma Area)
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
                        Dozzy 1721 is currently the only listed farmhouse in Gandi Maisamma, offering a 2-bedroom setup for up to 10 guests. Priced at ₹8000 for a day event and ₹9000 for an overnight stay, the overnight option provides better value with only a small price difference. Additional guests can be accommodated with a per-person add-on, making it suitable for slightly larger groups.
                    </p>
                </section>

                {/* Section: Why Book with Dozzy */}
                <section className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        Why Book with Dozzy
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {trustPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        With just one listing to evaluate, transparency counts for a lot here; verified photos and clear pricing mean you're not left guessing what you're booking, even without a wider set of properties to cross-check against.
                    </p>
                </section>

                {/* Section: Event-Specific Uses */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Event-Specific Uses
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
                        Given the property's 10-person capacity, it naturally suits the more intimate end of this list, a close-knit birthday group, a couple's retreat, or a smaller family gathering better than a large corporate offsite that would need more guest capacity.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Gandi Maisamma
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        Five attractions is a strong spread for this location, and the mix here is unusually varied: a lake for quiet mornings, a temple for a spiritual detour, and even a multiplex for groups who want a bit of city-style entertainment folded into their countryside trip.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Gandi Maisamma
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
                        Gandi Maisamma is one of the best spots near Hyderabad for hosting parties, family events, and weekend escapes. Whether you want a farm house for rent in Hyderabad under 5000 for a quick gathering, a farm house for rent in Hyderabad under 10000 with extra amenities, or the best farmhouse in Hyderabad for premium celebrations, Dozzy makes the process simple and transparent.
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
                        Gandi Maisamma offers a convenient farmhouse getaway with easy access to Kompally, Shamirpet, and nearby attractions. With its peaceful surroundings and comfortable connectivity, it is a great choice for families, couples, and small groups looking for a relaxing break away from the city’s busy routine.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Dozzy 1721 provides flexible day and overnight booking options, transparent pricing, and easy guest add-ons, making it a hassle-free choice for birthdays, family gatherings, and private celebrations. Its comfortable setup and simple booking experience make it ideal for those planning a peaceful and enjoyable farmhouse stay near Hyderabad.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-gandi-maisamma`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-gandi-maisamma`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}