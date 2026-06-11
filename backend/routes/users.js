const express = require('express');
const router = express.Router();

// Import your exact database connection pool instance from server.js config
const pool = require('../config/db'); 

// =========================================================================
// API ENDPOINT: FETCH ALL RELEVANT PLATFORM USERS
// =========================================================================
router.get('/', async (req, res) => {
  try {
    const queryText = `
      SELECT 
        u.userid, 
        u.username AS name, -- Aliasing username to 'name' to perfectly match your frontend array!
        u.email, 
        u.role, 
        u.status, 
        u.unique_token,
        COALESCE(c.is_verified, sp.is_verified) AS is_verified,
        COALESCE(c.is_online, sp.is_online) AS is_online,
        COALESCE(c.completed_jobs, sp.completed_jobs) AS completed_jobs,
        COALESCE(c.cancelled_jobs, sp.cancelled_jobs) AS cancelled_jobs,
        sp.category,
        sp.rejected_requests
      FROM public.users u
      LEFT JOIN public.clients c ON u.userid = c.userid
      LEFT JOIN public.service_providers sp ON u.userid = sp.userid
      WHERE u.role IN ('Client', 'Provider')
      ORDER BY u.userid DESC;
    `;
    
    const result = await pool.query(queryText);
    res.json(result.rows);
  } catch (err) {
    console.error("Database fetch error in users route:", err.message);
    res.status(500).json({ error: "Internal Database Server Error" });
  }
});

// =========================================================================
// API ENDPOINT: COMMIT ACCOUNT SUSPENSION
// =========================================================================
router.post('/ban', async (req, res) => {
  const { userid, duration } = req.body;
  try {
    const updateQuery = `
      UPDATE public.users 
      SET status = 'SUSPENDED' 
      WHERE userid = $1;
    `;
    await pool.query(updateQuery, [userid]);
    
    console.log(`User ${userid} suspended successfully for timeframe: ${duration}`);
    res.json({ success: true, message: "User status securely updated to SUSPENDED" });
  } catch (err) {
    console.error("Database update error in ban route:", err.message);
    res.status(500).json({ error: "Failed to process account suspension parameters" });
  }
});

module.exports = router;