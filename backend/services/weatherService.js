const axios = require("axios");
const db = require("../db");

// 🔑 Put your OpenWeather API key here
const API_KEY = "fcc3da907f37727fd4301f58b92b2f3b";

/**
 * Fetch weather for a city
 * 1. Check recent data in DB (cache)
 * 2. If not available, call Weather API
 * 3. Store minimal required data
 */
function getWeather(cityId, cityName) {
    return new Promise((resolve, reject) => {

        // 1️⃣ Check cached weather (last 10 minutes)
        const checkQuery = `
            SELECT temperature, weather_condition, wind_speed
            FROM weather_data
            WHERE city_id = ?
              AND recorded_at >= NOW() - INTERVAL 10 MINUTE
            ORDER BY recorded_at DESC
            LIMIT 1
        `;

        db.query(checkQuery, [cityId], async (err, result) => {
            if (err) {
                console.error("DB fetch error:", err);
                return reject(err);
            }

            // ✅ Use cached data
            if (result.length > 0) {
                return resolve(result[0]);
            }

            // 2️⃣ Fetch from OpenWeather API
            try {
                const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;
                const response = await axios.get(url);

                const temperature = response.data.main.temp;
                const weatherCondition = response.data.weather[0].main;
                const windSpeed = response.data.wind.speed;

                // 3️⃣ Store minimal data in DB
                const insertQuery = `
                    INSERT INTO weather_data 
                    (city_id, temperature, weather_condition, wind_speed)
                    VALUES (?, ?, ?, ?)
                `;

                db.query(
                    insertQuery,
                    [cityId, temperature, weatherCondition, windSpeed],
                    (err) => {
                        if (err) {
                            console.error("Weather insert error:", err);
                        }
                    }
                );

                // 4️⃣ Return weather data
                resolve({
                    temperature: temperature,
                    weather_condition: weatherCondition,
                    wind_speed: windSpeed
                });

            } catch (apiError) {
                console.error("Weather API error:", apiError.message);
                reject(apiError);
            }
        });
    });
}

module.exports = { getWeather };
