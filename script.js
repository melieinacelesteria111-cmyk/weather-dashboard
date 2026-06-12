// OpenWeatherMap API Configuration
const API_KEY = '87a1ff1a1f2e4f91f874520fc3fdb7e0'; // Get from https://openweathermap.org/api
const BASE_URL = 'https://api.openweathermap.org';

// DOM Elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const autocompleteList = document.getElementById('autocomplete-list');
const recentSearches = document.getElementById('recent-searches');
const themeToggle = document.getElementById('theme-toggle');
const locationBtn = document.getElementById('location-btn');
const currentContent = document.getElementById('current-content');
const loadingSpinner = document.getElementById('loading-spinner');
const errorModal = document.getElementById('error-modal');
const errorMessage = document.getElementById('error-message');

// State
let currentWeather = null;
let currentForecast = null;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let recentCities = JSON.parse(localStorage.getItem('recentCities')) || [];
let currentCity = localStorage.getItem('currentCity') || 'London';

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    loadRecentSearches();
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        showError('API Key Not Configured', 'Please set your OpenWeatherMap API key in script.js');
    } else {
        getWeatherByCity(currentCity);
    }
});

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});
searchInput.addEventListener('input', handleAutocomplete);
themeToggle.addEventListener('click', toggleTheme);
locationBtn.addEventListener('click', getLocationWeather);

// Search Handler
async function handleSearch() {
    const city = searchInput.value.trim();
    if (!city) return;
    
    await getWeatherByCity(city);
    searchInput.value = '';
    autocompleteList.classList.remove('show');
    addToRecentSearches(city);
}

// Autocomplete Handler
async function handleAutocomplete(e) {
    const query = e.target.value.trim();
    if (query.length < 2) {
        autocompleteList.classList.remove('show');
        return;
    }

    try {
        const response = await fetch(
            `${BASE_URL}/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
        );
        const cities = await response.json();
        
        displayAutocomplete(cities);
    } catch (error) {
        console.error('Autocomplete error:', error);
    }
}

// Display Autocomplete Results
function displayAutocomplete(cities) {
    autocompleteList.innerHTML = '';
    
    if (cities.length === 0) {
        autocompleteList.classList.remove('show');
        return;
    }

    cities.forEach(city => {
        const div = document.createElement('div');
        div.className = 'autocomplete-item';
        div.textContent = `${city.name}, ${city.country}`;
        div.addEventListener('click', () => {
            searchInput.value = city.name;
            getWeatherByCity(city.name);
            autocompleteList.classList.remove('show');
            addToRecentSearches(city.name);
        });
        autocompleteList.appendChild(div);
    });

    autocompleteList.classList.add('show');
}

// Get Weather by City Name
async function getWeatherByCity(city) {
    try {
        showLoading(true);
        
        const response = await fetch(
            `${BASE_URL}/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error('City not found');
        }

        const data = await response.json();
        currentWeather = data;
        currentCity = city;
        localStorage.setItem('currentCity', city);
        
        // Get 5-day forecast
        await get5DayForecast(data.coord.lat, data.coord.lon);
        
        // Get hourly forecast
        await getHourlyForecast(data.coord.lat, data.coord.lon);
        
        // Get UV Index
        await getUVIndex(data.coord.lat, data.coord.lon);
        
        displayCurrentWeather(data);
        showLoading(false);
    } catch (error) {
        showError('Search Error', error.message);
        showLoading(false);
    }
}

// Get Weather by Geolocation
async function getLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation Error', 'Geolocation is not supported by this browser.');
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            await getWeatherByCoords(latitude, longitude);
        },
        (error) => {
            showError('Geolocation Error', error.message);
        }
    );
}

