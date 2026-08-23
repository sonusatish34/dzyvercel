import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function VikarabadFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1790", bedrooms: "1", price: "₹4000 / 11 hrs, ₹5000 / 22 hrs", capacity: "8" },
        { name: "Dozzy 1834", bedrooms: "2", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", capacity: "12" },
        { name: "Dozzy 1772", bedrooms: "5", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", capacity: "25" }
    ];

    const vikarabadHighlights = [
        "Scenic location: Enjoy the natural beauty of Ananthagiri Hills, fresh air, and peaceful landscapes.",
        "Perfect for celebrations: Ideal for birthdays, private pool parties, family gatherings, and weekend getaways.",
        "Modern amenities: Many farmhouses include swimming pools, spacious lawns, BBQ areas, sound systems, indoor games, and event lighting.",
        "Budget-friendly options: Suitable for groups looking for affordable farmhouse experiences near Hyderabad.",
        "Complete comfort: Features like private spaces, parking facilities, and outdoor setups make Vikarabad a great choice for memorable stays."
    ];

    const trustPoints = [
        "A wide list of farmhouses in and around Vikarabad",
        "Clear filters for budget, amenities, and group size",
        "Verified listings with real pictures and verified amenities",
        "A simple, secure, and fast booking process",
        "Options for both small gatherings and large groups",
        "24/7 customer support"
    ];

    const eventTypes = [
        { title: "Birthday Celebrations", description: "Music, pools, BBQ setups, and outdoor dining" },
        { title: "Corporate Team Outings", description: "Big lawns, indoor games, and peaceful surroundings" },
        { title: "Family Gatherings", description: "Safe play areas for kids and private pools" },
        { title: "Couple Retreats", description: "Couple-friendly farm stays for quiet weekends in nature" }
    ];

    const faqs = [
        {
            question: "1. What is the price range for a farmhouse in Vikarabad?",
            answer: "Dozzy listings start from a cheap farmhouse for rent in Hyderabad under ₹5000, and prices go higher depending on amenities, size, and guest capacity."
        },
        {
            question: "2. Can I book a farmhouse in Vikarabad for one day?",
            answer: "Yes, flexible booking options allow you to rent for 11 hours, 22 hours, or overnight stays depending on your plan."
        },
        {
            question: "3. Which is better for a birthday party – Moinabad or Vikarabad?",
            answer: "Both are popular, but Vikarabad stands out with its scenic hills, greener landscapes, and cooler climate for outdoor parties."
        },
        {
            question: "4. Are farmhouses in Vikarabad safe for families and kids?",
            answer: "Absolutely. Most farmhouses come with secure boundaries, private pools, spacious lawns, and verified facilities suitable for families."
        },
        {
            question: "5. How far is Vikarabad from Hyderabad city?",
            answer: "It's around 70 km (about 1.5 hours by road), making it a convenient weekend or day-trip destination."
        },
        {
            question: "6. Is Dozzy 1772 a better deal than Dozzy 1834, given they're priced the same?",
            answer: "For most groups, yes, Dozzy 1772 offers more than double the guest capacity and three extra bedrooms at the exact same price point as Dozzy 1834."
        },
        {
            question: "7. Is the longer drive to Vikarabad actually worth it compared to closer farmhouse locations?",
            answer: "For anyone specifically wanting a genuinely different landscape — hills, cooler air, and denser greenery — most guests find the extra travel time worthwhile compared to flatter, closer-in alternatives."
        },
        {
            question: "8. Is Vikarabad better suited for parties or quieter getaways?",
            answer: "It leans more toward quieter, scenic stays and family or couple retreats, though the party-friendly amenities are still there if you want them."
        },
        {
            question: "9. What's the most budget-friendly option for a small group in Vikarabad?",
            answer: "Dozzy 1790 is the clear pick here; ₹4000 for a group of up to 8 is one of the most accessible entry points across any Dozzy location."
        },
        {
            question: "10. Why does verification matter more for a location like Vikarabad specifically?",
            answer: "Because it's a longer drive into less familiar, hillier terrain, confirming that photos match reality in advance matters more here than for closer, more predictable locations."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Farmhouse with Price in Hyderabad, Vikarabad Area | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for a farmhouse in Vikarabad, Hyderabad? Discover scenic hill stays near Ananthagiri Hills with private pools, verified listings, and transparent pricing on Dozzy." />
                <meta property="og:title" content="Farmhouse with Price in Hyderabad, Vikarabad Area | Dozzy" />
                <meta property="og:description" content="Looking for a farmhouse in Vikarabad, Hyderabad? Discover scenic hill stays near Ananthagiri Hills with private pools, verified listings, and transparent pricing on Dozzy." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Farmhouse with Price in Hyderabad, Vikarabad Area
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        Looking for a peaceful farmhouse near Hyderabad? Vikarabad is the ideal destination, offering farmhouses surrounded by greenery, hills, and fresh air. With Dozzy, you can easily find affordable farmhouses in Hyderabad for birthdays, group trips, family reunions, or a relaxing getaway that suits your budget and style.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Vikarabad.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Scenic private farmhouse for rent in Vikarabad near Ananthagiri Hills, Hyderabad, featuring a swimming pool, spacious lawns, and hilly landscape with verified Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        If you're tired of the same routine and weekend plans, Vikarabad offers the perfect escape. Just a short trip from the city, its scenic hills and peaceful surroundings make it easy to unwind without planning a long vacation.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Vikarabad */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Vikarabad
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Vikarabad, located around 70 km from Hyderabad, is one of the most popular weekend getaway destinations, known for Ananthagiri Hills, greenery, and peaceful surroundings. A farmhouse in Vikarabad offers privacy, scenic views, and a refreshing escape from city life, making it ideal for birthdays, pool parties, family outings, and budget-friendly trips with friends.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {vikarabadHighlights.map((highlight, index) => (
                            <li key={index}>{highlight}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: What Actually Makes Vikarabad Feel Different */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        What Actually Makes Vikarabad Feel Different
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Calling Vikarabad a “hill station” is more than just a phrase. With Ananthagiri Hills, dense greenery, cooler weather, and natural landscapes, the location offers a different experience compared to flatter farmhouse areas around Hyderabad. The surroundings make every stay feel more like a true getaway rather than just a break from the city.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li><strong>Natural escape:</strong> The forest-like surroundings, scenic views, and peaceful atmosphere make it ideal for couples, families, photographers, and nature lovers.</li>
                        <li><strong>Relaxed getaway experience:</strong> The 70 km distance from Hyderabad encourages longer stays, allowing guests to enjoy overnight trips, outdoor activities, and a slower, more refreshing weekend.</li>
                    </ul>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Budget Farmhouses in Hyderabad for Rent (Vikarabad Area)
                    </h2>

                    <div className="overflow-x-auto shadow-sm rounded-lg border border-gray-200">
                        <table className="w-full text-left border-collapse bg-white">
                            <thead>
                                <tr className="bg-[#556ee6] text-white">
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Farmhouse Name</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">No of Bedrooms</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Price</th>
                                    <th className="py-3 px-4 font-semibold border-b border-gray-200">Capacity</th>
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
                    <p className="leading-relaxed text-gray-700">
                        Dozzy 1772 stands out as a value-driven option with its 5-bedroom setup for 25 guests, offering significantly more space compared to Dozzy 1834, which accommodates 12 guests at the same price. For larger groups, it provides better flexibility and comfort.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        For smaller gatherings or budget-friendly plans, Dozzy 1790 at ₹4000 is an attractive choice, making it one of the most affordable farmhouse options while still offering a comfortable stay experience.
                    </p>
                </section>

                {/* Section: Why To Book with Dozzy */}
                <section className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        Why To Book with Dozzy
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {trustPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </section>

                {/* Section: Why Dozzy Specifically Works Well for a Trip Like This */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Dozzy Specifically Works Well for a Trip Like This
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        Booking a farmhouse around 70 km from Hyderabad in Vikarabad’s hilly surroundings requires more confidence than choosing a nearby location. Since the journey involves extra travel time, verified listings and accurate information become important to ensure the property matches expectations when you arrive.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        <li><strong>Reliable property details:</strong> Dozzy listings are checked against actual photos and amenities, reducing the uncertainty of whether the farmhouse matches the online details.</li>
                        <li><strong>Transparent booking experience:</strong> With clear pricing, no security deposit requirements, and 24/7 support, guests can plan their Vikarabad getaway with more confidence.</li>
                        <li><strong>Simple reservation process:</strong> Easy booking, confirmed availability, and genuine property information help guests spend less time coordinating and more time enjoying their trip.</li>
                        <li><strong>Focus on the experience:</strong> With the booking worries reduced, visitors can fully enjoy the hills, greenery, pool time, and quality moments with friends and family.</li>
                    </ul>
                </section>

                {/* Section: Event-Specific Uses */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Farmhouses for Event-Specific Uses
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
                        Vikarabad's cooler climate and hillier backdrop genuinely lend themselves to the couple-friendly and family-gathering use cases. In particular, there's a noticeably different, calmer atmosphere here compared to some of the livelier, closer-in farmhouse belts built more around parties and late-night events.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions about Farmhouse in Vikarabad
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
                    <h2 className="text-2xl font-bold text-gray-900">Book Your Farmhouse in Vikarabad Today</h2>
                    <p className="text-gray-700 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
                        Escape to a farmhouse in Hyderabad for under ₹5000. With Dozzy, book verified stays with pools, lawns, BBQs, and music setups. Perfect for parties, family time, or corporate outings. Easy, budget-friendly, and stress-free. Book now for your next getaway!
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
                        Vikarabad isn't just another farmhouse destination on the list — it's one of the rare ones near Hyderabad that genuinely feels like a change of scenery rather than a slightly quieter version of the city.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        Between Ananthagiri Hills' cooler air, the noticeably better value on properties like Dozzy 1772, and Dozzy's own commitment to verified, transparent listings, a Vikarabad booking gives you something a lot of closer-in options can't quite match – a real, tangible sense of having actually gotten away. If a proper reset is overdue, this is the kind of trip worth making the slightly longer drive for.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-vikarabad`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-vikarabad`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}