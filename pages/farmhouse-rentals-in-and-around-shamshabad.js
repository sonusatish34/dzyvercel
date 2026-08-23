import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function ShamshabadFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1591", bedrooms: "1", price: "₹5000 / 11 hrs; ₹6000 / 22 hrs", people: "10" },
        { name: "Dozzy 1548", bedrooms: "2", price: "₹10000 / 11 hrs; ₹12000 / 22 hrs", people: "15" },
        { name: "Dozzy 1802", bedrooms: "3", price: "₹7000 / 11 hrs; ₹8000 / 22 hrs", people: "15" },
        { name: "Dozzy 1468", bedrooms: "3", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "20" },
        { name: "Dozzy 1705", bedrooms: "3", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "20" },
        { name: "Dozzy 1703", bedrooms: "4", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "15" },
        { name: "Dozzy 1636", bedrooms: "4", price: "₹10000 / 11 hrs; ₹12000 / 22 hrs", people: "18" },
        { name: "Dozzy 1723", bedrooms: "4", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "20" },
        { name: "Dozzy 1745", bedrooms: "5", price: "₹10000 / 11 hrs; ₹12000 / 22 hrs", people: "20" }
    ];

    const trustPoints = [
        "A wide list of farmhouses in and around Shamshabad",
        "Filters for price, amenities, and event type",
        "Verified listings with real photos and details",
        "Secure and easy booking process",
        "Options for groups of all sizes",
        "11-hour and 22-hour stay slots for flexible planning",
        "Budget-friendly choices for families, students, and corporate groups",
        "Farmhouses with pools, BBQ setups, and even box cricket courts"
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Private pool access, music setups, and private dining options" },
        { title: "Corporate Outings", description: "Team bonding with big lawns for activities and games" },
        { title: "Family Gatherings", description: "Bonfires, kids-friendly open spaces, and relaxing environments" },
        { title: "Couple Retreats", description: "Couple-friendly stays for a calm, private weekend getaway" },
        { title: "Bachelor & Bachelorette Nights", description: "Alcohol-permitted options, music systems, and late-night fun" }
    ];

    const faqs = [
        {
            question: "1. How far is Shamshabad from Hyderabad?",
            answer: "Shamshabad is about 25 to 30 km from Hyderabad and takes around 35 to 45 minutes by road."
        },
        {
            question: "2. Why is Shamshabad popular for farmhouse stays?",
            answer: "It offers excellent connectivity via ORR, spacious properties, airport proximity, and a peaceful countryside atmosphere."
        },
        {
            question: "3. Can I book a farmhouse in Shamshabad under ₹10,000?",
            answer: "Yes, several verified farmhouses are available under ₹10,000 for small and medium groups."
        },
        {
            question: "4. Are Shamshabad farmhouses suitable for airport travellers?",
            answer: "Yes, they are ideal for groups arriving at Hyderabad Airport due to their close proximity."
        },
        {
            question: "5. What amenities do Shamshabad farmhouses offer?",
            answer: "Most properties include private pools, lawns, BBQ setups, music systems, box cricket courts, and dedicated parking facilities."
        },
        {
            question: "6. Are overnight stays available in Shamshabad farmhouses?",
            answer: "Yes, many properties offer comfortable 22-hour overnight stay options."
        },
        {
            question: "7. What attractions are near Shamshabad?",
            answer: "Popular nearby attractions include Wonderla, Escape Water Park, and Rajiv Gandhi International Airport."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouse Rentals in and Around Shamshabad, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouse rentals in Shamshabad, Hyderabad? Explore verified Dozzy listings with private pools, spacious lawns, BBQ setups, box cricket, and easy ORR connectivity." />
                <meta property="og:title" content="Farmhouse Rentals in and Around Shamshabad, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouse rentals in Shamshabad, Hyderabad? Explore verified Dozzy listings with private pools, spacious lawns, BBQ setups, box cricket, and easy ORR connectivity." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouse Rentals in and Around Shamshabad, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for the best farmhouse in Shamshabad to host parties, relax with friends, or enjoy a family day out? The Dozzy app makes it easy to find cheap and affordable farmhouses under ₹10,000 that come with pools, lawns, and all the essentials for a private getaway.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Shamshabad.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse rental in Shamshabad, Hyderabad, featuring a private swimming pool, wide open lawn, barbecue setup, and proximity to Hyderabad Airport with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Why Choose Shamshabad for a Farmhouse Stay? */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose Shamshabad for a Farmhouse Stay?
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                        Shamshabad is one of the most popular farmhouse destinations near Hyderabad because of its excellent connectivity and peaceful surroundings. Located just 25 to 30 km from the city, it is easily accessible via the Outer Ring Road.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        Most parts of Hyderabad, including HITEC City, LB Nagar, Kukatpally, and Uppal, can reach Shamshabad within 35 to 45 minutes. Its proximity to Hyderabad Airport also makes it a convenient choice for outstation guests.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        With spacious farmhouses, private pools, and beautiful open spaces, Shamshabad offers the perfect balance of comfort, privacy, and accessibility for weekend getaways, celebrations, and overnight stays.
                    </p>
                </section>

                {/* Section: Why Do Shamshabad Farmhouses Feel More Spacious? */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Do Shamshabad Farmhouses Feel More Spacious?
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Shamshabad is known for its wide open spaces and peaceful surroundings. Unlike crowded city locations, the area offers larger farmhouse properties with spacious lawns, private outdoor areas, and better privacy.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Its open landscape makes it ideal for family gatherings, birthday celebrations, and weekend getaways. The pleasant weather during the monsoon and winter seasons also makes outdoor activities like bonfires, BBQ dinners, and lawn parties more enjoyable.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Whether you're planning a day outing or an overnight stay, Shamshabad offers the perfect blend of space, comfort, and relaxation.
                    </p>
                </section>

                {/* Section: Who Should Book a Farmhouse in Shamshabad? */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Who Should Book a Farmhouse in Shamshabad?
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Shamshabad farmhouses are perfect for all types of travellers and celebrations. Their proximity to Hyderabad Airport makes them especially convenient for families and groups arriving from different cities.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Whether you're planning a birthday party, a weekend getaway, a college reunion, a corporate outing, or a family gathering, Shamshabad offers spacious and comfortable farmhouse options for every occasion.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Many groups also prefer Shamshabad because of its easy connectivity from Attapur, Rajendranagar, Bandlaguda, and other parts of Hyderabad. Its location helps reduce travel time while providing a peaceful and private stay experience.
                    </p>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Farmhouse in Shamshabad for Rent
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
                </section>

                {/* Section: Why You Can Trust Us */}
                <section className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        Why You Can Trust Us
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
                        Farmhouse for Event-Specific Uses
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

                {/* Section: What Makes a Shamshabad Farmhouse Stay Feel Different */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What Makes a Shamshabad Farmhouse Stay Feel Different
                    </h2>
                    <h3 className="text-lg font-bold text-gray-800">
                        Why Are Evenings at Shamshabad Farmhouses So Special?
                    </h3>
                    <p className="leading-relaxed text-gray-700">
                        One of the biggest highlights of staying at a farmhouse in Shamshabad is the peaceful evening atmosphere. The area's open surroundings and lower light pollution make it perfect for enjoying cool breezes, open lawns, and beautiful night views.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Whether you're enjoying a bonfire, an outdoor dinner, or simply relaxing by the pool, farmhouse evenings in Shamshabad feel calm and refreshing. Many guests say that spending time under the open sky becomes one of their favourite memories of the trip.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        The drive back to Hyderabad is equally comfortable. Thanks to the Outer Ring Road, most groups can return home quickly and conveniently after a relaxing weekend getaway.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions About Farmhouses in Shamshabad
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
                        If you are planning a party, weekend trip, or family outing, choosing a farmhouse in Shamshabad is one of the best options near Hyderabad. Download the Dozzy app or visit our website to explore verified farmhouses under ₹10,000 with pools, lawns, box cricket setups, and flexible booking slots.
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
                        If you are planning a party, weekend trip, or family outing, choosing a farmhouse in Shamshabad is one of the best options near Hyderabad. The location's combination of ORR accessibility, open countryside, airport proximity, and genuinely affordable verified properties makes it a consistently strong choice for groups coming from almost any part of the city.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        In the Dozzy app, you will find verified farmhouses under ₹10,000 that come with pools, lawns, box cricket setups, alcohol-permitted options, and flexible 11-hour or 22-hour stays. Dozzy ensures your booking is budget-friendly, simple, and stress-free.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-shamshabad`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-shamshabad`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}