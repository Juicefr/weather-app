# 🌦️ Weather App

A responsive weather application built with HTML, CSS, and JavaScript. It provides current weather conditions, hourly forecasts, and a 7-day forecast for locations around the world.

## ✨ Features

- **City Search:** Search for weather information by entering a city name.
- **Current Weather:** View temperature, feels-like temperature, humidity, wind speed, and wind gusts.
- **Hourly Forecast:** Check the upcoming 12 hours of weather.
- **7-Day Forecast:** View predicted weather conditions and temperature ranges for the next seven days.
- **Geolocation:** Get weather information for your current location with one click.
- **Dynamic Weather Icons:** Weather conditions are represented with corresponding icons and descriptions.
- **Responsive Design:** Works across desktop, tablet, and mobile screens.

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- [Open-Meteo Forecast API](https://open-meteo.com/)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

## 🌍 APIs Used

This project uses Open-Meteo to retrieve weather information.

- **Geocoding API:** Converts searched city names into geographic coordinates.
- **Forecast API:** Retrieves current weather, hourly forecasts, and daily forecasts using latitude and longitude.

No API key is required for normal non-commercial use.

## 🚀 Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/Juicefr/weather-app.git
   ```

2. Open the project folder.

3. Run `index.html` in your browser, or use the Live Server extension in VS Code.

> Note: Browser geolocation requires a secure context, such as HTTPS or localhost.

## 📁 Project Structure

```text
weather-app/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## 👨‍💻 Author

**Juice**

- GitHub: [@Juicefr](https://github.com/Juicefr)

---

Built as a hands-on project to strengthen my JavaScript skills and explore working with external APIs, asynchronous JavaScript, and DOM manipulation.