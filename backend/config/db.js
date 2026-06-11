const { Pool } = require('pg');

// This setup connects to your local PostgreSQL instance
const pool = new Pool({
    user: 'postgres',          // Your default PostgreSQL username
    host: 'localhost',         // Running locally
    database: 'homehero_db',   // We will create this database name next
    password: 'vihas123', // Replace this with your actual local PostgreSQL password
    port: 5432,                // Default PostgreSQL port
});

/* NOTE FOR VIHAS: 
  Right now, we are exporting this pool configuration. 
  When you are ready to query real tables, we will use:
  const result = await pool.query('SELECT * FROM complaints');
*/

module.exports = pool;