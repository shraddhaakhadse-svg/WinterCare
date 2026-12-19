function showMessage() {
    alert("Welcome to WinterCare! Stay warm and stay safe.");
}

const checkboxes = document.querySelectorAll(
    '#checklist input[type="checkbox"]'
);

function updateProgress() {
    const completed = document.querySelectorAll(
        '#checklist input[type="checkbox"]:checked'
    ).length;

    document.getElementById("progress").textContent =
        `${completed} of ${checkboxes.length} tasks completed`;
}

checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", updateProgress);
});

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    if (!city) {
        result.textContent = "Please enter a city name.";
        return;
    }

    result.textContent = "Loading weather information...";

    try {
        // Find the city's location
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            result.textContent = "City not found. Try another city.";
            return;
        }

        const place = geoData.results[0];

        // Get current weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather.");
        }

        const weatherData = await weatherResponse.json();
        const weather = weatherData.current;

        

        const descriptions = {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Overcast",
            45: "Foggy",
            48: "Depositing rime fog",
            51: "Light drizzle",
            53: "Moderate drizzle",
            55: "Dense drizzle",
            61: "Slight rain",
            63: "Moderate rain",
            65: "Heavy rain",
            71: "Slight snow",
            73: "Moderate snow",
            75: "Heavy snow",
            80: "Rain showers",
            81: "Moderate rain showers",
            82: "Heavy rain showers",
            95: "Thunderstorm"
        };

        result.innerHTML = `
            <h3>🌍 ${place.name}, ${place.country}</h3>
            <h2>${weather.temperature_2m}°C</h2>
            <p><strong>Condition:</strong>
            ${descriptions[weather.weather_code] || "Other conditions"}</p>
            <p><strong>Feels like:</strong>
            ${weather.apparent_temperature}°C</p>
            <p><strong>Humidity:</strong>
            ${weather.relative_humidity_2m}%</p>
            <p><strong>Wind speed:</strong>
            ${weather.wind_speed_10m} km/h</p>
            <p><small>Live weather data from Open-Meteo</small></p>
        `;

        displaySafetyAdvice(weather);

    } catch (error) {
        result.textContent =
            "Weather could not be loaded. Please check your internet connection and try again.";
        console.error(error);
    }
}


function displaySafetyAdvice(weather) {
    const temperature = weather.temperature_2m;
    const wind = weather.wind_speed_10m;
    const humidity = weather.relative_humidity_2m;
    const advice = [];

    if (temperature < 10) {
        advice.push("Wear warm clothes and cover your hands and head.");
    } else if (temperature < 20) {
        advice.push("Carry a light jacket when going outside.");
    } else if (temperature < 30) {
        advice.push("Wear comfortable clothes and stay hydrated.");
    } else {
        advice.push("Avoid excessive heat and drink enough water.");
    }

    if (wind > 30) {
        advice.push("Strong winds detected. Be careful outdoors.");
    }

    if (humidity < 30) {
        advice.push("Dry air detected. Drink water regularly.");
    }

    if (humidity > 75) {
        advice.push("Humidity is high. Stay comfortable and hydrated.");
    }

    const result = document.getElementById("safetyAdvice");

    result.innerHTML = `
        <h3>🌤️ Your Weather-Based Advice</h3>
        <ul>
            ${advice.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <p><small>Suggestions are general guidance based on current weather.</small></p>
    `;
}


async function checkBackend() {
    const result = document.getElementById("backendResult");

    result.textContent = "Connecting to WinterCare server...";

    try {
        const response = await fetch("http://127.0.0.1:8000/health");

        if (!response.ok) {
            throw new Error("Server connection failed");
        }

        const data = await response.json();

        result.innerHTML = `
            <h3>✅ Backend Connected!</h3>
            <p>Project: ${data.project}</p>
            <p>Status: ${data.status}</p>
            <p>Python FastAPI server is working.</p>
        `;

    } catch (error) {
        result.textContent =
            "Backend connection failed. Make sure the Python server is running.";

        console.error(error);
    }
}

