const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { createToken, attachTokenCookie } = require('../utils/token');
const { verifyGoogleToken } = require('../services/googleAuth');

const respondWithToken = (res, user, status = 200) => {
  const token = createToken(user);
  attachTokenCookie(res, token);
  return res.status(status).json({
    token,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
      favoriteSport: user.favoriteSport,
      provider: user.provider,
    },
  });
};

const register = async (req, res, next) => {
  try {
    const { name, email, password, favoriteSport } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      passwordHash,
      favoriteSport: favoriteSport || 'basketball',
      provider: 'local',
    });

    return respondWithToken(res, user, 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user || !user.passwordHash) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    return respondWithToken(res, user);
  } catch (error) {
    next(error);
  }
};

const googleLogin = async (req, res, next) => {
  try {
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ message: 'Missing Google credential' });
    }

    const payload = await verifyGoogleToken(credential);
    const { sub: googleId, email, name, picture } = payload;

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name: name || 'Sports Fan',
        email,
        provider: 'google',
        googleId,
        favoriteSport: 'soccer',
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      user.provider = 'google';
      await user.save();
    }

    return respondWithToken(res, user);
  } catch (error) {
    next(error);
  }
};

const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.json({ user });
  } catch (error) {
    next(error);
  }
};

const logout = async (_req, res) => {
  res.clearCookie('token');
  return res.json({ message: 'Logged out' });
};

module.exports = {
  register,
  login,
  googleLogin,
  me,
  logout,
};


