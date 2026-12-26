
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


// Centralized error handling
app.use((err, req, res, next) => {
    console.error('API Error:', err.message);

  if (err.name === 'MulterError') {
    return res.status(400).json({
        message:
            err.code === 'LIMIT_FILE_SIZE'
                ? 'Each image must be 5 MB or smaller.'
                : ['LIMIT_FILE_COUNT', 'LIMIT_UNEXPECTED_FILE'].includes(err.code)
                    ? 'You can upload a maximum of 5 images.'
                    : 'Image upload failed.'
    });
}

    if (
        err.message === 'Only JPG, JPEG, PNG and WEBP images are allowed.'
    ) {
        return res.status(400).json({
            message: err.message
        });
    }

    return res.status(500).json({
        message: 'Internal server error.'
    });
});


app.listen(PORT, () => {
    console.log(`SmartPhone-SLK server running on port ${PORT}`);
});
