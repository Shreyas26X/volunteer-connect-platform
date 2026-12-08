const express = require('express');
const router = express.Router();

const auth = require('../middleware/auth');
const {
  getUserProfile,
  updateUserProfile,
  registerUser,
  loginUser
} = require('../controllers/userController');

router.get('/profile', auth, getUserProfile);
router.put('/profile', auth, updateUserProfile);
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
