
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const listingRoutes = require('./src/routes/listingRoutes');


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
app.use('/api/auth', authRoutes);

// User Routes
app.use('/api/users', userRoutes);

// Smartphone Listing Routes
app.use('/api/listings', listingRoutes);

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
