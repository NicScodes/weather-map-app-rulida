const weatherApiKey = '931f1965dee0af75619736abde6fc824';
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const errorField = document.getElementById('errorField');

let map;
let marker;

// Initialize Google Map at a default location (e.g., center of the world)
function initMap(lat = 0, lng = 0) {
    const coords = { lat: lat, lng: lng };
    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 10,
        center: coords,
    });
    marker = new google.maps.Marker({
        position: coords,
        map: map,
    });
}

// Initial map load
window.onload = () => initMap(7.07, 125.61); // Defaults to Davao coords

async function fetchWeather() {
    const city = cityInput.value.trim();
    errorField.textContent = ""; // Clear previous errors

    if (!city) {
        errorField.textContent = "Please enter a city name.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weatherApiKey}&units=metric`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error("City not found. Please try again.");
        }

        const data = await response.json();

        // Update UI
        document.getElementById('cityName').textContent = `City: ${data.name}`;
        document.getElementById('temp').textContent = `Temperature: ${data.main.temp}°C`;
        document.getElementById('desc').textContent = `Description: ${data.weather[0].description}`;

        // Update Map using coordinates from API
        const lat = data.coord.lat;
        const lon = data.coord.lon;
        updateMap(lat, lon);

    } catch (error) {
        errorField.textContent = error.message;
    }
}

function updateMap(lat, lng) {
    const newPos = { lat: lat, lng: lng };
    map.setCenter(newPos);
    marker.setPosition(newPos);
}

searchBtn.addEventListener('click', fetchWeather);

// Allow pressing "Enter" key to search
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather();
});