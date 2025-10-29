require('dotenv').config();
const axios = require('axios');
const LODGIFY_API_KEY = "58wPWFIbuKOomWZu9gsZYavDHeyxP7Cvpf6iP4yAGafkbIhhqVemG7LWgXhnOKhF";

const BASE_URL = "https://api.lodgify.com/v1";
const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        "X-ApiKey": LODGIFY_API_KEY,
        "Content-Type": "application/json",
        "Accept": "application/json"
    },
    timeout: 10000  
});

async function getProperties() {
    try {
        const resp = await apiClient.get("/properties");
        return resp.data;
    } catch (err) {
        console.error("Error fetching properties:", err.response?.status, err.response?.data);
        throw err;
    }
}
(async () => {
    try {
        const props = await getProperties();
        console.log("Properties:", JSON.stringify(props, null, 2));
    } catch (err) {
        console.error("Error fetching properties:", err);
    }
})();