
const API_URL = "http://127.0.0.1:8000";

/* WINTER CHECKLIST */

const checkboxes = document.querySelectorAll(
    '#checklist input[type="checkbox"]'
);

function updateProgress() {
    const completed = document.querySelectorAll(
        '#checklist input[type="checkbox"]:checked'
    ).length;

    const total = checkboxes.length;

    document.getElementById("progress").textContent =
        `${completed} of ${total} completed`;

    const percentage = total ? (completed / total) * 100 : 0;

    document.getElementById("progressBar").style.width =
        `${percentage}%`;

    const message = document.getElementById("checklistMessage");

    if (completed === total) {
        message.textContent = "🎉 Excellent! You are ready for winter!";
    } else if (completed > 0) {
        message.textContent =
            "Great progress! Keep completing your winter tasks.";
    } else {
        message.textContent =
            "Every small step helps you stay prepared!";
    }
}

checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", updateProgress);
});

updateProgress();


/* LIVE WEATHER */

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    if (!city) {
        result.textContent = "Please enter a city name.";
        return;
    }

    result.textContent = "Loading live weather information...";

    try {
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Unable to find the city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            result.textContent = "City not found. Please try another city.";
            return;
        }

        const place = geoData.results[0];

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather information.");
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
            <p><small>Live weather data powered by Open-Meteo</small></p>
        `;

        displaySafetyAdvice(weather);

    } catch (error) {
        result.textContent =
            "Weather could not be loaded. Please check your internet connection.";
        console.error(error);
    }
}


/* WEATHER-BASED SAFETY ADVICE */

function displaySafetyAdvice(weather) {
    const temperature = weather.temperature_2m;
    const wind = weather.wind_speed_10m;
    const humidity = weather.relative_humidity_2m;

    const advice = [];

    if (temperature < 10) {
        advice.push(
            "Very cold conditions. Wear warm layers and cover your head and hands."
        );
    } else if (temperature < 20) {
        advice.push(
            "Cool weather. Carry a warm jacket when going outside."
        );
    } else if (temperature < 30) {
        advice.push(
            "Comfortable temperatures. Wear suitable clothing and stay hydrated."
        );
    } else {
        advice.push(
            "Warm conditions. Avoid excessive heat and drink enough water."
        );
    }

    if (wind > 30) {
        advice.push(
            "Strong winds detected. Be careful while outdoors."
        );
    }

    if (humidity < 30) {
        advice.push(
            "Dry air detected. Drink water regularly."
        );
    }

    if (humidity > 75) {
        advice.push(
            "High humidity detected. Stay comfortable and hydrated."
        );
    }

    const result = document.getElementById("safetyAdvice");

    result.innerHTML = `
        <span class="advice-icon">🛡️</span>
        <h3>Your Weather-Based Safety Advice</h3>
        <ul>
            ${advice.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <p><small>General suggestions based on current weather conditions.</small></p>
    `;
}


/* BACKEND CONNECTION */

async function checkBackend() {
    const result = document.getElementById("backendResult");
    const indicator = document.querySelector(".status-indicator");

    result.textContent = "Connecting to WinterCare server...";
    indicator.style.background = "#e6a23c";

    try {
        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
            throw new Error("Server connection failed.");
        }

        const data = await response.json();

        result.textContent =
            `${data.project}: ${data.status}. FastAPI server is working.`;

        indicator.style.background = "#27ae60";

    } catch (error) {
        result.textContent =
            "Backend connection failed. Please start your Python server.";

        indicator.style.background = "#dc5555";

        console.error(error);
    }
}


/* UPLOAD DOCUMENT */

async function uploadFile() {
    const fileInput = document.getElementById("fileInput");
    const result = document.getElementById("fileResult");

    if (!fileInput.files.length) {
        result.textContent = "Please select a document first.";
        return;
    }

    const file = fileInput.files[0];
    const formData = new FormData();

    formData.append("file", file);

    result.textContent = "Uploading your document...";

    try {
        const response = await fetch(`${API_URL}/upload`, {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok || data.status !== "success") {
            throw new Error(data.message || "Upload failed.");
        }

        fileInput.value = "";

        result.textContent =
            `✅ ${data.filename} uploaded successfully!`;

        await getFiles();

    } catch (error) {
        result.textContent = "Upload failed: " + error.message;
        console.error(error);
    }
}


/* VIEW UPLOADED DOCUMENTS */

async function getFiles() {
    const result = document.getElementById("fileResult");

    result.textContent = "Loading your documents...";

    try {
        const response = await fetch(`${API_URL}/files`);
        const data = await response.json();

        if (!response.ok || data.status !== "success") {
            throw new Error(data.message || "Could not load documents.");
        }

        result.innerHTML = "";

        if (!data.files || data.files.length === 0) {
            result.textContent = "📂 No documents uploaded yet.";
            return;
        }

        data.files.forEach(file => {
            const item = document.createElement("div");
            item.className = "file-item";

            const details = document.createElement("div");
            details.className = "file-details";

            const name = document.createElement("strong");
            name.textContent = "📄 " + file.filename;

            const size = document.createElement("small");
            size.textContent =
                `File size: ${(file.size / 1024).toFixed(2)} KB`;

            details.appendChild(name);
            details.appendChild(size);

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteFile(file.filename);
            });

            item.appendChild(details);
            item.appendChild(deleteButton);

            result.appendChild(item);
        });

    } catch (error) {
        result.textContent =
            "Could not load documents: " + error.message;

        console.error(error);
    }
}


/* DELETE DOCUMENT */

async function deleteFile(filename) {
    const confirmDelete = confirm(
        `Are you sure you want to delete "${filename}"?`
    );

    if (!confirmDelete) {
        return;
    }

    const result = document.getElementById("fileResult");

    result.textContent = "Deleting document...";

    try {
        const response = await fetch(
            `${API_URL}/files/${encodeURIComponent(filename)}`,
            { method: "DELETE" }
        );

        const data = await response.json();

        if (!response.ok || data.status !== "success") {
            throw new Error(data.message || "Delete failed.");
        }

        await getFiles();

    } catch (error) {
        result.textContent = "Delete failed: " + error.message;
        console.error(error);
    }
}

console.log("❄️ WinterCare frontend loaded successfully!");
