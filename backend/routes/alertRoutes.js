const express = require("express");
const router = express.Router();
const db = require("../db");

/**
 * Get alerts for a user
 */
router.get("/user/:userId", (req, res) => {
    const userId = req.params.userId;

    const query = `
        SELECT a.alert_type, a.severity, c.city_name, ua.sent_at
        FROM user_alerts ua
        JOIN alerts a ON ua.alert_id = a.alert_id
        JOIN cities c ON a.city_id = c.city_id
        WHERE ua.user_id = ?
        ORDER BY ua.sent_at DESC
    `;

    db.query(query, [userId], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

module.exports = router;
