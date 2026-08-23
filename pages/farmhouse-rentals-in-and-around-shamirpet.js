import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function ShamirpetFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1569", bedrooms: "1", price: "₹4500 / 11 hrs; ₹6500 / 22 hrs", capacity: "15" },
        { name: "Dozzy 1688", bedrooms: "2", price: "₹6000 / 11 hrs; ₹7000 / 22 hrs", capacity: "10" },
        { name: "Dozzy 1870", bedrooms: "3", price: "₹10000 / 11 hrs; ₹12000 / 22 hrs", capacity: "15" }
    ];

    const trustPoints = [
        "Verified listings with real photos and amenities",
        "Flexible 11-hour and 22-hour booking slots",
        "Transparent farmhouse in Shamirpet with price details upfront",
        "Options from budget-friendly rentals to premium luxury villas",
        "24/7 customer support for smooth check-ins"
    ];

    const targetAudience = [
        {
            title: "Families",
            description: "Deer park and lake nearby for extra activities, gated secure properties suitable for kids, and open lawns for children to play safely."
        },
        {
            title: "Friend Groups",
            description: "An easy highway drive means less travel fatigue, alcohol-permitted properties for a relaxed weekend, and bonfire & BBQ setups for evening hangouts."
        },
        {
            title: "Corporate Teams",
            description: "Quick access from Secunderabad and ECIL offices, open spaces for team activities, and private event areas away from office distractions."
        },
        {
            title: "Couples",
            description: "Quieter, smaller properties near the lake, genuine privacy surrounded by greenery, and scenic backdrops for pre-wedding shoots."
        }
    ];

    const eventTypes = [
        { title: "Birthday Parties", description: "Pools, lawns, and sound systems for lively celebrations" },
        { title: "Corporate Outings", description: "Outdoor team activities with private event spaces" },
        { title: "Family Gatherings", description: "Kids' play areas, bonfires, and cozy outdoor seating" },
        { title: "Couple-Friendly Stays", description: "Private retreats surrounded by lush greenery" },
        { title: "Bachelor & Bachelorette Nights", description: "Alcohol-permitted spaces with big music systems" },
        { title: "Pre-Wedding Shoots", description: "Scenic farmhouse settings with lake views" }
    ];

    const nearbyAttractions = [
        { name: "Shamirpet Lake", description: "A serene spot for boating, evening walks, and peaceful water views" },
        { name: "Shamirpet Deer Park", description: "A must-visit for wildlife lovers and families with kids" },
        { name: "Ratnalayam Temple", description: "A peaceful temple with beautiful green surroundings" },
        { name: "Runway 9 (Kompally)", description: "An adventure hub featuring go-karting and recreational activities" },
        { name: "Alwal & ECIL Markets", description: "Convenient local shopping and vibrant street food experiences" }
    ];

    const faqs = [
        {
            question: "1. Can I find a farm house in Shamirpet under ₹10000?",
            answer: "Yes, several budget-friendly farmhouses are available under ₹10000, perfect for small to medium groups."
        },
        {
            question: "2. What is the price range for a farmhouse in Shamirpet?",
            answer: "Prices usually start from ₹4500 for 11 hours and can go up to ₹15000 for premium villas with pools and lawns."
        },
        {
            question: "3. Are Shamirpet farmhouses good for parties?",
            answer: "Absolutely. With private pools, large lawns, BBQ setups, and sound systems, they are among the top choices for parties."
        },
        {
            question: "4. Which is the best farm house Hyderabad offers in Shamirpet?",
            answer: "It depends on your group size and budget. You can filter listings by guest capacity, amenities, and price on the Dozzy app to find the best fit."
        },
        {
            question: "5. How do I book a farmhouse in Shamirpet?",
            answer: "Visit the Dozzy website or app, select your date, budget, and group size, check verified photos and amenities, and book instantly."
        },
        {
            question: "6. How far is Shamirpet from Hyderabad city?",
            answer: "Shamirpet is about 30 km from central Hyderabad and can be reached in 45 minutes to 1 hour by road via NH44."
        },
        {
            question: "7. Are farmhouses in Shamirpet suitable for families with kids?",
            answer: "Yes, most farmhouses are gated, secure, and have lawns, pools, and safe areas where kids can play."
        },
        {
            question: "8. Do Shamirpet farmhouses allow alcohol and outside food?",
            answer: "Many listings allow alcohol and outside catering, but house rules vary, so it's best to check the listing details before booking."
        },
        {
            question: "9. Can I book a farmhouse in Shamirpet for just one day?",
            answer: "Yes, flexible 11-hour day packages and 22-hour overnight stays are available for different occasions."
        },
        {
            question: "10. What are the attractions near Shamirpet farmhouses?",
            answer: "Nearby spots include Shamirpet Lake, Shamirpet Deer Park, Ratnalayam Temple, and Runway 9 in Kompally."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farm Stays in Hyderabad, Shamirpet Area | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for farm stays in Shamirpet, Hyderabad? Discover verified Dozzy farmhouses with private pools, lawns, BBQ setups near Shamirpet Lake & Deer Park with transparent pricing." />
                <meta property="og:title" content="Farm Stays in Hyderabad, Shamirpet Area | Dozzy" />
                <meta property="og:description" content="Looking for farm stays in Shamirpet, Hyderabad? Discover verified Dozzy farmhouses with private pools, lawns, BBQ setups near Shamirpet Lake & Deer Park with transparent pricing." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farm Stays in Hyderabad, Shamirpet Area
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for a peaceful yet convenient getaway? A farm house in Shamirpet is a great choice for parties, family gatherings, or weekend escapes. Known for its lake, deer park, and open green spaces, Shamirpet offers a mix of nature and modern comforts.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Shamirpet.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Scenic farmhouse for rent in Shamirpet near Shamirpet Lake, Hyderabad, featuring a private swimming pool, open lawns, BBQ setup, and verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        With Dozzy, you can explore verified listings of farmhouses in Shamirpet with price details clearly shown. From affordable stays to premium villas with pools and lawns, you'll easily find the right fit for your occasion.
                    </p>
                </section>

                {/* Section: Where Exactly Is Shamirpet */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Where Exactly Is Shamirpet
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Shamirpet sits about 30 kilometres north of central Hyderabad, just off NH44. It falls within Medchal-Malkajgiri district, bordering some of the greenest patches of land around the city.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Around 45-minute to 1-hour drive from most parts of Hyderabad</li>
                        <li>Easy access via NH44 from Secunderabad and Alwal</li>
                        <li>Well connected from ECIL, Kompally, and Malkajgiri</li>
                        <li>A straightforward highway drive with minimal city traffic</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        Because the route is mostly highway, Shamirpet works well for both planned trips and short-notice weekend plans.
                    </p>
                </section>

                {/* Section: Why Shamirpet Feels Different From the City */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Shamirpet Feels Different From the City
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Most people know Shamirpet for its lake and deer park. The area around it has a lot more going for it:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>Genuine forest cover surrounding Shamirpet Deer Park</li>
                        <li>Lower construction density than areas closer to the city</li>
                        <li>Cooler air near the lake, especially in early mornings</li>
                        <li>A visibly greener landscape compared to the southern outskirts</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        This natural setting is exactly why farmhouse properties here often feel more scenic than similarly priced options elsewhere.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Shamirpet */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Shamirpet
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Shamirpet is known for its natural charm, peaceful environment, and quick connectivity to Hyderabad. Whether you're planning a birthday, corporate event, bachelor party, or family outing, you'll find everything from budget stays to the best farm house Hyderabad offers for premium celebrations.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Most farmhouses here feature private pools, wide lawns, BBQ areas, and music setups. Some even allow alcohol and provide outdoor activities like cricket, football, or bonfire nights. If you're searching for a farm house for rent in Hyderabad under 10000, Shamirpet has some great options.
                    </p>
                </section>

                {/* Section: Who Books Shamirpet Farmhouses */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Who Books Shamirpet Farmhouses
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
                        Top Farmhouses for Rent in Hyderabad (Shamirpet Area)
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
                        Event-Specific Farmhouses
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
                        Nearby Attractions of Shamirpet, Hyderabad
                    </h2>
                    <ul className="space-y-3 text-gray-700">
                        {nearbyAttractions.map((attraction, idx) => (
                            <li key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                                <strong className="text-gray-900 font-semibold">{attraction.name}</strong> – {attraction.description}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Section: What Makes a Shamirpet Trip Worth the Drive */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What Makes a Shamirpet Trip Worth the Drive
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        A few small details make Shamirpet stand out beyond just being close to the city:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li>The lake often has a light morning mist, especially in winter</li>
                        <li>Deer sightings near the park add a genuine wildlife element</li>
                        <li>Evenings are noticeably cooler than in the city centre</li>
                        <li>The drive back on NH44 is usually clear even on weekend nights</li>
                    </ul>
                    <p className="leading-relaxed text-gray-700">
                        These are the small things that make a Shamirpet farmhouse trip feel like a proper escape, not just a short drive out of the city.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses in Shamirpet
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
                        If you're planning a celebration, team outing, or private trip, Shamirpet is one of the best places to rent a farmhouse near Hyderabad. Booking through Dozzy is simple, transparent, and stress-free. Download the app today:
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
                        If you're planning a celebration, team outing, or private trip, Shamirpet is one of the best places to rent a farmhouse near Hyderabad. From budget options under ₹10000 to premium villas with pools and lawns, Dozzy makes it easy to find the right one.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Booking through our app is simple, transparent, and stress-free.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-shamirpet`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-shamirpet`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}