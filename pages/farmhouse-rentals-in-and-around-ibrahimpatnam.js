import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function IbrahimpatnamFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        {
            name: "Dozzy 1637",
            bedrooms: "2",
            price: "₹8000 / 11 hrs, ₹10000 / 22 hrs",
            people: "10"
        },
        {
            name: "Dozzy 1677",
            bedrooms: "2",
            price: "₹9000 / 11 hrs, ₹10000 / 22 hrs",
            people: "15"
        },
        {
            name: "Dozzy 1742",
            bedrooms: "3",
            price: "₹8000 / 11 hrs, ₹10000 / 22 hrs",
            people: "18"
        },
        {
            name: "Dozzy 1875",
            bedrooms: "4",
            price: "₹13000 / 11 hrs, ₹14000 / 22 hrs",
            people: "18"
        }
    ];

    const trustPoints = [
        "A wide range of farmhouses in and around Ibrahimpatnam",
        "Listings with real photos and verified amenities",
        "Secure booking with no hidden charges",
        "Flexible 11-hour and 22-hour stay options",
        "Transparent farmhouse in Hyderabad with price details shown upfront",
        "Options from budget-friendly stays to luxury villas",
        "Amenities like pools, BBQ setups, indoor games, and box cricket courts"
    ];

    const eventTypes = [
        {
            title: "Birthday Parties",
            description: "With private pools, lawns, and music setups"
        },
        {
            title: "Corporate Outings",
            description: "Team bonding with outdoor games and open-air seating"
        },
        {
            title: "Family Gatherings",
            description: "Bonfires, kids' play areas, and cozy event spaces"
        },
        {
            title: "Couple-Friendly Stays",
            description: "Quiet retreats with full privacy"
        },
        {
            title: "Bachelor & Bachelorette Nights",
            description: "Alcohol-permitted options with sound systems"
        },
        {
            title: "Pre-Wedding Shoots",
            description: "Beautiful farmhouse backdrops surrounded by greenery"
        }
    ];

    const nearbyAttractions = [
        {
            name: "Ibrahimpatnam Lake",
            description: "A peaceful lake perfect for evening walks, boating, or a picnic."
        },
        {
            name: "Kuntala Waterfalls",
            description: "A scenic drive and popular nature escape."
        },
        {
            name: "Ramoji Film City",
            description: "One of the world's largest film studios, perfect for a day trip."
        },
        {
            name: "Sanghi Temple",
            description: "A beautiful temple on a hilltop with stunning views."
        },
        {
            name: "Pedda Amberpet Lake",
            description: "Great for nature lovers and birdwatchers."
        }
    ];

    const faqs = [
        {
            question: "1. Can I find a private farm house for rent in Hyderabad (Ibrahimpatnam area)?",
            answer: "Yes, we list several private farmhouses in Ibrahimpatnam that offer complete privacy, ideal for group stays, birthdays, and parties."
        },
        {
            question: "2. What is the price range for a farmhouse in Hyderabad (Ibrahimpatnam)?",
            answer: "Prices usually start around ₹6000 for 11-hour slots and can go up to ₹15000 for luxury farmhouses with bigger pools and lawns."
        },
        {
            question: "3. Are Ibrahimpatnam farmhouses good for corporate outings?",
            answer: "Absolutely. Many properties come with open lawns, large seating areas, and facilities for games, making them great for team bonding."
        },
        {
            question: "4. What is the best farm house Hyderabad offers in Ibrahimpatnam?",
            answer: "That depends on your group size and event type. With Dozzy, you can filter listings by amenities, budget, and location to find the best fit."
        },
        {
            question: "5. How do I book a farmhouse in Ibrahimpatnam with Dozzy?",
            answer: "Just log in to the Dozzy website or app, select your date, group size, and budget, compare verified listings with real photos, and book instantly."
        },
        {
            question: "6. How far is Ibrahimpatnam from Hyderabad city?",
            answer: "It's about 30–35 km from central Hyderabad and usually takes less than an hour's drive, making it a convenient weekend option."
        },
        {
            question: "7. Do Ibrahimpatnam farmhouses allow alcohol and loud music?",
            answer: "Yes, most do, but always check the house rules in the listing. Many come with Bluetooth speakers or DJ setup compatibility."
        },
        {
            question: "8. Are there farmhouses in Ibrahimpatnam under ₹10000?",
            answer: "Yes, you'll find several budget-friendly farmhouses under ₹10000 that include private pools, lawns, and event spaces."
        },
        {
            question: "9. Are farmhouses in Ibrahimpatnam safe for families and kids?",
            answer: "Definitely. Most properties are gated, verified, and come with lawns, pools, and indoor play areas suitable for families."
        },
        {
            question: "10. Can I book a farmhouse in Ibrahimpatnam for just one day?",
            answer: "Yes, many farmhouses offer flexible 11-hour day or night slots, as well as 22-hour packages for overnight stays."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouse Rentals in Hyderabad, Ibrahimpatnam Area | Book Stays – Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for the best farmhouse in Hyderabad for a private getaway, party, or family outing? Explore verified Dozzy listings in Ibrahimpatnam with private pools and transparent pricing." />
                <meta property="og:title" content="Farmhouse Rentals in Hyderabad, Ibrahimpatnam Area | Dozzy" />
                <meta property="og:description" content="Looking for the best farmhouse in Hyderabad for a private getaway, party, or family outing? Explore verified Dozzy listings in Ibrahimpatnam with private pools and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouse Rentals in Hyderabad, Ibrahimpatnam Area
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for the best farmhouse in Hyderabad for a private getaway, party, or family outing? Ibrahimpatnam is a fast-growing rental destination known for its peaceful surroundings and easy access to the city. With scenic hills, lakes, and open landscapes, it's perfect for a private farmhouse stay away from the city rush. Explore verified Dozzy listings with transparent pricing, from budget-friendly farmhouses to premium villas with pools and spacious lawns.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Ibrahimpatnam.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for rent in Ibrahimpatnam, Hyderabad, featuring a swimming pool, spacious lawns, BBQ setup, box cricket court, and party facilities. Ideal for weekend getaways, family outings, birthday parties, corporate team events, and bachelor nights with transparent pricing on Dozzy."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        Ibrahimpatnam stands out for combining peaceful countryside with easy access to Hyderabad. It's close enough for a same-day trip, yet far enough to leave behind the city's noise for open fields, lakes, and a relaxing atmosphere. This perfect balance has made it one of Hyderabad's most popular farmhouse destinations in recent years.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Ibrahimpatnam */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Ibrahimpatnam
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Ibrahimpatnam is a popular choice because it combines natural beauty with easy access to Hyderabad. Just a short drive away, you'll find farmhouses with spacious lawns, private pools, BBQ areas, and event spaces. Whether you're planning a birthday, bachelor party, corporate outing, or weekend getaway, there are options ranging from budget-friendly rentals to premium villas.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Many farmhouses also allow alcohol, feature powerful sound systems, and offer outdoor activities like cricket, football, and bonfire nights. With properties across different budgets, it's a top destination for anyone looking for a farmhouse in Hyderabad with flexible pricing.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        The variety is what makes Ibrahimpatnam stand out. From compact two-bedroom farmhouses for small groups to spacious four-bedroom villas for families and corporate teams, there's something to suit every occasion, budget, and comfort level. This wide range keeps the area consistently in demand.
                    </p>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Ibrahimpatnam Area)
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
                        A closer look shows that while bedroom count and guest capacity generally increase together, price doesn't always follow. Dozzy 1637 and Dozzy 1742 cost the same, even though 1742 offers an extra bedroom and accommodates three more guests. Dozzy 1875 falls into the premium category, making it ideal for larger celebrations where the added space justifies the higher price.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        The ₹400 per-person charge for extra guests is also useful, allowing groups to stay within their preferred property instead of upgrading to a more expensive one.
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
                        Trust is essential when booking a farmhouse, as it's usually a one-time reservation for a specific date. Unlike a restaurant, you can't simply leave if the experience falls short. That's why verified photos and transparent pricing matter; they remove the uncertainty of booking a property you haven't seen, especially in an unfamiliar location.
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
                        Ibrahimpatnam's farmhouses suit a variety of occasions. Birthday parties and bachelor nights make the most of pools, music systems, and late-evening flexibility. Corporate outings benefit from spacious lawns and group-friendly seating, while family gatherings and pre-wedding shoots are drawn to the scenic lakes, greenery, and hills that create a beautiful natural backdrop.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions of Ibrahimpatnam, Hyderabad
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        These nearby attractions add more value to a farmhouse stay than just an overnight visit. Guests can pair their Dozzy stay with an early morning trip to Ibrahimpatnam Lake or a full-day visit to Ramoji Film City. Sanghi Temple is also close by, making it an easy stop for its scenic hilltop views without adding much travel time.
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
                    <p className="leading-relaxed text-gray-700 text-sm">
                        These FAQs answer the key questions first-time visitors usually have, including distance, pricing, house rules, and the best options for different groups. They also complement the pricing table, making it easy to compare properties like Dozzy 1637 and Dozzy 1875 and choose one that fits your budget.
                    </p>
                </section>

                {/* Section: Book Your Farmhouse Today & Conclusion */}
                <section className="bg-[#556ee6] text-white rounded-2xl p-8 text-center space-y-4">
                
                    <h2 className="text-xl font-bold pt-2">Conclusion</h2>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base">
                        If you're planning a getaway or event, Ibrahimpatnam is one of the best farmhouse destinations near Hyderabad. From budget stays under ₹5,000 to premium villas with private pools and spacious lawns, Dozzy makes it easy to find the right property.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm">
                        Whether it's a party, family gathering, or peaceful escape, booking with Dozzy is simple, transparent, and stress-free. With scenic lakes, easy access to Ramoji Film City, and farmhouses for every budget and group size, Ibrahimpatnam is a reliable choice for a relaxing weekend getaway.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-hyderabad-ibrahimpatnam-area`
        : `https://www.dozzy.com/farmhouse-rentals-in-hyderabad-ibrahimpatnam-area`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}