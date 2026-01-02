const jwt = require('jsonwebtoken');

// Simulate AWS Lambda behavior locally
const login = async (req, res) => {
  const { username, password } = req.body;

  // Mock validation
  if (username === 'admin' && password === 'password') {
    const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, user: { username } });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

module.exports = { login };
