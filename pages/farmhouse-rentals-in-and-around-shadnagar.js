import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function ShadnagarFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1853", bedrooms: "2", price: "₹5000 / 11 hrs; ₹6000 / 22 hrs", people: "-" },
        { name: "Dozzy 1704", bedrooms: "7", price: "₹9000 / 11 hrs; ₹10000 / 22 hrs", people: "20" }
    ];

    const trustPoints = [
        "Verified farmhouses in Hyderabad listings with real photos",
        "Transparent pricing with no hidden charges",
        "Flexible 11-hour and 22-hour booking options",
        "Amenities like private pools, lawns, barbecue setups, indoor games, and cricket courts",
        "Options ranging from budget stays to luxury villas"
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Private lawns, pools, and music setups" },
        { title: "Corporate Outings", description: "Team-building activities with outdoor games and open spaces" },
        { title: "Family Gatherings", description: "Bonfires, kids' play areas, and cozy dining setups" },
        { title: "Couple Retreats", description: "Quiet and private stays for couples" },
        { title: "Bachelor & Bachelorette Nights", description: "Alcohol-permitted and music-friendly options" },
        { title: "Pre-Wedding Shoots", description: "Green backdrops and scenic farmhouses for photography" }
    ];

    const nearbyAttractions = [
        { name: "Shadnagar Lake", description: "Calm lake ideal for evening walks and picnics" },
        { name: "Ramoji Film City", description: "Perfect for a day trip and sightseeing" },
        { name: "Sanghi Temple", description: "Hilltop temple with scenic views" },
        { name: "Pedda Amberpet Lake", description: "Short drive for a quiet outing" }
    ];

    const faqs = [
        {
            question: "1. What is the average price of a farmhouse in Shadnagar?",
            answer: "Prices range from ₹6000 for 11 hours to ₹15000 for premium villas."
        },
        {
            question: "2. Are Shadnagar farmhouses family-friendly?",
            answer: "Yes, many are safe for children, with play areas and secure boundaries."
        },
        {
            question: "3. Can I book a farmhouse for a single day?",
            answer: "Yes, you can book flexible 11-hour or 22-hour stays."
        },
        {
            question: "4. Do these farmhouses have swimming pools?",
            answer: "Many mid-range and premium villas include private pools."
        },
        {
            question: "5. Are they suitable for corporate outings?",
            answer: "Absolutely. They offer open lawns, event spaces, and outdoor games for teams."
        },
        {
            question: "6. Which Shadnagar farmhouse is better for a small group of 6–8 people?",
            answer: "Dozzy 1853 is the better fit here, priced at ₹5000 and sized appropriately for a smaller, budget-conscious group."
        },
        {
            question: "7. Is Dozzy 1704 worth the higher price for a bigger family event?",
            answer: "Yes, if your group is closer to 20 guests, the additional space and capacity make it a more practical choice than trying to fit a larger group into a smaller property."
        },
        {
            question: "8. Is Shadnagar better suited for quiet stays or big parties?",
            answer: "With only two properties listed, Shadnagar currently leans more toward intimate, small-group stays rather than large-scale events."
        },
        {
            question: "9. Can I pair a Shadnagar farmhouse stay with sightseeing?",
            answer: "Yes, Shadnagar Lake and Sanghi Temple are both close enough to fit into the same trip without adding much travel time."
        },
        {
            question: "10. Are there enough options in Shadnagar to compare before booking?",
            answer: "With just two listings currently available, comparing them directly on price and capacity is quick, though it's worth checking back periodically as more properties may be added."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouses for Small Events in Shadnagar, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouses for small events in Shadnagar, Hyderabad? Discover verified Dozzy listings with private pools, lawns, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Farmhouses for Small Events in Shadnagar, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouses for small events in Shadnagar, Hyderabad? Discover verified Dozzy listings with private pools, lawns, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouses for Small Events in Shadnagar, Hyderabad - Book Your Getaway Today
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Shadnagar is becoming a popular farmhouse destination near Hyderabad, offering peaceful surroundings, greenery, and easy city access. It is ideal for private getaways, family outings, weekend stays, and small celebrations.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Shadnagar.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for small events in Shadnagar, Hyderabad, featuring a swimming pool, spacious outdoor lawn, barbecue setup, and peaceful green surroundings with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can explore verified farmhouses in Shadnagar, including budget-friendly stays and premium villas with private pools, lawns, and event spaces. These properties are especially suitable for intimate gatherings and relaxed experiences.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Shadnagar */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Shadnagar
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Shadnagar offers a balance of natural beauty and accessibility. Farmhouses here feature wide lawns, pools, barbecue setups, and spaces for parties or quiet retreats. Whether it's a birthday party, bachelor night, corporate outing, or family gathering, you can find options that fit every budget. Many farmhouses also allow music systems, bonfires, and outdoor sports, making them suitable for group fun.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        At around 35 km from the city centre, Break and Shadnagar sit in a comfortable middle ground: far enough to feel like a genuine break and close enough that a 50–60 minute drive doesn't eat too heavily into your day.
                    </p>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Shadnagar Area)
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
                        We also allow you to include extra guests beyond the listed capacity at ₹400 per person, making it easier for larger groups to enjoy the farmhouse together.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Only two properties are currently listed for Shadnagar, which makes the comparison fairly straightforward: Dozzy 1853 is the clear entry-level pick at ₹5000, well suited to a small, budget-conscious group, while Dozzy 1704 sits at nearly double the price but offers a considerably larger setup built for 20 guests. That gap is worth planning around if your group is closer to 6–8 people; Dozzy 1853 is the more sensible choice, but for a bigger family gathering or celebration, the extra bedrooms and capacity on Dozzy 1704 justify the higher rate.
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
                        With only two properties listed for this location, verified photos matter even more here. There's less room to compare across a wide table of options, so knowing exactly what each of these two farmhouses looks like before booking becomes more important than it might be for locations with a dozen or more listings.
                    </p>
                </section>

                {/* Section: Event-Specific Farmhouses */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Event-Specific Farmhouse Uses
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
                        Given Shadnagar's smaller property count, it tends to work best for the more intimate end of this list: couple retreats, small birthday gatherings, and quiet family stays rather than large-scale corporate events that might be better matched to locations with bigger, higher-capacity listings.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Shadnagar
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        Four solid attractions within reach make it easy to build a fuller day around a Shadnagar farmhouse stay. A quiet evening walk at Shadnagar Lake pairs particularly well with a calm, couple-friendly booking, while a family with more time could extend the trip toward Ramoji Film City.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Shadnagar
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
                        Shadnagar is one of the best locations for peaceful yet accessible farmhouse stays near Hyderabad. From budget-friendly rentals to luxury villas with pools and lawns, Dozzy helps you find the best farmhouse in Hyderabad for any occasion. Whether it's a party, family gathering, or quiet retreat, booking here is simple, transparent, and stress-free.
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
                        Shadnagar is one of the best locations for a peaceful yet accessible farmhouse stay near Hyderabad. With a smaller but clearly differentiated pair of options – an affordable entry-level pick and a larger, higher-capacity villa – it's a straightforward choice for smaller groups and family celebrations alike.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        From budget-friendly rentals to more spacious villas with pools and lawns, Dozzy helps you find the right farmhouse in Hyderabad for any occasion. Whether it's a party, family gathering, or quiet retreat, booking here is simple, transparent, and stress-free.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-shadnagar`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-shadnagar`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}