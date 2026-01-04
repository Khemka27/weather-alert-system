const db = require("../db");

function generateAlert(cityId, temperature, condition, windSpeed = 0) {
    let alertType = null;
    let severity = null;

    // 🔥 SUMMER ALERTS
    if (temperature >= 45) {
        alertType = "Extreme Heatwave";
        severity = "Critical";
    } else if (temperature >= 40) {
        alertType = "Heatwave";
        severity = "High";
    }

    // ❄ WINTER ALERTS
    else if (temperature <= 2) {
        alertType = "Extreme Cold Wave";
        severity = "Critical";
    } else if (temperature <= 25) {
        alertType = "Cold Wave";
        severity = "High";
    }

    // 🌧 RAINY SEASON
    else if (condition === "Rain") {
        alertType = "Rain Alert";
        severity = "Medium";
    } else if (condition === "Heavy Rain") {
        alertType = "Heavy Rain Alert";
        severity = "High";
    }

    // 🌩 STORMS
    else if (condition === "Thunderstorm") {
        alertType = "Storm Alert";
        severity = "High";
    }

    // ❄ SNOW
    else if (condition === "Snow") {
        alertType = "Snowfall Alert";
        severity = "Medium";
    }

    // 🌫 FOG
    else if (condition === "Fog" || condition === "Mist" || condition === "Haze") {
        alertType = "Low Visibility Alert";
        severity = "Medium";
    }

    // 🌬 WIND
    else if (windSpeed >= 15) {
        alertType = "Strong Wind Alert";
        severity = "High";
    }

    // ✅ NORMAL WEATHER
    else {
        alertType = "Normal Weather";
        severity = "Low";
    }

    // Insert alert
    const insertAlert = `
        INSERT INTO alerts (city_id, alert_type, severity)
        VALUES (?, ?, ?)
    `;

    db.query(insertAlert, [cityId, alertType, severity], (err) => {
        if (err) console.error("Alert insert error:", err);
    });
}

module.exports = { generateAlert };
