const express = require('express');
const router = express.Router();
const { Pool } = require('pg');

// Assuming you have your PostgreSQL pool configured
const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // Your PostgreSQL connection string
});

// GET endpoint to fetch all bookings
router.get('/api/bookings', async (req, res) => {
  try {
    const queryText = `
      SELECT 
        booking_id,
        booking_reference,
        service_category,
        job_type,
        client_name,
        COALESCE(service_provider_name, 'Unassigned') as service_provider_name,
        job_description,
        amount,
        status,
        scheduled_weekday,
        TO_CHAR(start_time, 'HH:MI AM') as formatted_start,
        TO_CHAR(end_time, 'HH:MI AM') as formatted_end,
        created_at
      FROM bookings
      ORDER BY created_at DESC;
    `;
    
    const { rows } = await pool.query(queryText);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;