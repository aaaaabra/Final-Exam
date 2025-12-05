const jwt = require('jsonwebtoken');

const createToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    process.env.JWT_SECRET || 'super-secret-key',
    {
      expiresIn: '7d',
    }
  );
};

const attachTokenCookie = (res, token) => {
  const secure = process.env.NODE_ENV === 'production';
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: secure ? 'none' : 'lax',
    secure,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

module.exports = {
  createToken,
  attachTokenCookie,
};

