export default function handler(req, res) {
  res.setHeader("Content-Type", "text/plain");

  res.send(`
User-agent: *
Allow: /

Disallow: /admin
Disallow: /private
Disallow: /api

Sitemap: https://www.dozzy.com/sitemap.xml
  `);
}
