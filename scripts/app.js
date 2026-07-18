/**
 * @file app.js
 * Dynamic Personal Dashboard for Advanced Local Weather and strict Currency Exchange UI.
 * Fulfills module requirements: Async/Await, Array methods (map), DOM manipulation, and >100 LOC.
 */

// --- GLOBAL VARIABLES & ENDPOINTS ---
// Ciudad Juárez coordinates with current conditions and  daily forecast
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=31.73&longitude=-106.48&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=America%2FDenver&forecast_days=12';
const CURRENCY_API_URL = 'https://open.er-api.com/v6/latest/USD';

let currentExchangeRate = 0; // Will store the USD to MXN rate globally

// --- FETCHING DATA (ASYNC/AWAIT & PROMISES) ---

/**
 * Performs a fetch request with recursive retries upon failure.
 * @param {string} url - The API endpoint URL.
 * @param {number} retries - The number of remaining retry attempts.
 * @returns {Promise<Object>} A promise that resolves to the parsed JSON data.
 */
async function fetchWithRetry(url, retries = 3) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('API fetching failed.');
        return await response.json();
    } catch (error) {
        if (retries > 0) {
            console.warn(`Connection failed. Retrying... ${retries} attempts remaining.`);
            // Recursion occurs here:
            return await fetchWithRetry(url, retries - 1); 
        }
        throw error;
    }
}

/**
 * Fetches the current weather and daily forecast from the Open-Meteo API.
 * @returns {Promise<Object|null>} A promise that resolves to the weather data object.
 */
async function fetchWeather() {
    try {
        const data = await fetchWithRetry(WEATHER_API_URL);
        return data;
    } catch (error) {
        displayError('weather-error', error.message);
        return null;
    }
}

/**
 * Fetches the latest currency exchange rates based on USD.
 * @returns {Promise<Object|null>} A promise that resolves to the currency data object.
 */
async function fetchCurrency() {
    try {
        const data = await fetchWithRetry(CURRENCY_API_URL);
        return data;
    } catch (error) {
        displayError('currency-error', error.message);
        return null;
    }
}

// --- DATA PROCESSING & UTILITIES ---

/**
 * Translates WMO weather codes into readable string descriptions.
 * @param {number} code - The WMO weather code from the API.
 * @returns {string} The weather description.
 */
function getWeatherDescription(code) {
    const weatherCodes = {
        0: 'Sunny',
        1: 'Mainly Clear',
        2: 'Partly Cloudy',
        3: 'Overcast',
        45: 'Fog',
        51: 'Light Drizzle',
        61: 'Slight Rain',
        65: 'Heavy Rain',
        71: 'Slight Snow',
        95: 'Thunderstorm'
    };
    return weatherCodes[code] || 'Unknown';
}

/**
 * Formats a date string into a readable weekday name.
 * @param {string} dateString - The date string from the API (YYYY-MM-DD).
 * @returns {string} The shortened weekday name (e.g., 'Mon', 'Tue').
 */
function formatDay(dateString) {
    const date = new Date(dateString + 'T12:00:00'); // Force noon to avoid timezone shift
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Intl.DateTimeFormat('en-US', options).format(date);
}

// --- DOM MANIPULATION ---

/**
 * Renders the advanced weather information into the DOM including current stats and a forecast array mapping.
 * @param {Object} weatherData - The full weather data object from the API.
 */
