
const pool = require('../config/db');

// Submit a report for a smartphone listing
const createReport = async (req, res) => {
    try {
        const userId = req.user.id;
        const { listing_id, reason } = req.body;

        if (!listing_id || !reason || !reason.trim()) {
            return res.status(400).json({
                message: 'Listing ID and reason are required.'
            });
        }

        // Check whether the listing exists and is active
        const listingResult = await pool.query(
            `SELECT listing_id
             FROM listings
             WHERE listing_id = $1 AND status = 'active'`,
            [listing_id]
        );

        if (listingResult.rows.length === 0) {
            return res.status(404).json({
                message: 'Active listing not found.'
            });
        }

        // Prevent users from reporting their own listings
        const ownerResult = await pool.query(
            `SELECT seller_id
             FROM listings
             WHERE listing_id = $1`,
            [listing_id]
        );

        if (String(ownerResult.rows[0].seller_id) === String(userId)) {
            return res.status(403).json({
                message: 'You cannot report your own listing.'
            });
        }

        // Save the report
        const result = await pool.query(
            `INSERT INTO reports (user_id, listing_id, reason, status, created_at)
             VALUES ($1, $2, $3, $4, NOW())
             RETURNING *`,
            [userId, listing_id, reason.trim(), 'pending']
        );

        return res.status(201).json({
            message: 'Report submitted successfully.',
            report: result.rows[0]
        });

    } catch (error) {
        console.error('Create report error:', error);

        return res.status(500).json({
            message: 'Failed to submit report.'
        });
    }
};


// Get all reports (Admin only)
const getAllReports = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                r.report_id,
                r.user_id,
                u.full_name AS reporter_name,
                r.listing_id,
                s.brand,
                s.model,
                r.reason,
                r.status,
                r.created_at
            FROM reports r
            JOIN users u
                ON r.user_id = u.user_id
            JOIN listings l
                ON r.listing_id = l.listing_id
            JOIN smartphones s
                ON l.smartphone_id = s.smartphone_id
            ORDER BY r.created_at DESC
        `);

        return res.status(200).json({
            count: result.rows.length,
            reports: result.rows
        });

    } catch (error) {
        console.error('Get all reports error:', error);

        return res.status(500).json({
            message: 'Failed to retrieve reports.'
        });
    }
};


// Update report status (Admin only)
const updateReportStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = ['pending', 'reviewed', 'resolved'];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid status. Use pending, reviewed, or resolved.'
            });
        }

        const result = await pool.query(
            `UPDATE reports
             SET status = $1
             WHERE report_id = $2
             RETURNING *`,
            [status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Report not found.'
            });
        }

        return res.status(200).json({
            message: 'Report status updated successfully.',
            report: result.rows[0]
        });

    } catch (error) {
        console.error('Update report status error:', error);

        return res.status(500).json({
            message: 'Failed to update report status.'
        });
    }
};


// Delete report (Admin only)
const deleteReport = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `DELETE FROM reports
             WHERE report_id = $1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Report not found.'
            });
        }

        return res.status(200).json({
            message: 'Report deleted successfully.',
            report: result.rows[0]
        });

    } catch (error) {
        console.error('Delete report error:', error);

        return res.status(500).json({
            message: 'Failed to delete report.'
        });
    }
};


module.exports = {
    createReport,
    getAllReports,
    updateReportStatus,
    deleteReport
};
