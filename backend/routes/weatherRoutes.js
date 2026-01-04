const express = require("express");
const router = express.Router();
const db = require("../db");
const { getWeather } = require("../services/weatherService");
const { generateAlert } = require("../services/alertService");

router.get("/:city", async (req, res) => {
    const cityName = req.params.city;

    const cityQuery = "SELECT city_id FROM cities WHERE city_name = ?";
    db.query(cityQuery, [cityName], async (err, cityResult) => {
        if (err) return res.status(500).json(err);
        if (cityResult.length === 0)
            return res.status(404).json({ message: "City not found" });

        try {
            const cityId = cityResult[0].city_id;
            const weather = await getWeather(cityId, cityName);

            generateAlert(
                cityId,
                weather.temperature,
                weather.weather_condition,
                weather.wind_speed
            );


            res.json(weather);
        } catch (e) {
            res.status(500).json({ message: "Weather fetch failed" });
        }
    });
});

module.exports = router;
