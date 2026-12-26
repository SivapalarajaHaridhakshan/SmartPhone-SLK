
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

const {
    createReport,
    getAllReports,
    updateReportStatus,
    deleteReport
} = require('../controllers/reportController');

// Submit a report
router.post('/', authMiddleware, createReport);

// Admin report management
router.get('/', authMiddleware, adminMiddleware, getAllReports);
router.put('/:id/status', authMiddleware, adminMiddleware, updateReportStatus);
router.delete('/:id', authMiddleware, adminMiddleware, deleteReport);

module.exports = router;
