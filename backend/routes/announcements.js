const express = require('express');
const router = express.Router();
const pool = require('../config/db'); // Steps up one folder level into backend/config/db

// 1. GET Route to fetch announcements for the admin dashboard table
router.get('/', async (req, res) => {
    try {
        const queryText = `
            SELECT 
                id, 
                title, 
                message, 
                target_audience, 
                status, 
                TO_CHAR(published_date, 'YYYY-MM-DD HH24:MI') as published_date 
            FROM announcements 
            ORDER BY id DESC;
        `;
        const result = await pool.query(queryText);
        res.json(result.rows);
    } catch (err) {
        console.error("Database Announcements Fetch Error:", err.message);
        res.status(500).send('Server Database Error');
    }
});

// 2. POST Route to save a newly broadcasted announcement row
router.post('/', async (req, res) => {
    // Collect variables sent inside the body payload from the frontend Form
    const { title, message, target_audience, status, published_date } = req.body;

    try {
        // Simple data safety check
        if (!title || !message) {
            return res.status(400).json({ error: "Title and Message fields are required." });
        }

        // Standard SQL query text to save variables safely using placeholders ($1, $2, etc.)
        const insertQuery = `
            INSERT INTO announcements (title, message, target_audience, status, published_date)
            VALUES ($1, $2, $3, $4, COALESCE($5, CURRENT_TIMESTAMP))
            RETURNING *;
        `;

        const finalAudience = target_audience ? target_audience.toUpperCase() : 'ALL';
        const finalStatus = status ? status.toUpperCase() : 'ACTIVE';
        const finalPublishDate = published_date || null;

        const queryValues = [title, message, finalAudience, finalStatus, finalPublishDate];
        
        const result = await pool.query(insertQuery, queryValues);

        // Send back the brand new row object to your frontend safely
        res.status(201).json(result.rows[0]);

    } catch (err) {
        console.error("Database Announcement Insert Error:", err.message);
        res.status(500).send('Failed to save announcement row into the database backend api target.');
    }
});

// 3. FIXED ADDITION: PUT Route to update an existing announcement record
router.put('/:id', async (req, res) => {
    const { id } = req.params; // Get the ID from the URL path
    const { title, message, target_audience, status, published_date } = req.body;

    try {
        // Simple data safety check
        if (!title || !message) {
            return res.status(400).json({ error: "Title and Message fields are required." });
        }

        // SQL Update statement using parameter positioning ($1, $2, etc.) to target the specific row safely
        const updateQuery = `
            UPDATE announcements 
            SET title = $1, 
                message = $2, 
                target_audience = $3, 
                status = $4, 
                published_date = $5
            WHERE id = $6
            RETURNING *;
        `;

        const finalAudience = target_audience ? target_audience.toUpperCase() : 'ALL';
        const finalStatus = status ? status.toUpperCase() : 'ACTIVE';
        const finalPublishDate = published_date || null;

        const queryValues = [title, message, finalAudience, finalStatus, finalPublishDate, id];

        const result = await pool.query(updateQuery, queryValues);

        // Check if the announcement actually existed in the database
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Announcement record not found." });
        }

        // Return back the freshly edited row back to React
        res.status(200).json(result.rows[0]);

    } catch (err) {
        console.error("Database Announcement Update Error:", err.message);
        res.status(500).send('Failed to update the notification.');
    }
});

module.exports = router;