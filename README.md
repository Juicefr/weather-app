# 🌦️ Weather App

A responsive weather application built with HTML, CSS, and vanilla JavaScript. It uses the Open-Meteo API to retrieve real-time weather information for cities around the world.

Search for a city and get its current temperature, feels-like temperature, humidity, wind speed, wind gusts, and weather conditions — all displayed in a clean, modern dashboard.

## ✨ Features

- **Worldwide City Search:** Retrieve weather information for cities including Lagos, Abuja, London, New York, Tokyo, and more.
- **Real-Time Weather Data:** Fetch current weather conditions using the Open-Meteo API.
- **Dynamic Weather Icons:** Weather icons automatically change based on the current weather conditions.
- **Temperature Information:** Displays current temperature and apparent (feels-like) temperature in Celsius.
- **Weather Details:** Displays humidity, wind speed, and wind gusts.
- **Responsive Design:** Clean interface designed to work across desktop and mobile devices.
- **Error Handling:** Handles failed API requests and unavailable city information gracefully.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- Async/Await
- Open-Meteo Weather API
- Open-Meteo Geocoding API

## 🌐 APIs

This project uses two free APIs from Open-Meteo:

**1. Geocoding API**

Converts a city name into geographical coordinates (latitude and longitude).

https://geocoding-api.open-meteo.com/v1/search

**2. Weather Forecast API**

Uses the coordinates to retrieve current weather information.

https://api.open-meteo.com/v1/forecast

No API key is required for normal non-commercial use. See the [Open-Meteo terms](https://open-meteo.com/en/terms).

## 📂 Project Structure

```text
weather-app/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Juicefr/weather-app.git
```

### 2. Navigate into the project folder

```bash
cd weather-app
```

### 3. Run the application

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code for a local development server.

## 📸 How It Works

1. Select a city from the dropdown.
2. Click the **Get Weather** button.
3. The Geocoding API retrieves the city's coordinates.
4. The Weather API fetches its current weather conditions.
5. JavaScript processes the response and updates the dashboard.

## 🧠 What I Learned

Building this project helped me practise:

- Making API requests using `fetch()`.
- Working with asynchronous JavaScript using `async/await`.
- Handling errors with `try...catch`.
- Working with JSON responses.
- Using destructuring and template literals.
- Dynamically updating HTML elements through the DOM.
- Mapping weather condition codes to visual representations.
- Working with multiple APIs in a single application.

## 🔮 Future Improvements

- [ ] Add a seven-day weather forecast.
- [ ] Add hourly weather forecasts.
- [ ] Allow users to search for any city instead of using a fixed dropdown.
- [ ] Add automatic location detection.
- [ ] Add temperature unit switching between Celsius and Fahrenheit.
- [ ] Add weather animations and improved visual effects.
- [ ] Display sunrise and sunset times.
- [ ] Add recent searches and favourite locations.

## 👨‍💻 Author

**Juice**

Computer Engineering student and aspiring software developer, learning by building practical projects.

GitHub: [@Juicefr](https://github.com/Juicefr)

---

*Built with curiosity, JavaScript, and a little help from the weather.* ☁️