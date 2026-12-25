
const pool = require('../config/db');

const checkListingOwnership = async (req, res, next) => {
    try {
        const { id } = req.params;

        // Validate listing ID
        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Invalid listing ID.'
            });
        }

        // Check whether this listing belongs to the logged-in seller
        const result = await pool.query(
            `SELECT listing_id
             FROM listings
             WHERE listing_id = $1
             AND seller_id = $2`,
            [id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Listing not found or you do not own this listing.'
            });
        }

        next();

    } catch (error) {
        console.error('Listing ownership check error:', error);

        return res.status(500).json({
            message: 'Failed to verify listing ownership.'
        });
    }
};

module.exports = checkListingOwnership;

