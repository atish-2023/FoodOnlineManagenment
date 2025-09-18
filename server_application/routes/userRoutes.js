// server_application/routes/userRoutes.js

const express = require('express');
const router = express.Router();

// Import the necessary controllers
const { registerUser, loginUser, getAllUsers } = require('../controllers/userController');

// Import the necessary models
const User = require('../models/Users'); // if User.js is in ../models directory

router.post('/register', registerUser);
router.post('/login', loginUser);

// Define the route - use '/' since it's already mounted at '/api/users'
router.get('/', getAllUsers); // This will be accessible at /api/users

module.exports = router;