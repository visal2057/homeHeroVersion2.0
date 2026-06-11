const pool = require('./config/db');

async function testConnection() {
    try {
        console.log("🔄 Attempting to connect to PostgreSQL...");
        
        // We run a simple built-in SQL command to ask PostgreSQL for the current time
        const res = await pool.query('SELECT NOW();');
        
        console.log("✅ Success! Connected to PostgreSQL database.");
        console.log("📅 Server Time from Database:", res.rows[0].now);
        
    } catch (error) {
        console.error("❌ Database connection failed!");
        console.error("⚠️ Error details:", error.message);
    } finally {
        // This closes the test connection so the program stops running cleanly
        await pool.end();
    }
}

testConnection();