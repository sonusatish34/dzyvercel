import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function ChoutuppalFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1755", bedrooms: "5", price: "₹9000 / 11 hrs; ₹10000 / 22 hrs", capacity: "25" }
    ];

    const trustPoints = [
        "Verified farm house for rent in Hyderabad under 5000 listings with real photos",
        "Transparent pricing with no hidden charges",
        "Flexible 11-hour and 22-hour stay options",
        "Amenities like private pools, lawns, barbecue setups, indoor games, and outdoor sports",
        "Options ranging from budget stays to luxury villas"
    ];

    const targetAudience = [
        {
            title: "Large Groups",
            description: "Properties comfortably fitting up to 25 guests with options to add extra guests for bigger events, supported by spacious lawns suited for group activities."
        },
        {
            title: "Families from Eastern Hyderabad",
            description: "Shorter relative drive from Uppal and LB Nagar compared to western zones, quiet secure surroundings for children, and easy proximity to Ramoji Film City."
        },
        {
            title: "Corporate Teams",
            description: "The highway drive naturally creates a full day-out feeling with open spaces suited for structured team activities and overnight stay options for offsites."
        },
        {
            title: "Bachelor and Bachelorette Groups",
            description: "Genuine privacy due to lower property density, alcohol-permitted and music-friendly setups, and a peaceful environment."
        }
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Private lawns, swimming pools, and sound systems for celebrations" },
        { title: "Corporate Outings", description: "Team-building activities with open spaces and outdoor games" },
        { title: "Family Gatherings", description: "Bonfires, kids' play areas, and cozy event setups" },
        { title: "Couple Retreats", description: "Quiet, private stays for relaxation away from city noise" },
        { title: "Bachelor & Bachelorette Nights", description: "Alcohol-permitted and music-friendly options" },
        { title: "Pre-Wedding Shoots", description: "Natural backdrops and scenic farmhouse setups" }
    ];

    const nearbyAttractions = [
        { name: "Choutuppal Lake", description: "A peaceful spot for evening walks and picnics" },
        { name: "Ramoji Film City", description: "A short drive away for sightseeing and day tours" },
        { name: "Sanghi Temple", description: "A hilltop temple offering spiritual calm and panoramic views" },
        { name: "Pedda Amberpet Lake", description: "Another serene getaway within easy driving distance" }
    ];

    const faqs = [
        {
            question: "1. Can I find a private farmhouse here?",
            answer: "Yes. Dozzy offers several farmhouse options near Choutuppal suitable for full privacy and exclusive group stays."
        },
        {
            question: "2. What is the price range for farmhouses in Choutuppal?",
            answer: "Prices range from ₹5000 for 11 hours to ₹15000 for premium villas with large pools and expansive lawns."
        },
        {
            question: "3. Are these farmhouses family-friendly?",
            answer: "Yes, many are safe for children and include play areas, secure boundaries, and family-oriented amenities."
        },
        {
            question: "4. Can I book a farmhouse for just a day?",
            answer: "Yes, flexible 11-hour day packages and 22-hour overnight options are available depending on your schedule."
        },
        {
            question: "5. Do these farmhouses have swimming pools?",
            answer: "Yes, mid-range and premium villas in Choutuppal typically include private swimming pools."
        },
        {
            question: "6. Are these farmhouses good for corporate outings?",
            answer: "Absolutely. They feature large open lawns, event spaces, and outdoor game setups suited for corporate team-building."
        },
        {
            question: "7. Can I host music or party events?",
            answer: "Yes, most farmhouses allow music systems, bonfires, and night celebrations."
        },
        {
            question: "8. How far is Choutuppal from Hyderabad city?",
            answer: "It's about 45 km from central Hyderabad, reachable in roughly 60 to 70 minutes via the NH65 highway."
        },
        {
            question: "9. What amenities are included?",
            answer: "Furnished bedrooms, kitchen access, music systems, indoor games, swimming pools, open lawns, and barbecue setups."
        },
        {
            question: "10. How do I book a farmhouse in Choutuppal with Dozzy?",
            answer: "Visit the Dozzy website or app, select your dates, budget, and group size, browse verified photos, and book instantly."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Luxury Farmhouse Rentals in Hyderabad, Choutuppal Area | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for luxury farmhouse rentals in Choutuppal, Hyderabad? Explore verified Dozzy farmhouses with private pools, large lawns, BBQ setups, and direct NH65 connectivity." />
                <meta property="og:title" content="Luxury Farmhouse Rentals in Hyderabad, Choutuppal Area | Dozzy" />
                <meta property="og:description" content="Looking for luxury farmhouse rentals in Choutuppal, Hyderabad? Explore verified Dozzy farmhouses with private pools, large lawns, BBQ setups, and direct NH65 connectivity." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Luxury Farmhouse Rentals in Hyderabad, Choutuppal Area
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for a relaxing getaway or a private celebration? Choutuppal has become one of the sought-after locations for farmhouses near Choutuppal, offering calm surroundings, greenery, and convenient access from Hyderabad city.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Choutuppal.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Luxury farmhouse rental in Choutuppal near NH65, Hyderabad, featuring a private swimming pool, wide open lawn, BBQ setup, and verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can explore verified listings of farmhouses in Hyderabad under ₹10,000, from budget-friendly options to luxury villas with private pools and large lawns.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        Even if you're on a tight budget, there are listings like farmhouses for rent in Hyderabad under ₹5,000, perfect for small groups or casual day trips. For larger gatherings, premium spaces are also available, making it one of the best spots for a memorable farmhouse stay.
                    </p>
                </section>

                {/* Section: Where Is Choutuppal Located */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Where Is Choutuppal Located
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Choutuppal sits on the Hyderabad-Vijayawada National Highway (NH65), on the eastern edge of the district. It is one of the farthest farmhouse zones from central Hyderabad, which is exactly what gives it a distinct countryside character.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>About 45 km from Hyderabad city center</li>
                        <li>Roughly 60 to 70 minutes by road via NH65</li>
                        <li>Straightforward highway drive with minimal turns and traffic congestion</li>
                        <li>Well connected from Uppal, LB Nagar, and Nagole</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        Because the drive is almost entirely highway, the distance feels shorter in practice than the kilometre count suggests.
                    </p>
                </section>

                {/* Section: Why Choutuppal Feels Genuinely Rural */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choutuppal Feels Genuinely Rural
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Being further from the city works in Choutuppal's favour when it comes to peaceful atmosphere:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Noticeably lower construction density than closer farmhouse zones</li>
                        <li>Open agricultural land visible for long stretches along the highway</li>
                        <li>Quieter surroundings with fewer neighbouring properties</li>
                        <li>A genuine sense of distance and countryside getaway once you arrive</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        This is why Choutuppal properties often feel more spacious and private compared to farmhouses closer to Hyderabad at similar price points.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Choutuppal */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Choutuppal
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Choutuppal combines peaceful countryside vibes with easy connectivity to Hyderabad. Farmhouses here come with spacious lawns, swimming pools, barbecue setups, and open spaces for parties or relaxation.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Whether you're celebrating a birthday, organising a corporate outing, or enjoying a family weekend, there's a farmhouse to suit every need. Many properties also include music setups, outdoor games, and bonfire facilities.
                    </p>
                </section>

                {/* Section: Who Books Farmhouses in Choutuppal */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Who Books Farmhouses in Choutuppal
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
                        Top Farmhouses for Rent in Hyderabad (Choutuppal Area)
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

                {/* Section: Event-Specific Uses */}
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
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Choutuppal
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Section: What Makes the Longer Drive Worth It */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What Makes the Longer Drive Worth It
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        A few reasons the extra distance to Choutuppal pays off:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Genuinely quieter than closer farmhouse zones on weekends</li>
                        <li>Less likely to be fully booked during peak holiday seasons</li>
                        <li>The highway drive itself feels like the start of a proper road trip</li>
                        <li>Properties tend to offer more open land per booking</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        For groups specifically looking to feel far from the city without an extensive journey, Choutuppal delivers that distance efficiently.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Choutuppal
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
                        Choutuppal is an ideal location for a peaceful and accessible farmhouse getaway near Hyderabad. From budget-friendly stays to premium villas, Dozzy helps you find a farmhouse in Hyderabad under ₹10,000 or even under ₹5,000. Whether for family, friends, or a quiet weekend, booking the best farmhouse experience is transparent and stress-free.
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
                        Choutuppal is an ideal location for a peaceful and accessible farmhouse getaway near Hyderabad. From budget-friendly stays to premium villas, Dozzy helps you find a farmhouse in Hyderabad under ₹10,000 or even under ₹5,000, making it easy to enjoy a memorable stay.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether for family, friends, or a quiet weekend, book the best farmhouse experience in Hyderabad stress-free.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-choutuppal`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-choutuppal`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}