// Get Weather by Coordinates
async function getWeatherByCoords(lat, lon) {
    try {
        showLoading(true);
        
        const response = await fetch(
            `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!response.ok) throw new Error('Unable to fetch weather');

        const data = await response.json();
        currentWeather = data;
        currentCity = data.name;
        localStorage.setItem('currentCity', data.name);
        
        await get5DayForecast(lat, lon);
        await getHourlyForecast(lat, lon);
        await getUVIndex(lat, lon);
        
        displayCurrentWeather(data);
        showLoading(false);
    } catch (error) {
        showError('Location Error', error.message);
        showLoading(false);
    }
}

// Get 5-Day Forecast
async function get5DayForecast(lat, lon) {
    try {
        const response = await fetch(
            `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!response.ok) throw new Error('Unable to fetch forecast');

        const data = await response.json();
        currentForecast = data;
        displayForecast(data);
    } catch (error) {
        console.error('Forecast error:', error);
    }
}

// Get Hourly Forecast
async function getHourlyForecast(lat, lon) {
    try {
        const response = await fetch(
            `${BASE_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&cnt=8&appid=${API_KEY}`
        );

        if (!response.ok) throw new Error('Unable to fetch hourly forecast');

        const data = await response.json();
        displayHourlyForecast(data.list);
    } catch (error) {
        console.error('Hourly forecast error:', error);
    }
}

// Get UV Index
async function getUVIndex(lat, lon) {
    try {
        const response = await fetch(
            `${BASE_URL}/data/2.5/uvi?lat=${lat}&lon=${lon}&appid=${API_KEY}`
        );

        if (!response.ok) throw new Error('Unable to fetch UV index');

        const data = await response.json();
        if (currentWeather) {
            currentWeather.uvi = data.value;
        }
    } catch (error) {
        console.error('UV index error:', error);
    }
}

