let map;
let marker;

const customIcon = L.icon({
    iconUrl: 'images/icon-location.svg',
    iconSize: [32, 42],
    iconAnchor: [16, 32]
});

const apiKey = 'at_lE2ceECU4wEklf4MzrS01lgmhQ6rD';

async function getIPData(userInput = '') {
    const trimmedInput = userInput.trim();
    const params = new URLSearchParams({ apiKey });

    if (trimmedInput) {
        const isIpAddress = /^[\dA-Fa-f:.]+$/.test(trimmedInput);
        params.set(isIpAddress ? 'ipAddress' : 'domain', trimmedInput);
    }

    const url = `https://geo.ipify.org/api/v2/country,city?${params.toString()}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.code) {
            throw new Error(data.messages || 'Unable to fetch IP data.');
        }

        document.getElementById('ip-display').innerText = data.ip;
        document.getElementById('location-display').innerText = `${data.location.city}, ${data.location.region}`;
        document.getElementById('timezone-display').innerText = `UTC ${data.location.timezone}`;
        document.getElementById('isp-display').innerText = data.isp;

        const { lat, lng } = data.location;
        renderMap(lat, lng);
    }
    catch (error) {
        console.error('Error fetching IP data:', error);
        alert('Could not find that IP or Domain. Check your input!');
    }
}

//Map renderer

function renderMap(lat, lng){
    if(!map){
        map = L.map('map').setView([lat, lng], 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: 'OpenStreetMap'}).addTo(map);

        marker = L.marker([lat, lng], {icon: customIcon}).addTo(map);
    }

    else
    {
        map.flyTo([lat, lng], 13);
        marker.setLatLng([lat, lng]);
    }
}

const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('ip-input');

searchBtn.addEventListener('click', () => {
    if (searchInput.value.trim() !== '') {
        getIPData(searchInput.value);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter'){
        getIPData(searchInput.value);
    }
});

window.addEventListener('load', () => getIPData());
