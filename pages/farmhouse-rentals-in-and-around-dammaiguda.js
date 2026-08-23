import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function DammaigudaFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1880", bedrooms: "3", price: "₹10000 / 11 hrs; ₹12000 / 22 hrs", capacity: "15" }
    ];

    const trustPoints = [
        "Verified farmhouses with real photos and honest amenity details",
        "Clear pricing and no hidden charges",
        "Flexible booking slots (11-hour and 22-hour options)",
        "Properties ranging from budget stays to luxury villas",
        "Amenities like pools, BBQ setups, lawns, and indoor games"
    ];

    const targetAudience = [
        {
            title: "Families from ECIL and Nagaram",
            description: "Shortest possible drive for a proper farmhouse day, safe secure lawns for children, and easy to combine with a Kapra Lake evening walk."
        },
        {
            title: "Office Teams",
            description: "Quick access makes half-day outings realistic, open lawns suit structured team activities, and close enough for an after-work team celebration."
        },
        {
            title: "Birthday Groups",
            description: "Poolside setup ideal for smaller birthday gatherings, music systems already available onsite, and budget-friendly options for casual celebrations."
        },
        {
            title: "Friend Groups",
            description: "Bonfire and BBQ setups for a relaxed evening, indoor games as backup during hot afternoons, and easy to plan even on short notice."
        }
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Poolside fun and music systems for private celebrations" },
        { title: "Corporate Outings", description: "Outdoor activities and open spaces for team building" },
        { title: "Family Gatherings", description: "Safe play areas, spacious lawns, and cozy event setups" },
        { title: "Couple Retreats", description: "Peaceful private stays away from the city noise" },
        { title: "Bachelor Nights", description: "Alcohol-permitted options with sound systems and privacy" },
        { title: "Pre-Wedding Shoots", description: "Scenic backdrops with lush greenery and private swimming pools" }
    ];

    const nearbyAttractions = [
        { name: "Kapra Lake", description: "A relaxing spot for peaceful evening walks and outdoor picnics" },
        { name: "Pocharam Dam", description: "Great for a scenic drive, nature views, and outdoor activities" },
        { name: "Shamirpet Lake", description: "A serene nature spot known for boating and birdwatching" },
        { name: "Sainikpuri Cafes", description: "Trendy eateries, coffee shops, and popular local hangouts nearby" },
        { name: "ECIL Zone", description: "Convenient shopping, dining, and commercial options close to the area" }
    ];

    const faqs = [
        {
            question: "1. What is the price range of farmhouses in Dammaiguda?",
            answer: "Prices start from around ₹5000 and go up to ₹15000 depending on the amenities, number of bedrooms, and property size."
        },
        {
            question: "2. Are these farmhouses good for family gatherings?",
            answer: "Yes, most farmhouses feature safe lawns, private swimming pools, and kid-friendly spaces perfect for family events."
        },
        {
            question: "3. Can I book for just one day?",
            answer: "Yes, Dozzy offers both 11-hour day packages and 22-hour overnight stay options."
        },
        {
            question: "4. Are bachelor parties allowed here?",
            answer: "Yes, many farmhouses allow music, bonfires, and alcohol for private gatherings."
        },
        {
            question: "5. Do these farmhouses have swimming pools?",
            answer: "Several listings include private swimming pools along with wide lawns and indoor game setups."
        },
        {
            question: "6. How far is Dammaiguda from central Hyderabad?",
            answer: "It's around 20 to 25 km, which translates to roughly a 40- to 45-minute drive from central areas."
        },
        {
            question: "7. Do farmhouses include indoor games?",
            answer: "Yes, many farmhouses offer indoor games such as carrom, pool tables, and table tennis."
        },
        {
            question: "8. Can I bring my own food?",
            answer: "Yes, most farmhouses allow outside catering and self-brought food."
        },
        {
            question: "9. Are these farmhouses good for corporate events?",
            answer: "Definitely, they offer spacious lawns and halls suitable for office team outings and half-day offsites."
        },
        {
            question: "10. How do I book through Dozzy?",
            answer: "Just visit the Dozzy app or website, choose your group size and budget, browse real photos, and confirm your booking instantly."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouses for Birthday Parties Near Dammaiguda, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouses near Dammaiguda, Hyderabad? Discover verified Dozzy listings with private pools, lawns, indoor games, and BBQ setups close to ECIL and Nagaram." />
                <meta property="og:title" content="Farmhouses for Birthday Parties Near Dammaiguda, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouses near Dammaiguda, Hyderabad? Discover verified Dozzy listings with private pools, lawns, indoor games, and BBQ setups close to ECIL and Nagaram." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouses for Birthday Parties Near Dammaiguda, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        If you're searching for a calm and spacious spot for your next gathering, a farmhouse near Dammaiguda is a great choice. Just a short drive from ECIL and Nagaram, this area has become popular for family get-togethers, office team outings, and private parties.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Dammaiguda.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Spacious farmhouse near Dammaiguda and ECIL, Hyderabad, featuring a private swimming pool, wide lawns, BBQ setup, and verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        The farmhouses here come with wide lawns, swimming pools, indoor games, and cozy spaces for celebrations.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can easily compare listings, see real photos, and check each farmhouse in Hyderabad with price details before booking. Whether you need a small property for a birthday party or the best farmhouse in Hyderabad for a larger gathering, you'll find the right fit without any confusion.
                    </p>
                </section>

                {/* Section: Where Is Dammaiguda Located */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Where Is Dammaiguda Located
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Dammaiguda sits in the northeastern part of Hyderabad, close to ECIL and Nagaram. It is one of the closest farmhouse zones to the city on this list.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>About 20 to 25 km from central Hyderabad</li>
                        <li>Roughly 40 to 45 minutes by road</li>
                        <li>Easy access from ECIL, Nagaram, and Kapra</li>
                        <li>A short, mostly local drive without heavy highway stretches</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        Because it sits so close to the city, Dammaiguda works particularly well for short-notice plans and half-day visits.
                    </p>
                </section>

                {/* Section: Why Dammaiguda Works So Well for Quick Getaways */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Dammaiguda Works So Well for Quick Getaways
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Being closer to the city changes what a Dammaiguda trip actually feels like compared to farther zones:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>A shorter drive means less travel fatigue for the group</li>
                        <li>Easier to organize on a weekday evening or short-notice weekend</li>
                        <li>Kapra Lake and Pocharam Dam add nearby options for a longer day out</li>
                        <li>A genuine sense of open space despite being close to ECIL</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        This makes Dammaiguda a practical choice for groups who want a proper farmhouse experience without committing an entire day to travel.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Dammaiguda */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Dammaiguda
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Dammaiguda offers the perfect balance of convenience and greenery. It's close enough to the city for easy access yet peaceful enough to feel like a real getaway.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Many farmhouses here provide private swimming pools, spacious lawns for cricket, football, and badminton, bonfire & barbecue setups, indoor game zones for carrom, pool, and table tennis, as well as music systems for parties.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Travellers on a budget can even find a farmhouse for rent in Hyderabad for under ₹5,000, making it affordable for small groups who just want to relax without overspending.
                    </p>
                </section>

                {/* Section: Who Books Farmhouses in Dammaiguda */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Who Books Farmhouses in Dammaiguda
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {targetAudience.map((group, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-lg border border-gray-200 space-y-2">
                                <h3 className="font-bold text-[#556ee6]">{group.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{group.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Dammaiguda Area)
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
                                        <td className="py-3 px-4 border-r border-gray-100">{row.capacity}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="leading-relaxed text-gray-700 italic text-sm mt-2">
                        We also allow you to include additional guests beyond the listed capacity at ₹400 per person, making it easier for larger groups to enjoy the farmhouse together.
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
                </section>

                {/* Section: Event-Specific Uses */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Event-Specific Uses of Farmhouses
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {eventTypes.map((event, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                                <h3 className="font-bold text-[#556ee6] mb-1">{event.title}</h3>
                                <p className="text-sm text-gray-600">{event.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Dammaiguda
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Section: Small Details That Make Dammaiguda Convenient */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Small Details That Make Dammaiguda Convenient
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        A few things worth knowing before you plan a trip here:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Traffic near ECIL can build up in the early evening on weekdays</li>
                        <li>Weekend mornings tend to be the smoothest time to travel</li>
                        <li>Kapra Lake makes a good add-on stop before or after the farmhouse visit</li>
                        <li>The short distance makes this an easy pick for spontaneous plans</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        For groups that want a genuine farmhouse day without a long commitment, Dammaiguda's proximity is its biggest advantage.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Dammaiguda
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
                        Farmhouses near Dammaiguda give you the right mix of comfort, privacy, and fun. Whether you're looking for a budget-friendly stay like a farmhouse for rent in Hyderabad under ₹5,000 or planning something big at the best farmhouse in Hyderabad, Dozzy makes booking simple and reliable.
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
                                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L18.81,13.12C19.46,12.47 19.46,11.53 18.81,10.88L16.81,8.88L14.81,10.88L16.81,12.88M4.27,1.44L14.81,11.98L17.53,9.26L5.3,2.15C4.92,1.93 4.56,1.69 4.27,1.44M4.27,22.56C4.56,22.31 4.92,22.07 5.3,21.85L17.53,14.74L14.81,12.02L4.27,12.02L4.27,22.56Z" />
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
                        Farmhouses near Dammaiguda give you the right mix of comfort, privacy, and fun. Whether you're looking for a budget-friendly stay like a farmhouse for rent in Hyderabad under ₹5,000 or planning something big at the best farmhouse in Hyderabad, Dozzy makes booking simple and reliable.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        From casual escapes to grand celebrations, find the perfect place without any stress.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-dammaiguda`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-dammaiguda`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}