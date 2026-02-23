const axios = require('axios');

const API_URL = process.env.CAMPAIGN_CORE_API_URL;
const API_KEY = process.env.CAMPAIGN_CORE_API_KEY;

const headers = {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json'
};

const campaignCoreService = {
    addSubscriber: async(email, phone = null, smsOptIn = false) => {
        try {
            const payload = { email };
            if (phone) payload.phone = phone;
            if (smsOptIn) payload.sms_opt_in = true;
            const response = await axios.post(`${API_URL}/subscribers`, payload, { headers });
            return response.data;
        } catch (error) {
            console.error('CampaignCore addSubscriber error:', (error.response && error.response.data) || error.message);
            throw new Error('CampaignCore: Failed to add subscriber');
        }
    },

    getSubscriber: async(email) => {
        try {
            const response = await axios.get(`${API_URL}/subscribers`, { params: { email }, headers });
            return response.data;
        } catch (error) {
            console.error('CampaignCore getSubscriber error:', error.message);
            throw new Error('CampaignCore: Failed to get subscriber');
        }
    }
};

module.exports = campaignCoreService;