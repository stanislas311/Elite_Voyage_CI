const express = require('express');
const router = express.Router();
const {
  register,
  login,
  forgotPassword,
  resetPassword,
  updateProfile,
  changePassword,
} = require('../controllers/membresController');
const authMembre = require('../middleware/authMembre');

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.put('/profile', authMembre, updateProfile);
router.put('/password', authMembre, changePassword);

module.exports = router;