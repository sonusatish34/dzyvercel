import React from 'react';
import Image from 'next/image';
import Head from 'next/head';

export default function MoinabadFarmhousePage({ canonicalUrl }) {
    const pricingData = [
        { name: "Dozzy 1699", bedrooms: "1", price: "₹5000 / 11 hrs, ₹6000 / 22 hrs", people: "6" },
        { name: "Dozzy 1773", bedrooms: "1", price: "₹6000 / 11 hrs, ₹7000 / 22 hrs", people: "10" },
        { name: "Dozzy 1473", bedrooms: "2", price: "₹6000 / 11 hrs, ₹6000 / 22 hrs", people: "8" },
        { name: "Dozzy 1848", bedrooms: "2", price: "₹6000 / 11 hrs, ₹7000 / 22 hrs", people: "6" },
        { name: "Dozzy 1669", bedrooms: "2", price: "₹6000 / 11 hrs, ₹8000 / 22 hrs", people: "12" },
        { name: "Dozzy 1771", bedrooms: "2", price: "₹6000 / 11 hrs, ₹8000 / 22 hrs", people: "12" },
        { name: "Dozzy 1815", bedrooms: "2", price: "₹6000 / 11 hrs, ₹8000 / 22 hrs", people: "12" },
        { name: "Dozzy 1782", bedrooms: "2", price: "₹7000 / 11 hrs, ₹8000 / 22 hrs", people: "10" },
        { name: "Dozzy 1810", bedrooms: "2", price: "₹8000 / 11 hrs, ₹9000 / 22 hrs", people: "10" },
        { name: "Dozzy 1828", bedrooms: "2", price: "₹8000 / 11 hrs, ₹9000 / 22 hrs", people: "12" },
        { name: "Dozzy 1824", bedrooms: "2", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", people: "12" },
        { name: "Dozzy 1868", bedrooms: "2", price: "₹8000 / 11 hrs, ₹12000 / 22 hrs", people: "18" },
        { name: "Dozzy 1865", bedrooms: "3", price: "₹9000 / 11 hrs, ₹10000 / 22 hrs", people: "20" },
        { name: "Dozzy 1832", bedrooms: "3", price: "₹10000 / 11 hrs, ₹11000 / 22 hrs", people: "18" },
        { name: "Dozzy 1843", bedrooms: "3", price: "₹12000 / 11 hrs, ₹13000 / 22 hrs", people: "15" },
        { name: "Dozzy 1769", bedrooms: "3", price: "₹14000 / 11 hrs, ₹15000 / 22 hrs", people: "18" },
        { name: "Dozzy 1701", bedrooms: "4", price: "₹8000 / 11 hrs, ₹10000 / 22 hrs", people: "20" },
        { name: "Dozzy 1829", bedrooms: "4", price: "₹10000 / 11 hrs, ₹12000 / 22 hrs", people: "20" }
    ];

    const trustPoints = [
        "Wide list of farmhouses in and around Moinabad",
        "Filters for price, amenities, and event type",
        "Verified listings with real pictures",
        "Secure and quick booking process",
        "11-hour and 22-hour stay options",
        "Some with box cricket setups"
    ];

    const faqs = [
        {
            question: "1. What is the best farmhouse in Moinabad for a group stay?",
            answer: "The best option depends on your budget and group size. You can filter by guest capacity, pool, and lawn to find the right fit in Moinabad."
        },
        {
            question: "2. Can I get a cheap farmhouse in Moinabad under 10000?",
            answer: "Yes. We list budget-friendly farmhouses in Moinabad under 10000 with flexible 11-hour and 22-hour booking options."
        },
        {
            question: "3. What facilities are usually available in farmhouses in Moinabad?",
            answer: "Most farmhouses include private pools, large lawns, kitchens, BBQ setups, parking, indoor games, upgraded sound systems, and even box cricket grounds."
        },
        {
            question: "4. Are farmhouses in Moinabad suitable for events like birthdays or corporate outings?",
            answer: "Yes, you'll find event-ready farmhouses with lawns, seating, and music setups for birthdays, family events, and team outings."
        },
        {
            question: "5. Which Moinabad farmhouse offers the best value for a large group?",
            answer: "Dozzy 1701 stands out for larger groups with a 4-bedroom villa fitting up to 20 guests at ₹8000 for 11 hours, which is priced the same as several smaller properties."
        },
        {
            question: "6. Is it cheaper to book two smaller farmhouses or one larger one for a big event?",
            answer: "For groups of 18–20, a single larger property like Dozzy 1865 or Dozzy 1701 usually works out more cost-effective and far more convenient than splitting across two smaller bookings."
        },
        {
            question: "7. What's the price difference between an 11-hour and 22-hour stay in Moinabad?",
            answer: "It varies by property; some, like Dozzy 1473, charge the same rate for both slots, while others add ₹1000–₹2000 for the overnight option, so it's worth comparing before booking."
        },
        {
            question: "8. Are there budget options in Moinabad specifically for small groups of 6?",
            answer: "Yes, Dozzy 1699 and Dozzy 1848 are both built for groups of 6, priced from ₹5000 to ₹6000, making them ideal for a tight-knit gathering."
        },
        {
            question: "9. How do I decide between the many Moinabad listings without getting overwhelmed?",
            answer: "Start by fixing your guest count and budget first, then use Dozzy's filters to narrow down the eighteen listed properties to just a handful worth comparing directly."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800 ">
            {/* SEO Head Header */}
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>Best Farmhouses in Moinabad with Private Pool | Dozzy</title>
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Looking for the best farmhouse in Moinabad with private pool? Discover cheap and affordable farmhouses in Moinabad under ₹5000 with lawns, pools, and verified Dozzy listings." />
                <meta property="og:title" content="Best Farmhouses in Moinabad with Private Pool | Dozzy" />
                <meta property="og:description" content="Looking for the best farmhouse in Moinabad with private pool? Discover cheap and affordable farmhouses in Moinabad under ₹5000 with lawns, pools, and verified Dozzy listings." />
                <link rel="canonical" href={canonicalUrl} />
            </Head>
            
            {/* Header Hero */}
            <header className="bg-[#556ee6] text-white py-12 px-6 shadow-md">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Best Farmhouses in Moinabad with Private Pool
                    </h1>
                    <p className="text-emerald-100 text-center text-md md:text-lg">
                        There's a reason Moinabad keeps coming up whenever someone in Hyderabad mentions "Let's book a farmhouse this weekend." Looking for the best farmhouse in Moinabad where you can host parties, relax with friends, or enjoy a peaceful family day? Dozzy makes it simple to find cheap and affordable farmhouses in Moinabad under ₹5000 that come with pools, lawns, and everything you need for a private getaway.
                    </p>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
                
                {/* Hero Banner Image */}
                <div className='rounded-4xl bg-red-30 h-full w-full'>
                    <Image
                        src={'/hyddozzynew/Moinabad.webp'}
                        height={2000}
                        width={2000}
                        className='rounded-xl object-cover w-full'
                        alt="Best private farmhouse for rent in Moinabad, Hyderabad, featuring private swimming pool, wide green lawns, BBQ setups, box cricket areas, and party spaces with transparent Dozzy listings."
                        loading='lazy'
                    />
                </div>

                {/* Section: Overview intro */}
                <section className="bg-[#556ee6]/20 rounded-xl p-6 space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                        What sets Moinabad apart isn't just the pricing; it's the sheer range of options. With eighteen distinct properties listed on Dozzy alone, it's arguably the single best-stocked farmhouse belt around Hyderabad, covering everything from a tight, budget six-person stay to a full 20-guest villa, all within the same easily reachable stretch outside the city.
                    </p>
                </section>

                {/* Section: Why Choose a Farmhouse in Moinabad */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Why Choose a Farmhouse in Moinabad?
                    </h2>
                    <p className="leading-relaxed text-gray-700">
                        A farmhouse in Moinabad feels like a quick little escape from Hyderabad. It is close enough to reach in under an hour, yet the wide green fields and calm surroundings make you feel far away from the city rush. That's why Moinabad has become one of the best farmhouse rental spots near Hyderabad.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        Whether you want to celebrate a birthday by the pool, gather the whole family for lawn games and a bonfire, plan a weekend trip with friends for under ₹10,000, or just enjoy a private get-together, Moinabad has the right vibe for it all.
                    </p>
                    <p className="leading-relaxed text-gray-700">
                        What often gets overlooked is just how much this range matters in practice. A group of six friends on a tight budget and a family of twenty planning a milestone celebration rarely have the same needs – yet both can find a genuinely well-matched property here rather than overpaying for space they don't need or squeezing into something too small.
                    </p>
                </section>

                {/* Section: Pricing Table */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Best Farmhouses in Moinabad for Rent
                    </h2>
                    <p className="text-gray-600 text-sm">
                        The below table contains farmhouses in Moinabad under 10000 and above in price:
                    </p>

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
                        The table shows that higher bedroom counts don't always mean higher prices. For example, Dozzy 1701 offers 4 bedrooms for up to 20 guests starting at ₹8,000, matching the starting price of some smaller properties. Meanwhile, Dozzy 1699 starts at ₹5,000, making it an excellent budget-friendly choice for small groups seeking a private pool and lawn experience.
                    </p>
                </section>

                {/* Section: Why Trust Dozzy */}
                <section className="bg-white p-6 rounded-xl border border-gray-200 space-y-4">
                    <h2 className="text-xl font-bold text-gray-900">
                        Why Trust Dozzy Farmhouses in Moinabad?
                    </h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 pl-2">
                        {trustPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                    <p className="leading-relaxed text-gray-700 mt-2">
                        With eighteen properties to choose from, filtering matters more here than almost anywhere else on Dozzy; without it, comparing pricing and capacity across that many listings could get overwhelming fast. That's exactly why the filter options for price, amenities, and event type carry real weight for Moinabad specifically.
                    </p>
                </section>

                {/* Section: FAQs */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#556ee6] pl-3">
                        Frequently Asked Questions on Farmhouses near Moinabad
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
                        If you're planning a family outing, birthday party, or friends' getaway, Moinabad is a great choice. With Dozzy, you can book verified, affordable farmhouses under ₹10,000, offering flexible stay durations, private pools, box cricket, quality sound systems, and alcohol-friendly options at select properties.
                    </p>
                    <p className="text-emerald-100 max-w-2xl mx-auto text-xs md:text-sm leading-relaxed">
                        With eighteen properties to choose from, more than almost any other location on the platform, Moinabad genuinely has something for nearly every budget and group size. We make sure your farmhouse booking is simple, budget-friendly, and stress-free.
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
        ? `https://www.dozzy.in/farmhouse-rentals-in-and-around-moinabad`
        : `https://www.dozzy.com/farmhouse-rentals-in-and-around-moinabad`;

    return {
        props: {
            canonicalUrl: canonicalUrl,
        }
    };
}