import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function MannegudaFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        {
            name: "Dozzy 1860",
            bedrooms: "3",
            price: "₹13000 / 11 hrs; ₹15000 / 22 hrs",
            people: "18"
        }
    ];

    const mannegudaHighlights = [
        "Private swimming pools",
        "Spacious lawns for games and events",
        "Bonfire and barbecue setups",
        "Indoor game rooms",
        "Music systems for parties",
        "Outdoor spaces for cricket, football, and badminton"
    ];

    const trustPoints = [
        "Verified listings with real photos",
        "Transparent pricing with no hidden fees",
        "Flexible 11-hour and 22-hour booking options",
        "Options from budget-friendly rentals to premium villas",
        "Amenities like pools, outdoor sports areas, bonfire setups, and music systems"
    ];

    const eventTypes = [
        {
            title: "Birthday Parties",
            description: "Music, pool, and lawn setups for celebrations"
        },
        {
            title: "Corporate Team Outings",
            description: "Outdoor games and event-friendly spaces"
        },
        {
            title: "Family Gatherings",
            description: "Safe, cozy setups with bonfires and kids' play areas"
        },
        {
            title: "Couple Retreats",
            description: "Private stays surrounded by greenery"
        },
        {
            title: "Bachelor Nights",
            description: "Spacious, alcohol-permitted farmhouses with music"
        },
        {
            title: "Pre-Wedding Shoots",
            description: "Scenic backdrops and open landscapes"
        }
    ];

    const nearbyAttractions = [
        {
            name: "Manneguda Forest Area",
            description: "A green escape for nature lovers"
        },
        {
            name: "Ramoji Film City",
            description: "A fun day trip, just a short drive away"
        },
        {
            name: "Sanghi Temple",
            description: "Hilltop temple with panoramic views"
        },
        {
            name: "Ibrahimpatnam Lake",
            description: "Calm lake for an evening outing"
        },
        {
            name: "Pedda Amberpet Lake",
            description: "A nearby nature spot perfect for walks and picnics"
        }
    ];

    const faqs = [
        {
            question: "1. Is Dozzy 1860 worth the higher price compared to budget farmhouses in Manneguda?",
            answer: "For a 3-bedroom property that comfortably fits 18 guests with a pool, lawn, and a full sports setup, it's a solid pick for groups wanting more space, especially since the overnight upgrade only costs ₹2,000 more in total."
        },
        {
            question: "2. Is Manneguda better suited for active groups or relaxed getaways?",
            answer: "Both, actually. The mix of pool access alongside cricket, football, and badminton space means the same property works equally well for an active day out or a laid-back family retreat."
        },
        {
            question: "3. Can I fit sightseeing around Manneguda into the same trip as my farmhouse stay?",
            answer: "Yes, easily. With five nearby attractions ranging from forest walks to Ramoji Film City, it's simple to extend a farmhouse booking into a fuller day trip."
        },
        {
            question: "4. What happens if my group is slightly bigger than 18 people?",
            answer: "Extra guests beyond the listed capacity are accommodated at ₹400 per person, so a slightly larger group doesn't need to look elsewhere."
        },
        {
            question: "5. How do I secure a Manneguda farmhouse for a weekend before it books out?",
            answer: "The quickest way is booking directly through the Dozzy app or website, where you can check real-time availability and confirm your date instantly."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouses for Events in Manneguda, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouses for events in Manneguda, Hyderabad? Discover verified Dozzy listings featuring private pools, sports lawns, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Farmhouses for Events in Manneguda, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouses for events in Manneguda, Hyderabad? Discover verified Dozzy listings featuring private pools, sports lawns, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouses for Events in Manneguda, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        There's a particular kind of relief that comes from finding a place that's quiet without being hard to reach, and Manneguda delivers exactly that. Just a short drive from Hyderabad, it offers open skies, genuine greenery, and enough distance from the city to make a weekend feel like an actual break, not just a change of address. Whether you're planning a birthday celebration, a family retreat, or something more low-key, a farmhouse near Manneguda gives you privacy and comfort without the compromises that often come with closer-in, more crowded options.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Manneguda.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for events in Manneguda, Hyderabad, featuring a swimming pool, large outdoor sports lawn for cricket and football, bonfire area, and party spaces with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, exploring what's available here is simple: verified listings, honest pricing, and real photos of what you're actually booking. If you're working with a tighter budget, you can even find a farm house for rent in Hyderabad under 5000, while larger groups have access to more spacious options like a farmhouse in Hyderabad under 10000 with fuller amenities. Whatever the occasion, Manneguda tends to have something that fits.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Manneguda */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Manneguda
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        What makes Manneguda genuinely appealing isn't a single standout feature; it's the combination of open land, peaceful surroundings, and a manageable drive that together create a proper sense of escape. At roughly 35–40 km from the city, it sits far enough out that traffic and noise fall away almost entirely, yet close enough that it's realistically doable within an hour.
                    </p>
                    <p className="leading-relaxed text-gray-700 font-medium">
                        Farmhouses here typically include:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {mannegudaHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        That range of outdoor sports options in particular is worth noting; not every farmhouse belt around Hyderabad offers space for cricket, football, and badminton at the same property. For groups that want more than just pool time, this makes Manneguda a genuinely stronger pick than areas built mainly around relaxation alone.
                    </p>
                </section>

                {/* Section: Top Farmhouse Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouse for Rent in Hyderabad (Manneguda Area)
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
                        It's worth pausing on the pricing structure here; the gap between the 11-hour and 22-hour rate is just ₹2,000, which for a group of 18 works out to roughly ₹111 extra per person to convert a day event into a full overnight stay. For celebrations that naturally run late – birthdays, bachelor nights, anything involving a bonfire – that's a small enough difference that the overnight slot is usually the more sensible choice rather than rushing to wrap up by the evening. And since this property sits at a higher price point than some other locations on the Dozzy network, it tends to suit groups specifically looking for a more spacious, fuller-featured stay rather than a bare-bones budget option.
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
                        At a price point like Dozzy's in the 1860s, verification matters even more than usual – when you're paying toward the higher end, you want confidence that the lawns, pool size, and amenities in the photos genuinely match what's waiting for you on arrival, not an inflated listing.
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
                        The outdoor sports variety here does a lot of quiet work across these use cases – a corporate outing can genuinely run a full afternoon of team games without repeating the same activity twice, while a family gathering has enough space that kids, teens, and adults can each find something to do without crowding one shared lawn.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Manneguda
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        With five distinct nearby spots to choose from, Manneguda arguably offers more sightseeing flexibility than most other Dozzy locations. A family on the 22-hour slot could pair their farmhouse stay with a quiet forest walk in the morning, while a group looking for a bigger day out could easily extend the trip toward Ramoji Film City without significantly increasing travel time.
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
                        Manneguda is one of the best places near Hyderabad for a farmhouse stay. From budget-friendly properties to premium villas with pools and lawns, Dozzy makes it easy to find the right fit.
                    </p>
                    <p className="text-gray-600 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's a family gathering, party, or quiet retreat, booking a farmhouse here is simple, transparent, and stress-free.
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
                        Manneguda earns its place among Hyderabad's better farmhouse destinations by offering something a lot of locations don't manage together – genuine open space, a manageable drive, and enough variety in sports and event setups that almost any group finds a reason to book it.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's the higher-end comfort of Dozzy 1860 or a smaller budget-friendly option nearby, the area consistently delivers on privacy, greenery, and flexibility. Paired with Dozzy's verified listings and transparent pricing, a Manneguda farmhouse stay remains one of the more reliable ways to actually take the break your weekend deserves.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-manneguda`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-manneguda`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}