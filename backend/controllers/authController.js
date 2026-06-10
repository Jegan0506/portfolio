const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * POST /api/auth/login
 * Admin login — compares against env-based credentials (no Admin model needed).
 */
const login = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  try {
    // Admin credentials stored in environment variables
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

    if (username !== adminUsername) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // If no hash is set, allow plain-text comparison for dev (NOT for production)
    let isMatch = false;
    if (adminPasswordHash) {
      isMatch = await bcrypt.compare(password, adminPasswordHash);
    } else {
      // Development fallback
      isMatch = password === (process.env.ADMIN_PASSWORD || 'admin123');
    }

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { username: adminUsername, role: 'admin' },
      process.env.JWT_SECRET || 'your_jwt_secret_key',
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    res.json({
      message: 'Login successful.',
      token,
      admin: { username: adminUsername, role: 'admin' },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during authentication.' });
  }
};

/**
 * GET /api/auth/verify
 * Verify token validity (used for persistent login check).
 */
const verify = (req, res) => {
  res.json({ valid: true, admin: req.admin });
};

module.exports = { login, verify };
