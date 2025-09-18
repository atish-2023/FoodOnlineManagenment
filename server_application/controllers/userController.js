// server_application/controllers/userController.js


const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require("../models/Users");
const AdminInfo = require('../models/AdminInfo');
const CustomerInfo = require('../models/CustomerInfo');
const DeliveryStaffInfo = require('../models/DeliveryStaffInfo');

const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';

const Users = require("../models/Users");


exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, role = 'customer' } = req.body;
        
        // Enhanced input validation
        if (!name?.trim()) {
            return res.status(400).json({ message: 'Full name is required' });
        }
        if (!email?.trim()) {
            return res.status(400).json({ message: 'Email address is required' });
        }
        if (!password?.trim()) {
            return res.status(400).json({ message: 'Password is required' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }
        
        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Please provide a valid email address' });
        }
        
        // Role validation
        const validRoles = ['admin', 'customer', 'delivery'];
        const normalizedRole = (role || 'customer').toLowerCase().trim();
        if (!validRoles.includes(normalizedRole)) {
            return res.status(400).json({ message: 'Invalid role selected. Please choose Admin, Customer, or Delivery Staff' });
        }

        // Check if email already exists
        const existing = await User.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({ message: 'An account with this email already exists' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(12);
        const hashed = await bcrypt.hash(password, salt);

        // Use transaction to ensure both user and role-specific document are created
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            // Create user document
            const user = new User({ 
                name: name.trim(), 
                email: email.toLowerCase().trim(), 
                password: hashed, 
                role: normalizedRole 
            });
            await user.save({ session });

            // Create role-specific document in correct collection
            let roleDoc;
            const roleData = { user: user._id, name: user.name, email: user.email };
            
            switch (normalizedRole) {
                case 'admin':
                    roleDoc = new AdminInfo(roleData);
                    break;
                case 'delivery':
                    roleDoc = new DeliveryStaffInfo(roleData);
                    break;
                default: // customer
                    roleDoc = new CustomerInfo(roleData);
                    break;
            }
            
            await roleDoc.save({ session });

            // Commit the transaction
            await session.commitTransaction();
            session.endSession();

            // Generate JWT token
            const token = jwt.sign(
                { id: user._id, role: user.role, email: user.email }, 
                JWT_SECRET, 
                { expiresIn: '7d' }
            );

            return res.status(201).json({
                message: 'Account created successfully! Welcome to FoodieWorld!',
                user: { 
                    id: user._id, 
                    name: user.name, 
                    email: user.email, 
                    role: user.role 
                },
                token
            });
        } catch (err) {
            // Rollback transaction on error
            await session.abortTransaction();
            session.endSession();
            throw err;
        }
    } catch (err) {
        console.error('Registration error:', err);
        
        // Handle specific MongoDB errors
        if (err.code === 11000) {
            return res.status(409).json({ message: 'An account with this email already exists' });
        }
        
        if (err.name === 'ValidationError') {
            const errors = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({ message: errors.join(', ') });
        }
        
        return res.status(500).json({ message: 'Registration failed. Please try again later.' });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Enhanced input validation
        if (!email?.trim()) {
            return res.status(400).json({ message: 'Email address is required' });
        }
        if (!password?.trim()) {
            return res.status(400).json({ message: 'Password is required' });
        }
        
        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: 'Please provide a valid email address' });
        }

        // Find user by email
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user._id, role: user.role, email: user.email }, 
            JWT_SECRET, 
            { expiresIn: '7d' }
        );
        
        // Return success response with user data and token
        return res.status(200).json({
            message: 'Login successful! Welcome back!',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        console.error('Login error:', err);
        
        // Handle specific errors
        if (err.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid request format' });
        }
        
        return res.status(500).json({ message: 'Login failed. Please try again later.' });
    }
};




// get users details 


exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password'); // exclude password
        res.json(users);
    } catch (err) {
        console.error("Get users error:", err);
        res.status(500).json({ message: "Server error" });
    }
};

