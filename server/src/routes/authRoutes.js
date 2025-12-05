const express = require('express');
const authenticate = require('../middleware/auth');
const {
  register,
  login,
  googleLogin,
  me,
  logout,
} = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleLogin);
router.get('/me', authenticate, me);
router.post('/logout', authenticate, logout);

module.exports = router;


