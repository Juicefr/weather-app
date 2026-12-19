
// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const citySelect = document.querySelector("#city-select");
const getWeatherBtn = document.querySelector("#get-weather-btn");

const weatherIcon = document.querySelector("#weather-icon");
const mainTemperature = document.querySelector("#main-temperature");
const feelsLike = document.querySelector("#feels-like");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const windGust = document.querySelector("#wind-gust");
const weatherMain = document.querySelector("#weather-main");
const locationElement = document.querySelector("#location");


// ==========================================
// 2. WEATHER CODE AND ICON MAPPING
// ==========================================

function getWeatherInfo(code, isDay) {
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
    return {
      description: "Overcast",
      icon: "☁️"
    };
  }

  if ([45, 48].includes(code)) {
    return {
      description: "Foggy",
      icon: "🌫️"
    };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      description: "Drizzle",
      icon: "🌦️"
    };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return {
      description: "Rainy",
      icon: "🌧️"
    };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      description: "Snowy",
      icon: "❄️"
    };
  }

  if ([95, 96, 97, 99].includes(code)) {
    return {
      description: "Thunderstorm",
      icon: "⛈️"
    };
  }

  return {
    description: "Unknown",
    icon: "🌡️"
  };
}


// ==========================================
// 3. CREATE WEATHER ICON
// ==========================================

function createWeatherIcon(emoji) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160">
      <text x="50%" y="55%"
        font-size="105"
        text-anchor="middle"
        dominant-baseline="middle">${emoji}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}


// ==========================================
// 4. FETCH WEATHER DATA
// ==========================================

async function getWeather(city) {
  try {

    // First request: Find the city's coordinates.

    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!geoResponse.ok) {
      throw new Error("Could not find city coordinates");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found");
    }

    // Extract coordinates and location details.

    const {
      latitude,
      longitude,
      name,
      country
    } = geoData.results[0];


    // Second request: Retrieve weather data.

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
      temperature_unit: "celsius",
      wind_speed_unit: "ms",
      timezone: "auto"
    });

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) {
      throw new Error("Could not retrieve weather data");
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.current) {
      throw new Error("Weather information unavailable");
    }

    const current = weatherData.current;

    // Return the weather in a convenient structure.

    return {
      name,
      country,

      main: {
        temp: current.temperature_2m,
        feels_like: current.apparent_temperature,
        humidity: current.relative_humidity_2m
      },

      wind: {
        speed: current.wind_speed_10m,
        gust: current.wind_gusts_10m
      },

      weather: {
        code: current.weather_code,
        isDay: current.is_day
      }
    };

  } catch (error) {

    console.error(error);

    return null;
  }
}


// ==========================================
// 5. DISPLAY WEATHER
// ==========================================

async function showWeather(city) {
  try {

    const data = await getWeather(city);

    // Stop if weather data could not be retrieved.

    if (!data) {
      alert("Something went wrong, please try again later");
      return;
    }

    const info = getWeatherInfo(
      data.weather.code,
      data.weather.isDay
    );

    // Update weather icon.

    weatherIcon.src = createWeatherIcon(info.icon);
    weatherIcon.alt = info.description;

    // Update temperature information.

    mainTemperature.textContent = data.main.temp ?? "N/A";

    feelsLike.textContent = data.main.feels_like ?? "N/A";

    humidity.textContent = data.main.humidity ?? "N/A";

    // Update wind information.

    wind.textContent = data.wind.speed ?? "N/A";

    windGust.textContent = data.wind.gust ?? "N/A";

    // Update weather description and location.

    weatherMain.textContent = info.description;

    locationElement.textContent =
      `${data.name}, ${data.country}`;

  } catch (error) {

    alert("Something went wrong, please try again later");

  }
}


// ==========================================
// 6. BUTTON EVENT LISTENER
// ==========================================

getWeatherBtn.addEventListener("click", () => {

  const selectedCity = citySelect.value;

  if (!selectedCity) {
    return;
  }

  showWeather(selectedCity);

});