// Display Current Weather
function displayCurrentWeather(data) {
    if (!data) return;

    const {
        name,
        sys,
        main,
        weather,
        wind,
        clouds,
        visibility,
        dt
    } = data;

    // City and Date
    document.getElementById('city-name').textContent = `${name}, ${sys.country}`;
    document.getElementById('current-date').textContent = new Date(dt * 1000).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Temperature and Description
    document.getElementById('current-temp').textContent = Math.round(main.temp);
    document.getElementById('weather-desc').textContent = weather[0].main;
    document.getElementById('feels-like').textContent = `Feels like ${Math.round(main.feels_like)}°C`;

    // Weather Icon
    const iconCode = weather[0].icon;
    const iconElement = document.getElementById('weather-icon');
    iconElement.textContent = getWeatherEmoji(iconCode);

    // Details
    document.getElementById('humidity').textContent = `${main.humidity}%`;
    document.getElementById('wind-speed').textContent = `${wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${main.pressure} hPa`;
    document.getElementById('visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;
    document.getElementById('cloudiness').textContent = `${clouds.all}%`;
    
    if (data.uvi) {
        document.getElementById('uv-index').textContent = data.uvi.toFixed(1);
    }

    // Update timestamp
    document.getElementById('last-updated').textContent = 
        `Last updated: ${new Date().toLocaleTimeString()}`;

    currentContent.style.display = 'block';
}

// Display 5-Day Forecast
function displayForecast(data) {
    const forecastContainer = document.getElementById('forecast-container');
    forecastContainer.innerHTML = '';

    // Group by day
    const dailyForecasts = {};
    data.list.forEach(item => {
        const date = new Date(item.dt * 1000).toLocaleDateString();
        if (!dailyForecasts[date]) {
            dailyForecasts[date] = item;
        }
    });

    Object.values(dailyForecasts).slice(0, 5).forEach(item => {
        const date = new Date(item.dt * 1000);
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="date">${date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</div>
            <div class="icon">${getWeatherEmoji(item.weather[0].icon)}</div>
            <div class="temp-range">
                <span class="high-temp">${Math.round(item.main.temp_max)}°</span>
                <span class="low-temp">${Math.round(item.main.temp_min)}°</span>
            </div>
            <div class="description">${item.weather[0].main}</div>
        `;
        forecastContainer.appendChild(card);
    });
}

// Display Hourly Forecast
function displayHourlyForecast(hourlyData) {
    const hourlyForecast = document.getElementById('hourly-forecast');
    hourlyForecast.innerHTML = '';

    hourlyData.forEach(item => {
        const time = new Date(item.dt * 1000);
        const hour = time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        const div = document.createElement('div');
        div.className = 'hourly-item';
        div.innerHTML = `
            <div class="time">${hour}</div>
            <div class="icon">${getWeatherEmoji(item.weather[0].icon)}</div>
            <div class="temp">${Math.round(item.main.temp)}°C</div>
        `;
        hourlyForecast.appendChild(div);
    });
}

// Get Weather Emoji
function getWeatherEmoji(iconCode) {
    const emojiMap = {
        '01d': '☀️', '01n': '🌙',
        '02d': '⛅', '02n': '☁️',
        '03d': '☁️', '03n': '☁️',
        '04d': '☁️', '04n': '☁️',
        '09d': '🌧️', '09n': '🌧️',
        '10d': '🌧️', '10n': '🌧️',
        '11d': '⛈️', '11n': '⛈️',
        '13d': '❄️', '13n': '❄️',
        '50d': '🌫️', '50n': '🌫️'
    };
    return emojiMap[iconCode] || '🌤️';
}

// Theme Toggle
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Recent Searches
function addToRecentSearches(city) {
    if (!recentCities.includes(city)) {
        recentCities.unshift(city);
        if (recentCities.length > 5) recentCities.pop();
        localStorage.setItem('recentCities', JSON.stringify(recentCities));
        loadRecentSearches();
    }
}

function loadRecentSearches() {
    recentSearches.innerHTML = '';
    recentCities.forEach(city => {
        const tag = document.createElement('span');
        tag.className = 'recent-tag';
        tag.textContent = city;
        tag.addEventListener('click', () => getWeatherByCity(city));
        recentSearches.appendChild(tag);
    });
}

// Favorites
function addToFavorites(city) {
    if (!favorites.includes(city)) {
        favorites.push(city);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        displayFavorites();
    }
}

function removeFromFavorites(city) {
    favorites = favorites.filter(fav => fav !== city);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    displayFavorites();
}

async function displayFavorites() {
    const container = document.getElementById('favorites-container');
    container.innerHTML = '';

    if (favorites.length === 0) {
        container.innerHTML = '<div class="empty-favorites">No favorite locations yet. Add one by clicking the heart icon!</div>';
        return;
    }

    for (const city of favorites) {
        try {
            const response = await fetch(
                `${BASE_URL}/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
            );
            const data = await response.json();

            const card = document.createElement('div');
            card.className = 'favorite-card';
            card.innerHTML = `
                <button class="remove-btn" onclick="removeFromFavorites('${city}')">
                    <i class="fas fa-times"></i>
                </button>
                <div class="name">${data.name}</div>
                <div class="icon">${getWeatherEmoji(data.weather[0].icon)}</div>
                <div class="temp">${Math.round(data.main.temp)}°C</div>
            `;
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.remove-btn')) {
                    getWeatherByCity(city);
                }
            });
            container.appendChild(card);
        } catch (error) {
            console.error(`Error loading favorite ${city}:`, error);
        }
    }
}

// Error Handling
function showError(title, message) {
    document.querySelector('.modal-content h2').textContent = title;
    errorMessage.textContent = message;
    errorModal.classList.add('show');
}

function closeModal() {
    errorModal.classList.remove('show');
}

document.querySelector('.close-modal').addEventListener('click', closeModal);
errorModal.addEventListener('click', (e) => {
    if (e.target === errorModal) closeModal();
});

// Loading State
function showLoading(isLoading) {
    if (isLoading) {
        loadingSpinner.style.display = 'flex';
        currentContent.style.display = 'none';
    } else {
        loadingSpinner.style.display = 'none';
        currentContent.style.display = 'block';
    }
}

// Initial display
displayFavorites();
