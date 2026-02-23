const axios = require('axios');
const cheerio = require('cheerio');

const scrapePropertyData = async(url) => {
    try {
        const { data } = await axios.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'
            },
            timeout: 15000
        });

        const $ = cheerio.load(data);
        const result = { url, title: '', price: '', address: '', description: '', images: [], details: {} };

        // Generic OG / meta tags — works on most listing sites
        result.title = $('meta[property="og:title"]').attr('content') || $('h1').first().text().trim();
        result.description = $('meta[property="og:description"]').attr('content') || $('meta[name="description"]').attr('content') || '';
        $('meta[property="og:image"]').each((i, el) => result.images.push($(el).attr('content')));

        // Price detection
        const bodyText = $('body').text();
        const priceMatch = bodyText.match(/\$[\d,]+(?:\s*(?:Million|K))?/i);
        if (priceMatch) result.price = priceMatch[0];

        // Address
        const addrEl = $('.property-address, .address, [class*="address"]').first();
        if (addrEl.length) result.address = addrEl.text().trim();

        // Generic detail rows
        $('[class*="detail"], [class*="spec"], [class*="feature"], [class*="stat"]').each((i, el) => {
            const label = $(el).find('[class*="label"], [class*="title"], strong').first().text().trim();
            const value = $(el).find('[class*="value"], span').last().text().trim();
            if (label && value && label !== value) result.details[label] = value;
        });

        return result;
    } catch (error) {
        console.error('Scraper error:', error.message);
        throw new Error('Failed to scrape property data: ' + error.message);
    }
};

module.exports = { scrapePropertyData };