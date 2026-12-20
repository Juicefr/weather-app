

// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const searchForm = document.querySelector("#search-form");
const citySearch = document.querySelector("#city-search");
const getWeatherBtn = document.querySelector("#get-weather-btn");
const detectLocationBtn = document.querySelector("#detect-location-btn");

const weatherIcon = document.querySelector("#weather-icon");
const mainTemperature = document.querySelector("#main-temperature");
const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const windGust = document.querySelector("#wind-gust");
const weatherMain = document.querySelector("#weather-main");
const locationElement = document.querySelector("#location");

const hourlyForecast = document.querySelector("#hourly-forecast");
const dailyForecast = document.querySelector("#daily-forecast");


// ==========================================
// 2. WEATHER CODE MAPPING
// ==========================================

function getWeatherInfo(code, isDay = 1) {
  if (code === 0) {
    return {
      description: "Clear sky",
      icon: isDay ? "☀️" : "🌙"
    };
  }

  if ([1, 2].includes(code)) {
    return {
      description: "Partly cloudy",
      icon: isDay ? "🌤️" : "☁️"
    };
  }

  if (code === 3) {
    return { description: "Overcast", icon: "☁️" };
  }

  if ([45, 48].includes(code)) {
    return { description: "Foggy", icon: "🌫️" };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return { description: "Drizzle", icon: "🌦️" };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return { description: "Rainy", icon: "🌧️" };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { description: "Snowy", icon: "❄️" };
  }

  if ([95, 96, 99].includes(code)) {
    return { description: "Thunderstorm", icon: "⛈️" };
  }

  return { description: "Unknown", icon: "🌡️" };
}


// ==========================================
// 3. CREATE WEATHER ICON
// ==========================================

function createWeatherIcon(emoji) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <text x="50%" y="55%" font-size="105"
        text-anchor="middle"
        dominant-baseline="middle">${emoji}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}


// ==========================================
// 4. FETCH FORECAST USING COORDINATES
// ==========================================

async function fetchWeather(latitude, longitude) {
  const weatherURL = new URL(
    "https://api.open-meteo.com/v1/forecast"
  );

  weatherURL.search = new URLSearchParams({
    latitude,
    longitude,

    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "weather_code",
      "wind_speed_10m",
      "wind_gusts_10m"
    ].join(","),

    hourly: [
      "temperature_2m",
      "weather_code",
      "is_day"
    ].join(","),

    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min"
    ].join(","),

    forecast_days: "7",
    temperature_unit: "celsius",
    wind_speed_unit: "ms",
    timezone: "auto"
  });

  const response = await fetch(weatherURL);

  if (!response.ok) {
    throw new Error("Could not retrieve weather data");
  }

  return await response.json();
}


// ==========================================
// 5. SEARCH FOR ANY CITY
// ==========================================

async function getWeather(city) {
  try {
    const geoURL = new URL(
      "https://geocoding-api.open-meteo.com/v1/search"
    );

    geoURL.search = new URLSearchParams({
      name: city,
      count: "1",
      language: "en",
      format: "json"
    });

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) {
      throw new Error("Could not find city");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found");
    }

    const place = geoData.results[0];

    const weatherData = await fetchWeather(
      place.latitude,
      place.longitude
    );

    return {
      ...weatherData,
      locationName: place.name,
      country: place.country
    };

  } catch (error) {
    console.error(error);
    return null;
  }
}


// ==========================================
// 6. WEATHER USING CURRENT LOCATION
// ==========================================

async function getWeatherByCoordinates(latitude, longitude) {
  try {
    const weatherData = await fetchWeather(latitude, longitude);

    return {
      ...weatherData,
      locationName: "Your current location",
      country: ""
    };

  } catch (error) {
    console.error(error);
    return null;
  }
}


// ==========================================
// 7. DISPLAY CURRENT WEATHER
// ==========================================

function displayCurrentWeather(data) {
  const current = data.current;

  const info = getWeatherInfo(
    current.weather_code,
    current.is_day
  );

  weatherIcon.src = createWeatherIcon(info.icon);
  weatherIcon.alt = info.description;

  mainTemperature.textContent =
    current.temperature_2m ?? "N/A";

  feelsLike.textContent =
    current.apparent_temperature ?? "N/A";

  humidity.textContent =
    current.relative_humidity_2m ?? "N/A";

  wind.textContent =
    current.wind_speed_10m ?? "N/A";

  windGust.textContent =
    current.wind_gusts_10m ?? "N/A";

  weatherMain.textContent = info.description;

  locationElement.textContent =
    `${data.locationName}, ${data.country}`.replace(/,\s*$/, "");
}


