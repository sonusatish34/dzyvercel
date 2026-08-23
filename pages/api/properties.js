import { decryptFernetData } from '@/utils/crypto';

export default async function handler(req, res) {
  const { property_region } = req.query;

  if (!property_region) {
    return res.status(400).json({ error: 'property_region query parameter is required' });
  }

  const SECRET_KEY = process.env.DOZZY_SECRET_KEY;
  if (!SECRET_KEY) {
    return res.status(500).json({ error: 'Missing DOZZY_SECRET_KEY in server environment' });
  }

  const region = encodeURIComponent(property_region);
  const apiUrl = `https://api.dozzy.com/site/properties?property_region=${region}`;

  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
      redirect: 'follow',
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(response.status).json({
        error: `External API request failed with status ${response.status}`,
        body: text,
      });
    }

    const result = await response.json();
    if (!result || !result.data) {
      return res.status(502).json({ error: "External API response is missing the 'data' field" });
    }

    const encryptedData =
      typeof result.data === 'string'
        ? result.data.replace(/['"]+/g, '').trim()
        : null;

    if (!encryptedData) {
      return res.status(502).json({ error: 'Invalid encrypted API data' });
    }

    const decryptedData = decryptFernetData(encryptedData, SECRET_KEY);
    if (!decryptedData || !Array.isArray(decryptedData)) {
      return res.status(502).json({ error: 'Decryption failed or returned invalid data' });
    }

    return res.status(200).json({ data: decryptedData });
  } catch (error) {
    console.error('API proxy error:', error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
