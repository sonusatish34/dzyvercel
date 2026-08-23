import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function RangareddyFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1722", bedrooms: "3", price: "₹6000 / 11 hrs, ₹8000 / 22 hrs", people: "15" },
        { name: "Dozzy 1676", bedrooms: "2", price: "₹7000 / 11 hrs, ₹8500 / 22 hrs", people: "10" },
        { name: "Dozzy 1783", bedrooms: "3", price: "₹8000 / 11 hrs, ₹9000 / 22 hrs", people: "12" },
        { name: "Dozzy 1714", bedrooms: "2", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", people: "12" },
        { name: "Dozzy 1839", bedrooms: "3", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", people: "14" },
        { name: "Dozzy 1750", bedrooms: "2", price: "₹9000 / 11 hrs, ₹10000 / 22 hrs", people: "12" },
        { name: "Dozzy 1863", bedrooms: "4", price: "₹9000 / 11 hrs, ₹11000 / 22 hrs", people: "20" },
        { name: "Dozzy 1823", bedrooms: "4", price: "₹10000 / 11 hrs, ₹12000 / 22 hrs", people: "20" },
        { name: "Dozzy 1838", bedrooms: "4", price: "₹10000 / 11 hrs, ₹12000 / 22 hrs", people: "20" },
        { name: "Dozzy 1792", bedrooms: "4", price: "₹10000 / 11 hrs, ₹12000 / 22 hrs", people: "20" },
        { name: "Dozzy 1844", bedrooms: "4", price: "₹12000 / 11 hrs, ₹13000 / 22 hrs", people: "25" },
        { name: "Dozzy 1811", bedrooms: "5", price: "₹13000 / 11 hrs, ₹14000 / 22 hrs", people: "25" },
        { name: "Dozzy 1871", bedrooms: "4", price: "₹12000 / 11 hrs, ₹15000 / 22 hrs", people: "18" }
    ];

    const rangareddyHighlights = [
        "Easy accessibility: Located a short drive from Hyderabad, making it convenient for quick getaways.",
        "Perfect for celebrations: Suitable for pool parties, bonfire nights, BBQ gatherings, and special events.",
        "Entertainment options: Many farmhouses offer sound systems, outdoor games like cricket and football, and party-friendly setups.",
        "Options for every budget: From affordable stays to premium luxury villas, there are choices for different group sizes and requirements.",
        "Flexible experiences: Whether it's a small group outing or a large family event, Rangareddy offers farmhouses that match different needs and occasions."
    ];

    const trustPoints = [
        "Wide list of farmhouses in and around Rangareddy",
        "Filters for price, amenities, and event type",
        "Verified listings with real photos",
        "Secure booking with no hidden charges",
        "Options for all budgets, from farmhouse under ₹5000 to premium villas",
        "11-hour and 22-hour stay slots for flexible planning",
        "Farmhouses with pools, BBQ setups, and box cricket courts"
    ];

    const nearbyAttractions = [
        { name: "Chilkur Balaji Temple", description: "The famous \"Visa Balaji Temple\"" },
        { name: "Mrugavani National Park", description: "A lush wildlife sanctuary" },
        { name: "Ananthagiri Hills", description: "Great for trekking and camping" },
        { name: "Osman Sagar & Himayat Sagar Lakes", description: "Calm picnic and boating spots" },
        { name: "Golconda Fort", description: "A must-visit historical monument" }
    ];

    const faqs = [
        {
            question: "1. Can I find a farmhouse under ₹5000 in Rangareddy?",
            answer: "Yes, Dozzy lists budget farmhouses starting from ₹5000, especially for smaller groups or weekday bookings."
        },
        {
            question: "2. What facilities do farmhouses in Rangareddy usually include?",
            answer: "Most properties come with pools, lawns, BBQ setups, kitchen access, parking, sound systems, and sometimes box cricket setups."
        },
        {
            question: "3. Are Rangareddy farmhouses good for corporate events?",
            answer: "Absolutely. Spacious lawns, open seating, and indoor halls make them perfect for team bonding and corporate parties."
        },
        {
            question: "4. What is the best farmhouse in Hyderabad for parties?",
            answer: "The best depends on group size, budget, and event type. Dozzy lets you filter Rangareddy options to find your ideal match."
        },
        {
            question: "5. How do I book a farmhouse in Rangareddy on Dozzy?",
            answer: "Enter your date, budget, and group size on the Dozzy website or app, check listings, and book instantly."
        },
        {
            question: "6. Which Rangareddy farmhouse offers the best value for a mid-sized group?",
            answer: "Dozzy 1722 stands out at ₹6000 for a 3-bedroom property fitting 15 guests, one of the strongest price-to-capacity ratios on the entire list."
        },
        {
            question: "7. What's the best option if my group has more than 20 guests?",
            answer: "Dozzy 1811, the only 5-bedroom listing, comfortably fits up to 25 guests and is the natural choice once your headcount exceeds what the 4-bedroom villas can handle."
        },
        {
            question: "8. Several listings show the same price. How do I choose between them?",
            answer: "When properties like Dozzy 1823, 1838, and 1792 are priced identically, it comes down to comparing specific amenities, exact locations, or photos rather than cost alone."
        },
        {
            question: "9. Is it worth paying extra for a 22-hour slot instead of 11 hours?",
            answer: "It depends on the property; some listings only add ₹1000–₹2000 for the overnight option, which is often worthwhile if your group wants to avoid rushing the evening."
        },
        {
            question: "10. How do I narrow down thirteen Rangareddy listings without getting overwhelmed?",
            answer: "Start by fixing your guest count and budget, then use Dozzy's filters to shortlist just a few properties that genuinely match, rather than comparing all thirteen manually."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouses in Rangareddy Under ₹10,000 | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for the best farmhouses in Rangareddy under ₹10,000? Discover verified Dozzy listings with private pools, large lawns, BBQ setups, and transparent pricing." />
                <meta property="og:title" content="Farmhouses in Rangareddy Under ₹10,000 | Dozzy" />
                <meta property="og:description" content="Looking for the best farmhouses in Rangareddy under ₹10,000? Discover verified Dozzy listings with private pools, large lawns, BBQ setups, and transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                        Farmhouses in Rangareddy Under ₹10,000
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for the best farmhouse in Hyderabad to relax, celebrate, or host a private party? Rangareddy is one of the top spots for farmhouse rentals, thanks to its easy connectivity and scenic pockets like Gandipet Lake, the Moinabad stretch, and Shankarpally road. With Dozzy, you can explore a wide range of verified listings, from a farmhouse under ₹5000 in Hyderabad to luxury stays with private pools and large lawns.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Rangareddy.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse for rent in Rangareddy, Hyderabad, featuring private swimming pool, large lawns, BBQ setup, box cricket court, and outdoor party area with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        What makes Rangareddy genuinely stand out isn't any single property; it's the sheer depth of the list. With thirteen farmhouses spread across a wide price range, from compact 2-bedroom budget stays to 5-bedroom villas built for 25 guests, it's one of the most comprehensively stocked farmhouse regions on the entire Dozzy platform.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Rangareddy? */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Rangareddy?
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Rangareddy has become one of the most preferred farmhouse destinations near Hyderabad due to its perfect mix of city connectivity and peaceful surroundings. With spacious lawns, fresh air, and modern amenities, these farmhouses are ideal for birthdays, family gatherings, bachelor parties, and weekend escapes.
                    </p>
                    <p className="leading-relaxed text-gray-700 font-medium">
                        Key highlights:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {rangareddyHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Rangareddy Area)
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
                        Comparing these thirteen listings, a few options stand out. Dozzy 1722 is the most budget-friendly 3-bedroom choice at ₹6000 for 15 guests, while Dozzy 1823, 1838, and 1792 offer similar 4-bedroom, 20-guest setups, making amenities and location the key deciding factors. For larger groups, Dozzy 1811 with 5 bedrooms and space for 25 guests is the ideal choice.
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
                        With thirteen properties spanning nearly a threefold price range, filtering isn't a nice-to-have here; it's genuinely necessary to compare listings efficiently rather than scrolling through all of them individually.
                    </p>
                </section>

                {/* Section: Nearby Attractions */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Nearby Attractions in Rangareddy
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        With five attractions ranging from wildlife spotting to historical sightseeing, Rangareddy offers more ways to extend a farmhouse trip into a fuller day out than most other locations on the Dozzy network, a genuine bonus for groups who want more than just pool time built into their weekend.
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
                        Whether it's a birthday celebration, a weekend trip, or a family outing, Dozzy makes booking easy, verified, and budget-friendly.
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
                        If you're looking for a farmhouse for rent in Hyderabad, Rangareddy is one of the top areas to explore. From budget-friendly stays under ₹10,000 to premium villas with pools and lawns, Dozzy has it all. With thirteen properties spanning nearly every budget and group size, more than most other locations on the platform, Rangareddy genuinely earns its reputation as one of the most versatile farmhouse belts near Hyderabad.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Booking is simple, affordable, and stress-free for birthdays, family gatherings, or weekend trips.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-rangareddy`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-rangareddy`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}