function renderWeather(weatherData) {
    const container = document.getElementById('weather-container');
    if (!weatherData) return;

    const current = weatherData.current;
    const currentYear = new Date().getFullYear();
    const daily = weatherData.daily;
    const condition = getWeatherDescription(current.weather_code);

    // Array Method: MAP - Used to generate HTML for the daily forecast
    const forecastHTML = daily.time.map((timeString, index) => {
        const dayInfo = formatDay(timeString);
        const maxT = Math.round(daily.temperature_2m_max[index]);
        const minT = Math.round(daily.temperature_2m_min[index]);
        // const rainProb = daily.precipitation_probability_max[index];
        const dayDesc = getWeatherDescription(daily.weather_code[index]);

        return `
            <div class="forecast-day">
                <strong>${dayInfo}</strong><br>
                ${dayDesc}<br>
                L:${minT}°C H:${maxT}°C<br>
                💧 ${daily.precipitation_probability_max[index]}%
            </div>
        `;
    }).join(''); // Joining the array of strings into a single HTML string

    container.innerHTML = `
        <h3>📍 Ciudad Juárez Weather - ${currentYear}</h3>
        <div class="current-weather">
            <p class="main-temp">Currently: <strong>${current.temperature_2m}°C</strong>, ${condition}</p>
            <p>💨 Wind: ${current.wind_speed_10m} km/h | Humidity: ${current.relative_humidity_2m}%</p>
        </div>
        <h4>Next Days Forecast:</h4>
        <div class="forecast-grid">
            ${forecastHTML}
        </div>
    `;
}

/**
 * Renders the exact UI layout from the provided image and initializes conversion logic.
 * @param {Object} currencyData - Object containing the exchange rates.
 */
function renderCurrency(currencyData) {
    const container = document.getElementById('currency-container');
    if (!currencyData || !currencyData.rates) return;

    // The API gives us how many MXN make 1 USD.
    const usdToMxnRate = currencyData.rates.MXN;
    currentExchangeRate = usdToMxnRate;
    
    // For the UI header, we calculate how many USD make 1 MXN
    const mxnToUsdRate = (1 / usdToMxnRate).toFixed(3);

    // Create the HTML mirroring the requested image structure perfectly
    container.innerHTML = `
        <div class="exchange-header">
            <p>1 Mexican Peso is equal to</p>
            <h2 id="exchange-rate-display">${mxnToUsdRate} US Dollar</h2>
            <p class="disclaimer">Data fetched from ExchangeRate-API</p>
        </div>
        <div class="converter-panel">
            <div class="input-group">
                <input type="number" id="mxn-input" value="${usdToMxnRate}">
                <div class="divider"></div>
                <select id="mxn-select"><option>MXN</option></select>
            </div>
            <div class="input-group">
                <input type="number" id="usd-input" value="1">
                <div class="divider"></div>
                <select id="usd-select"><option>USD</option></select>
            </div>
        </div>
    `;

    attachCurrencyListeners();
}

/**
 * Attaches real-time input event listeners to the currency inputs to calculate conversions bidirectionally.
 */
function attachCurrencyListeners() {
    const mxnInput = document.getElementById('mxn-input');
    const usdInput = document.getElementById('usd-input');

    // Listener for typing in the MXN box
    mxnInput.addEventListener('input', (e) => {
        const mxnValue = parseFloat(e.target.value);
        if (!isNaN(mxnValue)) {
            const result = mxnValue / currentExchangeRate;
            usdInput.value = result.toFixed(3); // Updates USD automatically
        } else {
            usdInput.value = '';
        }
    });

    // Listener for typing in the USD box
    usdInput.addEventListener('input', (e) => {
        const usdValue = parseFloat(e.target.value);
        if (!isNaN(usdValue)) {
            const result = usdValue * currentExchangeRate;
            mxnInput.value = result.toFixed(2); // Updates MXN automatically
        } else {
            mxnInput.value = '';
        }
    });
}

/**
 * Displays an error message in the specified DOM container.
 * @param {string} containerId - The HTML ID of the container.
 * @param {string} message - The error message to display.
 */
function displayError(containerId, message) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `<p style="color: #ff6b6b; font-weight: bold;">Error: ${message}</p>`;
    }
    Swal.fire({
        icon: 'error',
        title: 'Error de conexión',
        text: message
    });
}

// --- INITIALIZATION ---

/**
 * Main function that initializes the dashboard, fetches data concurrently, and triggers rendering.
 */
async function initDashboard() {
    const [weatherData, currencyData] = await Promise.all([
        fetchWeather(),
        fetchCurrency()
    ]);

    if (weatherData) renderWeather(weatherData);
    if (currencyData) renderCurrency(currencyData);
}

// Start the dashboard
initDashboard();