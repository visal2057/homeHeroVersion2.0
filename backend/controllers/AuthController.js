// backend/controllers/authController.js
const db = require('../config/db');

/**
 * Handles user login by checking username or email against the PostgreSQL database
 */
const loginUser = async (req, res) => {
  const { identifier, password } = req.body;

  // 1. Edge-case safety check: Validate that fields aren't completely empty
  if (!identifier || !password) {
    return res.status(400).json({ message: 'Please provide both username/email and a password.' });
  }

  try {
    // Standardize input by stripping accidental spaces and forcing lowercase
    const cleanIdentifier = identifier.toLowerCase().trim();

    // 2. Query the PostgreSQL table for a match on username OR email
    // LOWER() makes the check case-insensitive in the database as well
    const queryText = `
      SELECT userid, username, email, password, role, status 
      FROM users 
      WHERE (LOWER(username) = $1 OR LOWER(email) = $1) 
      LIMIT 1
    `;
    
    // Using [cleanIdentifier] as a parameterized token safely prevents SQL Injection
    const result = await db.query(queryText, [cleanIdentifier]);

    // 3. If no user records match, return a clean 401 Unauthorized status
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid username/email or password.' });
    }

    const user = result.rows[0];

    // 4. Check if the account status is active before letting them log in
    if (user.status !== 'ACTIVE') {
      return res.status(403).json({ message: 'Your account is currently inactive or suspended.' });
    }

    // 5. Compare the plain-text passwords (we'll swap this with secure bcrypt hashing later)
    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid username/email or password.' });
    }

    // 6. Success! Send a clean JSON payload back to the frontend containing their dashboard role
    return res.status(200).json({
      message: 'Authentication successful!',
      user: {
        id: user.userid,
        username: user.username,
        email: user.email,
        role: user.role // Returns 'SYSTEM_ADMIN' or 'VERIFICATION_ADMIN'
      }
    });

  } catch (error) {
    console.error('Database query error during authentication:', error);
    return res.status(500).json({ message: 'Internal server error. Please try again later.' });
  }
};

module.exports = { loginUser };