// ==========================================
// 8. DISPLAY HOURLY FORECAST
// ==========================================

function displayHourlyForecast(data) {
  const hourly = data.hourly;

  if (!hourly || !hourly.time) {
    hourlyForecast.innerHTML =
      '<p class="empty-message">Hourly forecast unavailable.</p>';
    return;
  }

  const currentTime = data.current.time;

  let startIndex = hourly.time.findIndex(
    time => time >= currentTime
  );

  if (startIndex === -1) startIndex = 0;

  const nextHours = hourly.time.slice(
    startIndex,
    startIndex + 12
  );

  hourlyForecast.innerHTML = nextHours.map((time, index) => {
    const actualIndex = startIndex + index;

    const temperature =
      hourly.temperature_2m[actualIndex];

    const code =
      hourly.weather_code[actualIndex];

    const isDay =
      hourly.is_day[actualIndex];

    const info = getWeatherInfo(code, isDay);

    const hour = time.split("T")[1];

    return `
      <div class="hour-card">
        <p>${hour}</p>
        <span class="forecast-icon">${info.icon}</span>
        <strong>${temperature ?? "N/A"}°</strong>
      </div>
    `;
  }).join("");
}


// ==========================================
// 9. DISPLAY SEVEN-DAY FORECAST
// ==========================================

function displayDailyForecast(data) {
  const daily = data.daily;

  if (!daily || !daily.time) {
    dailyForecast.innerHTML =
      '<p class="empty-message">Daily forecast unavailable.</p>';
    return;
  }

  dailyForecast.innerHTML = daily.time.map((date, index) => {
    const info = getWeatherInfo(
      daily.weather_code[index]
    );

    const day = new Date(
      `${date}T12:00:00`
    ).toLocaleDateString("en", {
      weekday: "short"
    });

    const maximum =
      daily.temperature_2m_max[index];

    const minimum =
      daily.temperature_2m_min[index];

    return `
      <div class="day-card">
        <span class="day-name">${day}</span>
        <span class="forecast-icon">${info.icon}</span>
        <span class="day-description">${info.description}</span>
        <strong>${maximum ?? "N/A"}°</strong>
        <span class="day-min">${minimum ?? "N/A"}°</span>
      </div>
    `;
  }).join("");
}


// ==========================================
// 10. UPDATE THE ENTIRE DASHBOARD
// ==========================================

function displayWeather(data) {
  displayCurrentWeather(data);
  displayHourlyForecast(data);
  displayDailyForecast(data);
}


// ==========================================
// 11. SEARCH WEATHER
// ==========================================

async function showWeather(city) {
  getWeatherBtn.disabled = true;
  getWeatherBtn.textContent = "Searching...";

  try {
    const data = await getWeather(city);

    if (!data) {
      alert("Something went wrong, please try again later");
      return;
    }

    displayWeather(data);

  } finally {
    getWeatherBtn.disabled = false;
    getWeatherBtn.textContent = "Search";
  }
}


// ==========================================
// 12. AUTOMATIC LOCATION DETECTION
// ==========================================

detectLocationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  detectLocationBtn.disabled = true;
  detectLocationBtn.textContent = "Getting location...";

  navigator.geolocation.getCurrentPosition(
    async position => {
      try {
        const { latitude, longitude } = position.coords;

        const data = await getWeatherByCoordinates(
          latitude,
          longitude
        );

        if (!data) {
          alert("Could not retrieve weather for your location.");
          return;
        }

        displayWeather(data);

      } finally {
        detectLocationBtn.disabled = false;
        detectLocationBtn.innerHTML = `
  <svg
    class="location-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    <circle cx="12" cy="9" r="2.5" fill="#15243a"/>
  </svg>
  Use my current location
`;
      }
    },

    error => {
      console.error(error);

      alert(
        "Unable to access your location. Please allow location permission and try again."
      );

      detectLocationBtn.disabled = false;
      detectLocationBtn.innerHTML = `
  <svg
    class="location-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    <circle cx="12" cy="9" r="2.5" fill="#15243a"/>
  </svg>
  Use my current location
`;
    },

    {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000
    }
  );
});


// ==========================================
// 13. SEARCH FORM EVENT
// ==========================================

searchForm.addEventListener("submit", event => {
  event.preventDefault();

  const city = citySearch.value.trim();

  if (!city) return;

  showWeather(city);
});
