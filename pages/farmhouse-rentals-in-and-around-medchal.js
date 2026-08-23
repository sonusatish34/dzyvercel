import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function MedchalFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1727", bedrooms: "2", price: "₹6000 / 11 hrs; ₹7000 / 22 hrs", people: "10" },
        { name: "Dozzy 1696", bedrooms: "2", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "12" },
        { name: "Dozzy 1854", bedrooms: "3", price: "₹8000 / 11 hrs; ₹10000 / 22 hrs", people: "12" },
        { name: "Dozzy 1813", bedrooms: "6", price: "₹12000 / 11 hrs; ₹14000 / 22 hrs", people: "22" },
        { name: "Dozzy 1632", bedrooms: "4", price: "₹15000 / 11 hrs; ₹16000 / 22 hrs", people: "20" }
    ];

    const trustPoints = [
        "Verified farmhouses in and around Medchal",
        "Filters for price, amenities, and group size",
        "Budget-friendly and premium options both available",
        "Secure bookings with no hidden charges",
        "Real photos and detailed listings",
        "Flexible 11-hour and 22-hour stay slots",
        "Pools, BBQ setups, and indoor and outdoor games"
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Private pool access, music setups, and party spaces" },
        { title: "Corporate Outings", description: "Open lawns and activity areas for team bonding" },
        { title: "Family Get-togethers", description: "Kid-friendly spaces, bonfires, and relaxed settings" },
        { title: "Couple Retreats", description: "Couple-friendly calm and peaceful weekend stays" },
        { title: "Bachelor & Bachelorette Parties", description: "Alcohol-permitted options and late-night music" },
        { title: "Pre-Wedding Shoots", description: "Scenic green backdrops and natural surroundings" }
    ];

    const nearbyAttractions = [
        { name: "Medchal Sri Venkateswara Swamy Temple", description: "Popular temple dedicated to Lord Venkateswara" },
        { name: "Maisigandi Maisamma Temple", description: "Open-air temple with a large idol of Goddess Maisamma" },
        { name: "Shamirpet Lake", description: "Known for boating, peaceful water views, and birdwatching" },
        { name: "Shamirpet Deer Park", description: "Home to deer and other wildlife in a natural setting" },
        { name: "Durgam Cheruvu", description: "Known as the Secret Lake, great for photography and views" },
        { name: "Snow World", description: "One of India's largest snow-themed entertainment parks" }
    ];

    const faqs = [
        {
            question: "1. Why is Medchal a good farmhouse location near Hyderabad?",
            answer: "Medchal offers direct NH44 access, natural green surroundings, and proximity to Medchal Lake, making it feel more like the countryside than most other zones at the same distance."
        },
        {
            question: "2. How far is Medchal from central Hyderabad?",
            answer: "It is about 30 to 35 kilometres away. The drive usually takes 40 to 55 minutes depending on traffic."
        },
        {
            question: "3. Can I find a farmhouse in Medchal under ₹10,000?",
            answer: "Yes. Several verified properties start from ₹6,000 for an 11-hour slot, with multiple options under ₹10,000 that include pools and lawns."
        },
        {
            question: "4. What makes Medchal farmhouses feel different from other areas?",
            answer: "The natural greenery surrounding most properties makes even budget farmhouses feel genuinely rural rather than urban."
        },
        {
            question: "5. Are there farmhouses in Medchal for large groups of 20 or more?",
            answer: "Yes. Dozzy 1813 accommodates up to 22 guests, and extra guests can be added at ₹400 per person."
        },
        {
            question: "6. What attractions are near Medchal farmhouses?",
            answer: "Shamirpet Lake, Shamirpet Deer Park, and two well-known temples are all within easy reach."
        },
        {
            question: "7. Is Medchal good for pre-wedding shoots?",
            answer: "Yes. The green backdrops, lake views, and well-maintained properties make it a strong choice for combining a shoot with a private stay."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouse Rentals in and Around Medchal, Hyderabad | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farmhouse rentals in Medchal, Hyderabad? Explore verified Dozzy listings with private pools, lush lawns, BBQ setups, and direct NH44 connectivity." />
                <meta property="og:title" content="Farmhouse Rentals in and Around Medchal, Hyderabad | Dozzy" />
                <meta property="og:description" content="Looking for farmhouse rentals in Medchal, Hyderabad? Explore verified Dozzy listings with private pools, lush lawns, BBQ setups, and direct NH44 connectivity." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouse Rentals in and Around Medchal, Hyderabad
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Medchal has grown into one of the most popular weekend destinations near Hyderabad. Known for its peaceful lakes, green cover, and proximity to National Highway 44, it offers quick access while giving you a refreshing escape from the city.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Medchal.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Private farmhouse rental in Medchal, Hyderabad, featuring a private swimming pool, open lawns, BBQ setup, and green countryside surroundings with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        Attractions like Medchal Lake, local temples, and forest patches make it an ideal spot for those looking to combine relaxation with scenic surroundings. Whether you want a quick getaway or a space to celebrate with friends and family, Medchal has the right mix of comfort and nature.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can easily book a private farmhouse in Hyderabad under ₹10,000, with pools, lawns, and all the amenities for a private outing.
                    </p>
                </section>

                {/* Section: Why Medchal Is a Popular Farmhouse Location */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Medchal Is a Popular Farmhouse Location
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Medchal sits about 30 to 35 kilometres north of central Hyderabad, right along NH44. This makes it easy to reach from several parts of the city with direct highway access from Secunderabad, Malkajgiri, and Kompally.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Direct highway access without navigating heavy city traffic</li>
                        <li>A simple, predictable drive that suits both planned and last-minute trips</li>
                        <li>Around 40 to 55 minutes from most parts of Hyderabad</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        Because the drive is so straightforward, many groups book Medchal farmhouses even on short notice.
                    </p>
                </section>

                {/* Section: What Makes Medchal Feel Different */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What Makes Medchal Feel Different
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Most people only know Medchal for the highway or the lake. The area around it has a lot more to offer:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Genuinely green surroundings, not just decorative landscaping</li>
                        <li>Lower population density than southern or eastern suburbs</li>
                        <li>Natural vegetation right up to many farmhouse boundaries</li>
                        <li>A calmer, more open atmosphere once you're past the main road</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        This is what makes even a budget farmhouse in Medchal feel more like a countryside escape.
                    </p>
                </section>

                {/* Section: Who Medchal Farmhouses Work Best For */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Who Medchal Farmhouses Work Best For
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white p-5 rounded-lg border border-gray-200 space-y-2">
                            <h3 className="font-bold text-[#556ee6]">Families</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Open lawns keep kids engaged. Nearby attractions like Shamirpet Lake and Deer Park add extra activities for adults and children alike.
                            </p>
                        </div>
                        <div className="bg-white p-5 rounded-lg border border-gray-200 space-y-2">
                            <h3 className="font-bold text-[#556ee6]">Friends & Teams</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                The drive helps everyone switch off from work mode. Flexible 11-hour and 22-hour slots naturally encourage group bonding.
                            </p>
                        </div>
                        <div className="bg-white p-5 rounded-lg border border-gray-200 space-y-2">
                            <h3 className="font-bold text-[#556ee6]">Couples</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                Quieter properties offer real privacy and a calmer alternative to hotels or restaurants without needing a full overnight commitment.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Top Farmhouses for Rent in Hyderabad (Medchal Area)
                    </h2>

                    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200">
                        <table className="w-full text-left border-collapse bg-white">
                            <thead>
                                <tr className="bg-[#556ee6] text-white">
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Farmhouse Name</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">No of Bedrooms</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Price</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">No of People Allowed</th>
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
                        Extra guests beyond the listed capacity can be added at ₹400 per person, making it easier for larger groups to enjoy the farmhouse together.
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
                        Farmhouses for Every Occasion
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
                        Nearby Attractions in Medchal
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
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
                        Medchal is one of the best places near Hyderabad to book a farmhouse. Whether you need a budget-friendly farmhouse under ₹10,000 or a premium villa with a private pool, Dozzy makes finding and booking the right Medchal property simple.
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
                        Medchal is one of the best places near Hyderabad to book a farmhouse. It offers natural green surroundings, easy NH44 access, nearby attractions, and a wide range of verified properties.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Whether you need a budget-friendly farmhouse under ₹10,000 or a premium villa with a private pool, Dozzy makes finding and booking the right Medchal property simple.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-medchal`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-medchal`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}