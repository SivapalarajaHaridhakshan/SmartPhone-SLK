
const express = require('express');

const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
    createReport
} = require('../controllers/reportController');

// Submit a report (Logged-in users)
router.post('/', authMiddleware, createReport);

module.exports = router;
