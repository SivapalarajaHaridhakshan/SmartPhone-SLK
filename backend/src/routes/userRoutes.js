
const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

// Get logged-in user's profile
router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({
        message: 'User profile accessed successfully.',
        user: req.user
    });
});

module.exports = router;

