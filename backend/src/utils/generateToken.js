const jwt = require('jsonwebtoken');

const generateToken = (res, userId) => {
  const secret = process.env.JWT_SECRET || 'super_secret_hotel_jwt_key_2026';
  const token = jwt.sign({ userId }, secret, {
    expiresIn: '30d',
  });

  // Also set httpOnly cookie for secure browser storage
  if (res && res.cookie) {
    res.cookie('jwt', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });
  }

  return token;
};

module.exports = generateToken;
