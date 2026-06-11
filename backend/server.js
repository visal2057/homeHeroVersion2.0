const express = require('express');
const cors = require('cors');
// 1. Import your database connection pool (adjust the path to match your project structure)
const pool = require('./config/db'); 

// IMPORT YOUR NEW USER ROUTES FILE
const userRoutes = require('./routes/users');
// IMPORT THE NEW ANNOUNCEMENTS ROUTE FILE
const announcementRoutes = require('./routes/announcements');

const app = express();
const PORT = 5000;

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());

// REGISTER THE USER MANAGEMENT ROUTER MIDDLEWARE WITH ITS BASE API URL PATH
app.use('/api/admin/users', userRoutes);
// REGISTER THE ANNOUNCEMENTS ROUTER MIDDLEWARE WITH ITS BASE API URL PATH
app.use('/api/admin/announcements', announcementRoutes);

// GET Route to fetch complaints from the actual database
app.get('/api/admin/complaints', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM complaints ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// NEW GET Route to fetch live data from the bookings table
app.get('/api/bookings', async (req, res) => {
    try {
        // Querying all columns from your local PostgreSQL bookings table 
        // and ordering them so the newest records appear at the top
        const result = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
        
        // Return the rows back as an array of JSON objects to your React frontend
        res.json(result.rows);
    } catch (err) {
        console.error("Database Bookings Fetch Error:", err.message);
        res.status(500).send('Server Database Error');
    }
});

// 2. Updated POST Route for AUTHENTICATION using your actual Database
app.post('/api/auth/login', async (req, res) => {
    const { identifier, password } = req.body;

    try {
        // Query the DB: Search if the identifier matches either the username OR email column
        // CRITICAL: Replace 'users' with your exact database table name if it is different
        const userQuery = await pool.query(
            'SELECT * FROM users WHERE username = $1 OR email = $1',
            [identifier]
        );

        // If no user is found with that username/email
        if (userQuery.rows.length === 0) {
            return res.status(401).json({ message: "Invalid username/email or password." });
        }

        const user = userQuery.rows[0];

        // Plain-text password check (Perfect for beginner development/testing)
        // Note: Once you add encryption later, you'll swap this with bcrypt.compare()
        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid username/email or password." });
        }

        // Authentication successful! Send the structural columns back to React
        return res.status(200).json({
            message: "Success",
            user: {
                username: user.username,
                email: user.email,
                role: user.role // Ensures it reads 'SYSTEM_ADMIN' or 'VERIFICATION_ADMIN' from the row
            }
        });

    } catch (err) {
        console.error('Database Auth Error:', err.message);
        res.status(500).json({ message: "Internal server database error." });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running smoothly on http://localhost:${PORT}`);
});

// =========================================================================
// PIPELINE SCHEDULER BACKROUND WORKER
// =========================================================================
// This task loop executes every 60 seconds to scan the database for 
// announcements whose release times have arrived, updating their status.
setInterval(async () => {
    try {
        const checkQuery = `
            UPDATE announcements 
            SET status = 'ACTIVE' 
            WHERE status = 'SCHEDULED' AND published_date <= CURRENT_TIMESTAMP
            RETURNING id, title;
        `;
        
        const result = await pool.query(checkQuery);
        
        if (result.rowCount > 0) {
            console.log(`[Pipeline Sync] Automatically activated ${result.rowCount} scheduled announcements.`);
            result.rows.forEach(row => {
                console.log(` -> Active Now: ID #${row.id} - "${row.title}"`);
            });
        }
    } catch (err) {
        console.error('[Pipeline Sync Error] Failed running schedule automation check:', err.message);
    }
}, 60000);