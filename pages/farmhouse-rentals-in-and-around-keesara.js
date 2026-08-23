import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function KeesaraFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        {
            tier: "Budget-friendly",
            price: "Around ₹6,000",
            included: "Private pool access, basic lawn space, BBQ setup"
        },
        {
            tier: "Mid-range",
            price: "₹8,000–₹10,000",
            included: "Larger lawns, furnished rooms, better pool size"
        },
        {
            tier: "Premium villas",
            price: "Up to ₹15,000",
            included: "Bigger properties, upgraded interiors, extra event space"
        }
    ];

    const keesaraHighlights = [
        "Easy to Reach: Located about 25–30 km from Hyderabad, Keesara offers a peaceful escape that's usually less than an hour's drive from the city.",
        "Great for Every Occasion: Whether it's a birthday party, bachelor party, corporate outing, or family gathering, you'll find farmhouses in different sizes and budgets.",
        "Value for Money: Compared to many other farmhouse locations around Hyderabad, Keesara offers affordable rentals without compromising on privacy or amenities.",
        "Popular Amenities: Most properties include a private swimming pool, BBQ setup, spacious lawns, music-friendly spaces, bonfire areas, and outdoor games, making every stay feel like a celebration.",
        "Box Cricket at Select Properties: Some farmhouses also feature box cricket grounds, giving friends and families another fun activity beyond the pool and making the outing even more memorable."
    ];

    const trustPoints = [
        "Verified listings in and around Keesara",
        "Real photos with detailed amenity descriptions",
        "Transparent pricing with no hidden charges",
        "Flexible 11-hour and 22-hour stay options",
        "Amenities like private pools, lawns, BBQ setups, indoor games, and cricket courts",
        "Options from budget stays to luxury villas"
    ];

    const eventTypes = [
        {
            title: "Birthday Parties",
            description: "Private lawns, pools, and music setups"
        },
        {
            title: "Corporate Outings",
            description: "Team-building activities with open spaces and outdoor games"
        },
        {
            title: "Family Gatherings",
            description: "Bonfires, kids' play areas, and cozy event spaces"
        },
        {
            title: "Couple Retreats",
            description: "Quiet stays with full privacy, perfect for romantic getaways"
        },
        {
            title: "Bachelor & Bachelorette Nights",
            description: "Alcohol-permitted, music-friendly options"
        },
        {
            title: "Pre-Wedding Shoots",
            description: "Beautiful natural backdrops for photoshoots"
        }
    ];

    const nearbyAttractions = [
        {
            name: "Keesara Lake",
            description: "Peaceful lake ideal for evening walks and picnics"
        },
        {
            name: "Ramoji Film City",
            description: "A short drive for a full-day excursion"
        },
        {
            name: "Sanghi Temple",
            description: "Hilltop temple with scenic views"
        },
        {
            name: "Gandipet Lake",
            description: "A serene getaway within driving distance"
        }
    ];

    const faqs = [
        {
            question: "1. Is Keesara a good option if I want the cheapest farmhouse without giving up a pool?",
            answer: "Yes, even the budget tier around ₹6,000 for an 11-hour slot typically includes private pool access and a basic lawn setup, which isn't guaranteed at this price point in every location."
        },
        {
            question: "2. How does Keesara compare to other farmhouse areas for families with teenagers?",
            answer: "The box cricket setups available at select properties make Keesara a stronger choice than most for families with teens or younger groups who want more than just pool time."
        },
        {
            question: "3. Is it worth choosing a mid-range or premium property here instead of the cheapest option?",
            answer: "If your group is larger or you want more lawn space and better furnishings, the ₹8,000–₹15,000 range is usually worth it. The jump in comfort and space is noticeable compared to the entry-level tier."
        },
        {
            question: "4. Can I combine sightseeing with my Keesara farmhouse stay?",
            answer: "Yes, easily. Keesara Lake and Ramoji Film City are both close enough to fit into the same trip without stretching your schedule."
        },
        {
            question: "5. What's the fastest way to book a Keesara farmhouse before weekend slots fill up?",
            answer: "Booking directly through the Dozzy app or website is quickest; you can check availability, compare verified listings, and confirm your date instantly."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Budget-Friendly Farmhouse in Hyderabad, Keesara Area | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for a budget-friendly farmhouse in Keesara, Hyderabad? Discover verified Dozzy listings with private pools, box cricket courts, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Budget-Friendly Farmhouse in Hyderabad, Keesara Area | Dozzy" />
                <meta property="og:description" content="Looking for a budget-friendly farmhouse in Keesara, Hyderabad? Discover verified Dozzy listings with private pools, box cricket courts, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Budget-Friendly Farmhouse in Hyderabad, Keesara Area
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        If your idea of a good weekend is fewer people, more open space, and a pool you don't have to share, Keesara is worth a serious look. It's quickly turning into one of Hyderabad's more dependable farmhouse destinations, not because it's flashy, but because it consistently delivers a quiet, green setting without demanding a long drive to get there. If you're chasing peace, privacy, and comfort without stretching your budget, a farmhouse near Keesara checks most of those boxes at once.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Keesara.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Budget-friendly farmhouse for rent in Keesara, Hyderabad, featuring a private swimming pool, box cricket court, spacious lawns, BBQ setup, and outdoor spaces. Ideal for quiet family getaways, birthday celebrations, corporate outings, and group stays with transparent Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, finding one is straightforward: verified listings, clear pricing, and real photos, so there's no guessing what you're actually booking. Keesara also brings a few extras into the mix that not every location offers, including a farm house with box cricket in Hyderabad for groups who want something more active than just lounging by the pool.
                    </p>
                </section>

                {/* Section: Why Keesara Deserves a Spot on Your Shortlist */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Keesara Deserves a Spot on Your Shortlist
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {keesaraHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What You Can Expect to Pay
                    </h2>

                    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200">
                        <table className="w-full text-left border-collapse bg-white">
                            <thead>
                                <tr className="bg-[#556ee6] text-white">
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Budget Tier</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Typical Price (11-hour slot)</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">What's Usually Included</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-gray-700">
                                {pricingData.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium border-r border-gray-100">{row.tier}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.price}</td>
                                        <td className="py-3 px-4 border-r border-gray-100">{row.included}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="leading-relaxed text-gray-700">
                        This spread matters because it means Keesara isn't a one-note destination. A college group celebrating a birthday on a tight budget and a family looking for a more comfortable overnight stay can both find something suitable here without either one having to compromise heavily. If your group is a little over the listed capacity on any property, most farmhouses also accommodate extra guests for an additional per-person charge, so it's worth checking this before ruling a property out over headcount alone.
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
                        For a location where pricing varies as widely as ₹6,000 to ₹15,000, transparency isn't a small detail; it's the difference between confidently booking a property that matches what you're paying for and being surprised by extra costs once you've already made the drive out.
                    </p>
                </section>

                {/* Section: Event-Specific Farmhouse Uses */}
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
                        Between the box cricket setups, open lawns, and pool access, Keesara's farmhouses genuinely flex across all of these use cases rather than being better suited to just one or two. A family booking for a quiet weekend and a group booking for a bachelor party could both use the exact same property and walk away with very different, equally satisfying experiences.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Keesara, Hyderabad
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        These add real value to a Keesara stay beyond just the farmhouse itself. A group booking the 22-hour overnight slot could easily fit in a relaxed morning walk around Keesara Lake before heading back, while those wanting a fuller day out could combine their stay with a visit to Ramoji Film City without adding significant travel time.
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
                        Keesara is an ideal location for a peaceful yet accessible farmhouse near Hyderabad. From budget-friendly rentals to luxury villas with pools and lawns, Dozzy makes finding the right farmhouse simple and transparent.
                    </p>
                    <p className="text-gray-600 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's a family gathering, a birthday party, or a quiet weekend away, booking one here is an easy way to actually take the break you've been putting off.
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
                        Keesara earns its reputation as a budget-friendly, accessible farmhouse destination by delivering exactly what most people are actually looking for: a private pool, open lawns, and a genuine change of pace, all within an hour of the city.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Its price flexibility, from ₹6,000 entry-level stays to ₹15,000 premium villas, means it works for nearly any group size or occasion, while its box cricket setups and nearby lake and temple visits add a little extra worth talking about. With Dozzy's verified listings and transparent pricing, booking a Keesara farmhouse is about as simple and stress-free as this kind of getaway gets.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-keesara`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-keesara`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}