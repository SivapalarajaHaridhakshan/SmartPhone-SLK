
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Routes
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const listingRoutes = require('./src/routes/listingRoutes');
const reportRoutes = require('./src/routes/reportRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded smartphone images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Authentication Routes
app.use('/api/auth', authRoutes);

// User Routes
app.use('/api/users', userRoutes);

// Smartphone Listing Routes
app.use('/api/listings', listingRoutes);

// Reports Routes
app.use('/api/reports', reportRoutes);

// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to SmartPhone-SLK API!',
        status: 'Backend server is running'
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`SmartPhone-SLK server running on port ${PORT}`);
});
