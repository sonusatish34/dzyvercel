import React from 'react'
import FHLPage from './components/FarmProductLPage/FHLPage'
import Head from 'next/head';
import { decryptFernetData } from '@/utils/crypto';
function exploreallfarmhouses({ canonicalUrl, filteredFHS }) {

  return (
    <div className='pb-6'>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Unlimited Guests - Dozzy Farmhouse Rentals</title>
        <meta name="description" content="Enjoy the great outdoors with Unlimited Guests, and luxurious farmhouse rentals. Perfect for relaxation, parties, and weddings. Book now and enjoy your privacy in nature's luxury." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Unlimited Guests - Dozzy Farmhouse Rentals" />
        <meta property="og:description" content="Enjoy the great outdoors with Unlimited Guests, and luxurious farmhouse rentals. Perfect for relaxation, parties, and weddings. Book now and enjoy your privacy in nature's luxury. " />
        <link rel="canonical" href={canonicalUrl} />
      </Head>
      <FHLPage place={'hyderabad'} count='all' FHList={filteredFHS} />
    </div>
  )
}

export default exploreallfarmhouses;
export async function getServerSideProps({ req }) {
  const host = req.headers.host;

  const canonicalUrl = host.includes(".in")
    ? "https://www.dozzy.in"
    : "https://www.dozzy.com";

  const SECRET_KEY = process.env.DOZZY_SECRET_KEY;

  // Keyword lists ─ same as before
  const moinbadlistkey = [
    "popular-farm-house-moinabad", "farm-house-for-rent-at-moinabad",
    "moinabad-farm-house-price-list", "hyderabad-moinabad-farmhouse",
    "farm-house-moinabad", "farmhouse-in-moinabad"
  ];

  const farmhouseKeywords = [
    "cheap-farmhouse-for-rent-in-hyderabad", "farm-stay", "hillview-farmstay", "farm-cottages",
    "farmhouse-in-hyderabad", "farm-accommodation", "farmhouse-with-pool",
    "cheap-farm-house-for-rent", "farmhouse-for-rent-in-hyderabad", "luxury-farm-stay",
    "family-farm-stay", "pet-friendly-farm-stays", "farm-stay-hyderabad",
    "farm-stays-around-hyderabad", "farm-house-swimming-pool", "farmhouse-for-lease",
    "farmhouse-for-daily-rent", "rural-farm-houses-for-rent", "3-bedroom-farm-house-for-rent",
    "farm-stays-in-hyderabad", "farm-stays-near-me", "farm-house-for-rent-in-hyderabad",
    "farm-house-for-parties", "modern-farmhouse-pool", "farm-house-to-rent-near-me",
    "2-bedroom-farm-house-for-rent", "farm-house-near-me-for-rent", "farm-house-for-hire",
    "farm-house-for-one-day-rent", "farm-house-for-rent-for-a-day",
    "farmhouse-with-swimming-pool-near-me", "farmhouse-for-couples",
    "farmhouse-with-swimming-pool-for-rent", "farm-house-for-daily-rent",
    "farm-house-for-event", "swimming-pool-farm-house", "pool-farm-house",
    "entire-farm-house-for-rent", "best-farmhouse-with-pool", "farmstays-in-hyderabad",
    "farmhouse-with-big-swimming-pool", "farmstays-near-hyderabad",
    "small-farmhouse-with-pool", "small-farm-house-with-swimming-pool",
    "farmhouse-vacation-rental-near-me", "best-private-places-for-lovers-in-hyderabad",
    "farm-house-for-functions", "near-farm-house-with-swimming-pool",
    "farmhouse-for-night-stay-in-hyderabad", "private-farm-house-for-rent-in-hyderabad",
    "farm-house-for-haldi", "farm-house-for-haldi-function", "hideout-farmstay-hyderabad-price"
  ];

  try {
    // 1. SECRET KEY validation
    if (!SECRET_KEY) {
      throw new Error("Missing DOZZY_SECRET_KEY environment variable");
    }

    // 2. API call
    const response = await fetch(
      "https://api.dozzy.com/site/properties?property_region=Hyderabad",
      { method: "GET", redirect: "follow" }
    );

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const result = await response.json();

    // 3. Validate the data field
    if (!result || !result.data) {
      throw new Error("API response missing 'data' field");
    }

    // 4. Ensure .replace() doesn't crash
    const encryptedString =
      typeof result.data === "string"
        ? result.data.replace(/['"]+/g, "").trim()
        : null;

    if (!encryptedString) {
      throw new Error("Invalid or non-string encrypted API data");
    }

    // 5. Decrypt safely
    const decryptedData = decryptFernetData(encryptedString, SECRET_KEY);

    if (!decryptedData || !Array.isArray(decryptedData)) {
      throw new Error("Decryption failed or returned invalid data");
    }

    // 6. Map data safely
    const filteredFHS = decryptedData.map((car) => {
      const isMoinabad = car.area_name?.toLowerCase() === "moinabad";
      const keys = isMoinabad ? moinbadlistkey : farmhouseKeywords;
      const keyword = keys[Math.floor(Math.random() * keys.length)];

      return {
        property_price: car.property_price,
        no_of_bedrooms: car.no_of_bedrooms,
        customer_night_prices: car.customer_night_prices,
        images:
          car?.duplicate_farmhouse_front_view ||
          car?.farmhouse_front_view ||
          null,
        link: `/${keyword}-${car.property_id}`,
        area_name: car.area_name,
        property_name: `Dozzy ${car.property_id}`,
      };
    });

    // 7. Filter for Moinabad
    const onlymoin = filteredFHS.filter(
      (item) => item.area_name?.toLowerCase() === "moinabad"
    );

    return {
      props: {
        canonicalUrl,
        filteredFHS,
        onlymoin,
      },
    };
  } catch (error) {
    console.error("Error in getServerSideProps:", error.message);

    return {
      props: {
        canonicalUrl,
        filteredFHS: [],
        onlymoin: [],
      },
    };
  }
}

