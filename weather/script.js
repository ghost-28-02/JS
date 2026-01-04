// API Configuration
const API_KEY = "4bf7653aa7cae07f7f45e424123d0033";
const BASE_URL = "https://api.openweathermap.org/data/3.0/onecall";

// DOM Elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('error-message');

// Weather display elements
const cityName = document.getElementById('city-name');
const country = document.getElementById('country');
const currentTemp = document.getElementById('current-temp');
const weatherDesc = document.getElementById('weather-desc');
const weatherIcon = document.getElementById('weather-icon');
const feelsLike = document.getElementById('feels-like');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const visibility = document.getElementById('visibility');
const forecastContainer = document.getElementById('forecast-container');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Try to get user's location first
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                getWeatherByCoords(latitude, longitude);
            },
            (err) => {
                console.log('Geolocation error:', err);
                // Default to a city if geolocation fails
                getWeatherByCity('London');
            }
        );
    } else {
        // Fallback to default city
        getWeatherByCity('London');
    }
});

// Search handler
async function handleSearch() {
    const city = searchInput.value.trim();
    if (!city) return;
    
    showLoading();
    try {
        await getWeatherByCity(city);
        searchInput.value = '';
    } catch (err) {
        showError('City not found. Please try again.');
    }
}

// Get weather by city name
async function getWeatherByCity(city) {
    try {
        // First get coordinates for the city
        const coordsResponse = await fetch(
            `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
        );
        
        if (!coordsResponse.ok) {
            throw new Error('Failed to get city coordinates');
        }
        
        const coordsData = await coordsResponse.json();
        
        if (!coordsData.length) {
            throw new Error('City not found');
        }
        
        const { lat, lon, name, country: countryName } = coordsData[0];
        
        // Get weather data using coordinates
        await getWeatherByCoords(lat, lon, name, countryName);
        
    } catch (err) {
        console.error('Error getting weather by city:', err);
        throw err;
    }
}

// Get weather by coordinates
async function getWeatherByCoords(lat, lon, cityName = null, countryName = null) {
    try {
        const response = await fetch(
            `${BASE_URL}?lat=${lat}&lon=${lon}&exclude=minutely&appid=${API_KEY}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }
        
        const data = await response.json();
        
        // Update UI with weather data
        updateCurrentWeather(data, cityName, countryName);
        updateWeatherDetails(data);
        updateForecast(data.daily);
        
        hideLoading();
        hideError();
        
    } catch (err) {
        console.error('Error getting weather by coordinates:', err);
        showError('Failed to load weather data. Please try again.');
        hideLoading();
    }
}

// Update current weather display
function updateCurrentWeather(data, cityName, countryName) {
    const current = data.current;
    
    // Update city and country
    if (cityName) cityName.textContent = cityName;
    if (countryName) country.textContent = countryName;
    
    // Update temperature
    currentTemp.textContent = Math.round(current.temp);
    
    // Update weather description
    weatherDesc.textContent = current.weather[0].description;
    
    // Update weather icon
    updateWeatherIcon(current.weather[0].main, current.weather[0].id);
}

// Update weather details
function updateWeatherDetails(data) {
    const current = data.current;
    
    feelsLike.textContent = `${Math.round(current.feels_like)}°C`;
    humidity.textContent = `${current.humidity}%`;
    windSpeed.textContent = `${current.wind_speed} m/s`;
    visibility.textContent = `${(current.visibility / 1000).toFixed(1)} km`;
}

// Update forecast display
function updateForecast(dailyData) {
    forecastContainer.innerHTML = '';
    
    // Skip today (index 0) and show next 5 days
    for (let i = 1; i <= 5; i++) {
        const day = dailyData[i];
        const date = new Date(day.dt * 1000);
        
        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';
        
        forecastCard.innerHTML = `
            <div class="forecast-date">${formatDate(date)}</div>
            <div class="forecast-icon">${getWeatherIcon(day.weather[0].main, day.weather[0].id)}</div>
            <div class="forecast-temp">${Math.round(day.temp.day)}°C</div>
            <div class="forecast-desc">${day.weather[0].description}</div>
        `;
        
        forecastContainer.appendChild(forecastCard);
    }
}

// Update weather icon based on weather condition
function updateWeatherIcon(weatherMain, weatherId) {
    const icon = getWeatherIcon(weatherMain, weatherId);
    weatherIcon.className = icon;
}

// Get appropriate weather icon
function getWeatherIcon(weatherMain, weatherId) {
    // Weather condition codes: https://openweathermap.org/weather-conditions
    if (weatherId >= 200 && weatherId < 300) return 'fas fa-bolt';
    if (weatherId >= 300 && weatherId < 400) return 'fas fa-cloud-rain';
    if (weatherId >= 500 && weatherId < 600) return 'fas fa-cloud-showers-heavy';
    if (weatherId >= 600 && weatherId < 700) return 'fas fa-snowflake';
    if (weatherId >= 700 && weatherId < 800) return 'fas fa-smog';
    if (weatherId === 800) return 'fas fa-sun';
    if (weatherId >= 801 && weatherId < 900) return 'fas fa-cloud';
    
    // Fallback based on main weather condition
    switch (weatherMain.toLowerCase()) {
        case 'clear': return 'fas fa-sun';
        case 'clouds': return 'fas fa-cloud';
        case 'rain': return 'fas fa-cloud-rain';
        case 'snow': return 'fas fa-snowflake';
        case 'thunderstorm': return 'fas fa-bolt';
        case 'drizzle': return 'fas fa-cloud-rain';
        case 'mist':
        case 'smoke':
        case 'haze':
        case 'dust':
        case 'fog': return 'fas fa-smog';
        default: return 'fas fa-cloud';
    }
}

// Format date for forecast
function formatDate(date) {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Show/hide loading state
function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

// Show/hide error state
function showError(message) {
    errorMessage.textContent = message;
    error.style.display = 'block';
}

function hideError() {
    error.style.display = 'none';
}

// Add some visual feedback for search
searchInput.addEventListener('focus', () => {
    searchInput.style.transform = 'scale(1.02)';
});

searchInput.addEventListener('blur', () => {
    searchInput.style.transform = 'scale(1)';
});

// Add smooth animations for weather updates
function animateWeatherUpdate() {
    const elements = [cityName, currentTemp, weatherDesc, weatherIcon];
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.5s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 100);
    });
}

// Add this to the update functions for smooth transitions
document.addEventListener('DOMContentLoaded', () => {
    // Add CSS transitions
    const style = document.createElement('style');
    style.textContent = `
        .current-weather * {
            transition: all 0.5s ease;
        }
        .detail-item {
            transition: all 0.3s ease;
        }
        .forecast-card {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
});

