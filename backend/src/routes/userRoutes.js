
const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const {
    getAllUsers,
    updateUserRole,
    deleteUser
} = require('../controllers/userController');

// Get logged-in user's profile
router.get('/profile', authMiddleware, (req, res) => {
    res.status(200).json({
        message: 'User profile accessed successfully.',
        user: req.user
    });
});

// Admin user management
router.get('/', authMiddleware, adminMiddleware, getAllUsers);
router.put('/:id/role', authMiddleware, adminMiddleware, updateUserRole);
router.delete('/:id', authMiddleware, adminMiddleware, deleteUser);

module.exports = router;

