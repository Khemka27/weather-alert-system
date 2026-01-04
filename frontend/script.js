const BASE_URL = "http://localhost:3000";

// Register User
function registerUser() {
    const name = document.getElementById("name").value;
    const city = document.getElementById("city").value;

    fetch(`${BASE_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, city })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("registerResult").innerText =
            data.message || "User registered successfully";
    })
    .catch(() => {
        document.getElementById("registerResult").innerText =
            "Registration failed";
    });
}

// Get Weather
function getWeather() {
    const city = document.getElementById("weatherCity").value;

    fetch(`${BASE_URL}/weather/${city}`)
    .then(res => res.json())
    .then(data => {
        document.getElementById("weatherResult").innerText =
            JSON.stringify(data, null, 2);
    })
    .catch(() => {
        document.getElementById("weatherResult").innerText =
            "Failed to fetch weather";
    });
}

// Get Alerts
function getAlerts() {
    const userId = document.getElementById("userId").value;

    fetch(`${BASE_URL}/alerts/user/${userId}`)
    .then(res => res.json())
    .then(data => {
        document.getElementById("alertResult").innerText =
            JSON.stringify(data, null, 2);
    })
    .catch(() => {
        document.getElementById("alertResult").innerText =
            "Failed to fetch alerts";
    });
}
