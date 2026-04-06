const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const {
  getUserProfile,
  registerUser,
  loginUser
} = require('../controllers/userController');

// ROUTES
router.get('/profile', auth, getUserProfile);
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;