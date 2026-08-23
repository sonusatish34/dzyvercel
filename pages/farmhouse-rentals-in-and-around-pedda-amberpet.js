import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function PeddaAmberpetFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1867", bedrooms: "2", price: "₹6000 / 11 hrs; ₹8000 / 22 hrs", capacity: "10-12" },
        { name: "Dozzy 1675", bedrooms: "2", price: "₹6000 / 11 hrs; ₹8000 / 22 hrs", capacity: "10" },
        { name: "Dozzy 1851", bedrooms: "2", price: "₹8000 / 11 hrs; ₹9000 / 22 hrs", capacity: "15" },
        { name: "Dozzy 1786", bedrooms: "5", price: "₹12000 / 11 hrs; ₹13000 / 22 hrs", capacity: "22" }
    ];

    const trustPoints = [
        "Wide choice of verified farmhouses in and around Pedda Amberpet",
        "Real photos and honest amenity details",
        "Clear pricing with no hidden charges",
        "Flexible 11-hour and 22-hour booking options",
        "Facilities like pools, barbecue setups, indoor games, and cricket grounds"
    ];

    const targetAudience = [
        {
            title: "Families from Uppal and LB Nagar",
            description: "Shorter drive compared to western farmhouse zones, secure gated properties suitable for children, and nearby lakes for a relaxed evening walk."
        },
        {
            title: "Friend Groups",
            description: "Alcohol-permitted properties for casual weekends, cricket and football setups for outdoor games, and budget-friendly options under ₹10,000."
        },
        {
            title: "Corporate Teams",
            description: "Quick access from ECIL and Uppal office areas, private lawns for team activities, and flexible day and overnight packages."
        },
        {
            title: "Couples & Small Groups",
            description: "Quieter properties away from bigger crowds, natural green backdrops for photography, and full privacy for a relaxed getaway."
        }
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Perfect for lawns, private pools, and music setups" },
        { title: "Corporate Outings", description: "Team bonding with outdoor games and private seating" },
        { title: "Family Gatherings", description: "Bonfires, play areas, and comfortable dining spaces" },
        { title: "Couple-Friendly Stays", description: "A private farm house for rent in Hyderabad with complete privacy" },
        { title: "Bachelor Nights", description: "Alcohol-permitted, music-friendly options for groups" },
        { title: "Pre-Wedding Shoots", description: "Natural and green backdrops for scenic photography" }
    ];

    const nearbyAttractions = [
        { name: "Pedda Amberpet Lake", description: "A calm, uncrowded spot for evening walks and peaceful outdoor picnics" },
        { name: "Ramoji Film City", description: "One of the world's largest film studios, perfect for combining with a day trip" },
        { name: "Sanghi Temple", description: "A famous hilltop temple offering spiritual tranquility and panoramic views" },
        { name: "Ibrahimpatnam Lake", description: "A short drive away, great for boating, photography, and nature lovers" }
    ];

    const faqs = [
        {
            question: "1. Can I book a farmhouse in Pedda Amberpet for a single day?",
            answer: "Yes, most farmhouses here are available on 11-hour or 22-hour packages, perfect for day events or overnight stays."
        },
        {
            question: "2. What is the average cost of renting a farmhouse in Pedda Amberpet?",
            answer: "Prices usually range between ₹6000 and ₹15000 depending on property size, number of rooms, and amenities like pools or lawns."
        },
        {
            question: "3. Do farmhouses in Pedda Amberpet have swimming pools?",
            answer: "Many farmhouses here include private pools, especially the mid-range and premium options available on Dozzy."
        },
        {
            question: "4. Are these farmhouses good for birthday parties and celebrations?",
            answer: "Absolutely. They have music setups, open lawns, and pools, making them perfect for birthdays, anniversaries, and other celebrations."
        },
        {
            question: "5. Can we bring outside food and drinks?",
            answer: "Yes, most farmhouses allow outside food and drinks, and many even allow alcohol. You can confirm specific rules before booking."
        },
        {
            question: "6. Are farmhouses in Pedda Amberpet safe for families with kids?",
            answer: "Yes. Family-friendly options come with secure boundaries, play areas, and peaceful surroundings ideal for children."
        },
        {
            question: "7. Do farmhouses here allow pets?",
            answer: "Some farmhouses are pet-friendly, but it's best to check the listing details or filter on the Dozzy app before booking."
        },
        {
            question: "8. How far is Pedda Amberpet from Hyderabad city?",
            answer: "It's around 25 to 30 km from the main city, making it easy to reach by road via the Vijayawada highway stretch in about 40 to 50 minutes."
        },
        {
            question: "9. What amenities can I expect inside the farmhouse?",
            answer: "Most include furnished bedrooms, kitchen access, music systems, indoor games, private pools, and BBQ setups."
        },
        {
            question: "10. How do I book a farmhouse in Pedda Amberpet with Dozzy?",
            answer: "Just open the Dozzy website or app, choose your date and budget, browse real photos, and confirm your booking instantly."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Best Farmhouses with Private Pool in Pedda Amberpet, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouses for rent in Pedda Amberpet, Hyderabad? Discover verified Dozzy listings with private pools, lush lawns, BBQ setups, and easy access via Vijayawada Highway." />
                <meta property="og:title" content="Best Farmhouses with Private Pool in Pedda Amberpet, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouses for rent in Pedda Amberpet, Hyderabad? Discover verified Dozzy listings with private pools, lush lawns, BBQ setups, and easy access via Vijayawada Highway." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Best Farmhouses with Private Pool in Pedda Amberpet, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for the perfect farm house Hyderabad has to offer for a peaceful outing, family celebration, or private party? Pedda Amberpet is emerging as a top spot for farmhouse rentals, thanks to its greenery, lakes, and easy access from the city.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Amberpet.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for rent in Pedda Amberpet near Ramoji Film City, Hyderabad, featuring a private swimming pool, open lawns, and verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can explore verified listings of farmhouses with clear pricing and facilities. From budget-friendly houses to luxury villas with swimming pools, you'll find plenty of options that suit your plan. Whether you're planning a birthday, a reunion, or just a break, you'll easily get a farmhouse in Hyderabad under ₹10,000 and even premium spaces with lawns and pools.
                    </p>
                </section>

                {/* Section: Where Is Pedda Amberpet Located */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Where Is Pedda Amberpet Located
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Pedda Amberpet sits on the eastern side of Hyderabad, close to Ghatkesar and the Ramoji Film City road. It is around 25 to 30 kilometres from the city centre.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>About 40 to 50 minutes by road from most parts of Hyderabad</li>
                        <li>Easy access via the Hyderabad-Vijayawada highway stretch</li>
                        <li>Well connected from Uppal, LB Nagar, and ECIL</li>
                        <li>A comfortable drive without heavy city traffic once past the outskirts</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        Because it sits close to the Ramoji Film City route, many groups combine a Pedda Amberpet farmhouse trip with a nearby day outing.
                    </p>
                </section>

                {/* Section: What Makes Pedda Amberpet Worth Visiting */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What Makes Pedda Amberpet Worth Visiting
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Pedda Amberpet is often overlooked compared to bigger farmhouse zones, but it has its own quiet appeal:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Pedda Amberpet Lake adds a calm, scenic element nearby</li>
                        <li>Lower property density means more space between farmhouses</li>
                        <li>Greener surroundings compared to the immediate eastern suburbs</li>
                        <li>A quieter, less commercial farmhouse zone overall</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        This makes it a good choice for groups who want privacy without travelling too far from the eastern parts of the city.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Pedda Amberpet */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Pedda Amberpet
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Pedda Amberpet offers a mix of calm surroundings and easy road connectivity. Farmhouses here come with lawns, pools, barbecue setups, and event spaces.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Whether it's a casual get-together, a bachelor party, or a team outing, you can book anything from a budget home to a villa. Some even allow alcohol, have music systems, and provide sports setups for cricket, football, or bonfire nights.
                    </p>
                </section>

                {/* Section: Who Books Farmhouses Here */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Who Books Farmhouses Here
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
                        Top Farmhouses for Rent in Hyderabad (Pedda Amberpet Area)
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
                        Nearby Attractions of Pedda Amberpet
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Section: Small Details That Make the Trip Better */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Small Details That Make the Trip Better
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        A few things stand out once you actually spend time in Pedda Amberpet:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>The lake area is quieter than Shamirpet, with fewer visitors</li>
                        <li>Evenings near the water tend to be noticeably cooler</li>
                        <li>The Ramoji Film City road makes combining trips very easy</li>
                        <li>Lower crowd density even during peak weekends</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        These small details are often what groups remember most after the trip, even more than the property itself.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Pedda Amberpet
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
                        Pedda Amberpet is one of the most convenient and peaceful areas to rent a farmhouse near Hyderabad. From affordable stays to premium villas, Dozzy makes booking easy with upfront prices and real photos. Whether it's a family get-together, a private party, or a relaxing weekend, you'll find the right farmhouse here without any stress.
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
                        Pedda Amberpet is one of the most convenient and peaceful areas to rent a farmhouse near Hyderabad. From affordable stays to premium villas, Dozzy makes booking easy with upfront prices and real photos.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether it's a family get-together, a private party, or a relaxing weekend, you'll find the right farmhouse here without any stress.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-pedda-amberpet`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-pedda-amberpet`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}