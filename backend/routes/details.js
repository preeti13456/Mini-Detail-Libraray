const express = require("express");
const pool = require("../db");

const router = express.Router();

/**
 * GET /details
 * List all details
 */
router.get("/details", async(req, res) => {
    const result = await pool.query(
        "SELECT id, title, category, tags FROM details"
    );
    res.json(result.rows);
});

/**
 * GET /details/search?q=
 * Search details
 */
router.get("/details/search", async(req, res) => {
    const q = `%${req.query.q || ""}%`;

    const result = await pool.query(
        `SELECT *
     FROM details
     WHERE title ILIKE $1
        OR tags ILIKE $1
        OR description ILIKE $1`, [q]
    );

    res.json(result.rows);
});

/**
 * POST /suggest-detail
 * Suggest best detail
 */
router.post("/suggest-detail", async(req, res) => {
    const { host_element, adjacent_element, exposure } = req.body;

    const result = await pool.query(
        `SELECT d.*
     FROM detail_usage_rules r
     JOIN details d ON d.id = r.detail_id
     WHERE r.host_element = $1
       AND r.adjacent_element = $2
       AND r.exposure = $3`, [host_element, adjacent_element, exposure]
    );

    if (result.rows.length === 0) {
        return res.json({
            message: "No suitable detail found for the given context.",
        });
    }

    res.json({
        detail: result.rows[0],
        explanation: `Matched host element "${host_element}", adjacent element "${adjacent_element}", and exposure "${exposure}".`,
    });
});

module.exports = router;