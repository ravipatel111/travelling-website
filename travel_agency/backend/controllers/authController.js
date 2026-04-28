const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const axios = require('axios');
const { validationResult } = require('express-validator');
const User = require('../models/User');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const issueToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const userResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  provider: user.provider,
});

// ─── Register ────────────────────────────────────────────────────
exports.register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'Email already registered' });

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = await User.create({ name, email, password: hashedPassword, provider: 'local' });

    const token = issueToken(user);
    res.status(201).json({ token, user: userResponse(user) });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// ─── Login ───────────────────────────────────────────────────────
exports.login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: 'Invalid email or password' });

    if (user.provider !== 'local' || !user.password) {
      return res.status(400).json({ msg: `Please sign in with ${user.provider}` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid email or password' });

    const token = issueToken(user);
    res.json({ token, user: userResponse(user) });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ msg: 'Server error' });
  }
};

// ─── Google OAuth ─────────────────────────────────────────────────
exports.googleLogin = async (req, res) => {
  const { credential } = req.body; // ID token from GoogleLogin component

  if (!credential) return res.status(400).json({ msg: 'No credential provided' });

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const { name, email, picture } = ticket.getPayload();

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ name, email, avatar: picture, provider: 'google' });
    } else if (user.provider !== 'google') {
      return res.status(400).json({ msg: 'Email already registered with password. Please login normally.' });
    }

    const token = issueToken(user);
    res.json({ token, user: userResponse(user) });
  } catch (err) {
    console.error('Google login error:', err);
    res.status(400).json({ msg: 'Google sign in failed', error: err.message });
  }
};

// ─── Facebook OAuth ───────────────────────────────────────────────
exports.facebookLogin = async (req, res) => {
  const { accessToken, userID } = req.body;

  if (!accessToken || !userID) return res.status(400).json({ msg: 'Missing Facebook credentials' });

  try {
    const fbRes = await axios.get(
      `https://graph.facebook.com/v18.0/${userID}?fields=id,name,email,picture&access_token=${accessToken}`
    );
    const { name, email, picture } = fbRes.data;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email: email || `fb_${userID}@facebook.com`,
        avatar: picture?.data?.url || '',
        provider: 'facebook',
      });
    }

    const token = issueToken(user);
    res.json({ token, user: userResponse(user) });
  } catch (err) {
    console.error('Facebook login error:', err);
    res.status(400).json({ msg: 'Facebook sign in failed', error: err.message });
  }
};

// ─── Get current user (protected) ────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json({ user: userResponse(user) });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
