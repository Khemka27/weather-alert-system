const express = require("express");
const router = express.Router();
const db = require("../db");

/**
 * Register User with City
 */
router.post("/register", (req, res) => {
    const { name, city } = req.body;

    if (!name || !city) {
        return res.status(400).json({ message: "Name and city required" });
    }

    // 1. Insert User
    const userQuery = "INSERT INTO users (name) VALUES (?)";
    db.query(userQuery, [name], (err, userResult) => {
        if (err) return res.status(500).json(err);

        const userId = userResult.insertId;

        // 2. Check if city exists
        const cityQuery = "SELECT city_id FROM cities WHERE city_name = ?";
        db.query(cityQuery, [city], (err, cityResult) => {
            if (err) return res.status(500).json(err);

            if (cityResult.length > 0) {
                subscribeCity(userId, cityResult[0].city_id, res);
            } else {
                // 3. Insert City
                const insertCity = "INSERT INTO cities (city_name) VALUES (?)";
                db.query(insertCity, [city], (err, cityInsert) => {
                    if (err) return res.status(500).json(err);

                    subscribeCity(userId, cityInsert.insertId, res);
                });
            }
        });
    });
});

/**
 * Subscribe user to city
 */
function subscribeCity(userId, cityId, res) {
    const subQuery =
        "INSERT INTO user_city_subscriptions (user_id, city_id) VALUES (?, ?)";

    db.query(subQuery, [userId, cityId], err => {
        if (err) return res.status(500).json(err);

        res.json({ message: "User registered successfully" });
    });
}

module.exports = router;
