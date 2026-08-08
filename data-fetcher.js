const fs = require('fs');
const fetch = require('node-fetch');

const channelFilePath = 'data/channels.json';

async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.text();
        return parseData(data);
    } catch (error) {
        console.error('Failed to fetch data:', error);
        throw error;
    }
}

function parseData(data) {
    let channels = [];

    if (data.startsWith('#EXTM3U')) {
        channels = parseM3U(data);
    } else if (data.trim().startsWith('{') || data.trim().startsWith('[')) {
        channels = parseJSON(data);
    } else {
        channels = parseTXT(data);
    }

    return deduplicateChannels(channels);
}

function parseM3U(data) {
    // Implement M3U parsing logic
    // Extract channels' name, logo, category, and URL
    return channels;
}

function parseJSON(data) {
    const jsonData = JSON.parse(data);
    return jsonData.channels.map(channel => ({
        name: channel.name,
        logo: channel.logo,
        category: channel.category,
        url: channel.url
    }));
}

function parseTXT(data) {
    // Implement TXT parsing logic
    // Extract channels' name and URL
    return channels;
}

function deduplicateChannels(channels) {
    const uniqueChannels = new Map();
    channels.forEach(channel => {
        uniqueChannels.set(channel.url, channel);
    });
    return Array.from(uniqueChannels.values());
}

async function saveChannels(channels) {
    try {
        fs.writeFileSync(channelFilePath, JSON.stringify(channels, null, 2));
        console.log('Channels saved successfully!');
    } catch (error) {
        console.error('Error saving channels:', error);
    }
}

(async function () {
    const urls = ['url1.m3u', 'url2.json', 'url3.txt']; // Replace with actual URLs
    for (const url of urls) {
        try {
            const channels = await fetchData(url);
            await saveChannels(channels);
        } catch (error) {
            console.warn('Retrying fetching data from:', url);
        }
    }
})();