
const pool = require('../config/db');

// Get all active smartphone listings
const getAllListings = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                l.listing_id,
                l.asking_price,
                l.condition,
                l.description,
                l.location,
                l.status,
                l.created_at,
                s.brand,
                s.model,
                s.ram_gb,
                s.storage_gb
            FROM listings l
            JOIN smartphones s
                ON l.smartphone_id = s.smartphone_id
            WHERE l.status = 'active'
            ORDER BY l.created_at DESC
        `);

        return res.status(200).json({
            count: result.rows.length,
            listings: result.rows
        });

    } catch (error) {
        console.error('Get listings error:', error);

        return res.status(500).json({
            message: 'Failed to retrieve listings.'
        });
    }
};


// Get one active listing by ID
const getListingById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(`
            SELECT
                l.*,
                s.brand,
                s.model,
                s.ram_gb,
                s.storage_gb
            FROM listings l
            JOIN smartphones s
                ON l.smartphone_id = s.smartphone_id
            WHERE l.listing_id = $1
            AND l.status = 'active'
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Listing not found.'
            });
        }

        return res.status(200).json({
            listing: result.rows[0]
        });

    } catch (error) {
        console.error('Get listing error:', error);

        return res.status(500).json({
            message: 'Failed to retrieve listing.'
        });
    }
};


// Create a new smartphone listing (Seller only)
const createListing = async (req, res) => {
    try {
        const {
            smartphone_id,
            asking_price,
            condition,
            description,
            location
        } = req.body;

        // Validate required fields
        if (
            !smartphone_id ||
            !asking_price ||
            !condition ||
            !location
        ) {
            return res.status(400).json({
                message: 'Smartphone ID, price, condition and location are required.'
            });
        }

        // Validate price
        if (
            Number(asking_price) <= 0 ||
            !Number.isFinite(Number(asking_price))
        ) {
            return res.status(400).json({
                message: 'Asking price must be a valid positive number.'
            });
        }

        // Validate condition
        const allowedConditions = ['Like New', 'Good', 'Fair', 'Poor'];

        if (!allowedConditions.includes(condition)) {
            return res.status(400).json({
                message: 'Invalid smartphone condition.'
            });
        }

        // Check smartphone exists
        const smartphoneResult = await pool.query(
            'SELECT smartphone_id FROM smartphones WHERE smartphone_id = $1',
            [smartphone_id]
        );

        if (smartphoneResult.rows.length === 0) {
            return res.status(404).json({
                message: 'Smartphone model not found.'
            });
        }

        // Insert listing
        const result = await pool.query(
            `INSERT INTO listings
            (seller_id, smartphone_id, asking_price, condition, description, location)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                req.user.id,
                smartphone_id,
                asking_price,
                condition,
                description || null,
                location
            ]
        );

        return res.status(201).json({
            message: 'Smartphone listing created successfully.',
            listing: result.rows[0]
        });

    } catch (error) {
        console.error('Create listing error:', error);

        return res.status(500).json({
            message: 'Failed to create smartphone listing.'
        });
    }
};


// Get all listings created by the logged-in seller
const getMyListings = async (req, res) => {
    try {
        const sellerId = req.user.id;

        const result = await pool.query(`
            SELECT
                l.listing_id,
                l.smartphone_id,
                l.asking_price,
                l.condition,
                l.description,
                l.location,
                l.status,
                l.created_at,
                s.brand,
                s.model,
                s.ram_gb,
                s.storage_gb
            FROM listings l
            JOIN smartphones s
                ON l.smartphone_id = s.smartphone_id
            WHERE l.seller_id = $1
            ORDER BY l.created_at DESC
        `, [sellerId]);

        return res.status(200).json({
            count: result.rows.length,
            listings: result.rows
        });

    } catch (error) {
        console.error('Get my listings error:', error);

        return res.status(500).json({
            message: 'Failed to retrieve your listings.'
        });
    }
};


// Update a smartphone listing (Owner seller only)
const updateListing = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            smartphone_id,
            asking_price,
            condition,
            description,
            location
        } = req.body;

        const sellerId = req.user.id;

        // Validate listing ID
        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Invalid listing ID.'
            });
        }

        // Validate required fields
        if (
            !smartphone_id ||
            asking_price === undefined ||
            !condition ||
            !location
        ) {
            return res.status(400).json({
                message: 'Smartphone ID, price, condition and location are required.'
            });
        }

        // Validate smartphone ID
        if (
            !/^\d+$/.test(String(smartphone_id)) ||
            Number(smartphone_id) <= 0
        ) {
            return res.status(400).json({
                message: 'Invalid smartphone ID.'
            });
        }

        // Validate price
        if (
            Number(asking_price) <= 0 ||
            !Number.isFinite(Number(asking_price))
        ) {
            return res.status(400).json({
                message: 'Asking price must be a valid positive number.'
            });
        }

        // Validate condition
        const allowedConditions = ['Like New', 'Good', 'Fair', 'Poor'];

        if (!allowedConditions.includes(condition)) {
            return res.status(400).json({
                message: 'Invalid smartphone condition.'
            });
        }

        // Check smartphone exists
        const smartphoneResult = await pool.query(
            'SELECT smartphone_id FROM smartphones WHERE smartphone_id = $1',
            [smartphone_id]
        );

        if (smartphoneResult.rows.length === 0) {
            return res.status(404).json({
                message: 'Smartphone model not found.'
            });
        }

        // Update only if the listing belongs to this seller
        const result = await pool.query(
            `UPDATE listings
             SET smartphone_id = $1,
                 asking_price = $2,
                 condition = $3,
                 description = $4,
                 location = $5
             WHERE listing_id = $6
             AND seller_id = $7
             RETURNING *`,
            [
                smartphone_id,
                asking_price,
                condition,
                description || null,
                location,
                id,
                sellerId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Listing not found or you do not own this listing.'
            });
        }

        return res.status(200).json({
            message: 'Smartphone listing updated successfully.',
            listing: result.rows[0]
        });

    } catch (error) {
        console.error('Update listing error:', error);

        return res.status(500).json({
            message: 'Failed to update smartphone listing.'
        });
    }
};


// Delete a smartphone listing (Owner seller only)
const deleteListing = async (req, res) => {
    try {
        const { id } = req.params;
        const sellerId = req.user.id;

        // Validate listing ID
        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return res.status(400).json({
                message: 'Invalid listing ID.'
            });
        }

        // Delete only if the listing belongs to this seller
        const result = await pool.query(
            `DELETE FROM listings
             WHERE listing_id = $1
             AND seller_id = $2
             RETURNING listing_id`,
            [id, sellerId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Listing not found or you do not own this listing.'
            });
        }

        return res.status(200).json({
            message: 'Smartphone listing deleted successfully.',
            listing_id: result.rows[0].listing_id
        });

    } catch (error) {
        console.error('Delete listing error:', error);

        return res.status(500).json({
            message: 'Failed to delete smartphone listing.'
        });
    }
};


// Search and filter smartphone listings
const searchListings = async (req, res) => {
    try {
        const {
            brand,
            model,
            min_price,
            max_price,
            condition,
            ram_gb,
            storage_gb,
            sort_by = 'newest',
            sort_order = 'DESC'
        } = req.query;

        const conditions = ["l.status = 'active'"];
        const values = [];

        const addFilter = (sql, value) => {
            values.push(value);
            conditions.push(sql.replace('?', `$${values.length}`));
        };

        if (brand) {
            addFilter('s.brand ILIKE ?', `%${brand}%`);
        }

        if (model) {
            addFilter('s.model ILIKE ?', `%${model}%`);
        }

        if (min_price !== undefined) {
            if (!Number.isFinite(Number(min_price)) || Number(min_price) < 0) {
                return res.status(400).json({
                    message: 'Invalid minimum price.'
                });
            }
            addFilter('l.asking_price >= ?', Number(min_price));
        }

        if (max_price !== undefined) {
            if (!Number.isFinite(Number(max_price)) || Number(max_price) < 0) {
                return res.status(400).json({
                    message: 'Invalid maximum price.'
                });
            }
            addFilter('l.asking_price <= ?', Number(max_price));
        }

        if (
            min_price !== undefined &&
            max_price !== undefined &&
            Number(min_price) > Number(max_price)
        ) {
            return res.status(400).json({
                message: 'Minimum price cannot exceed maximum price.'
            });
        }

        const validConditions = ['Like New', 'Good', 'Fair', 'Poor'];

        if (condition) {
            if (!validConditions.includes(condition)) {
                return res.status(400).json({
                    message: 'Invalid smartphone condition.'
                });
            }
            addFilter('l.condition = ?', condition);
        }

        if (ram_gb !== undefined) {
            if (!Number.isInteger(Number(ram_gb)) || Number(ram_gb) <= 0) {
                return res.status(400).json({
                    message: 'Invalid RAM value.'
                });
            }
            addFilter('s.ram_gb = ?', Number(ram_gb));
        }

        if (storage_gb !== undefined) {
            if (!Number.isInteger(Number(storage_gb)) || Number(storage_gb) <= 0) {
                return res.status(400).json({
                    message: 'Invalid storage value.'
                });
            }
            addFilter('s.storage_gb = ?', Number(storage_gb));
        }

        const sortColumns = {
            newest: 'l.created_at',
            price: 'l.asking_price'
        };

        if (!sortColumns[sort_by]) {
            return res.status(400).json({
                message: 'Invalid sort option. Use newest or price.'
            });
        }

        const order = sort_order.toUpperCase();

        if (!['ASC', 'DESC'].includes(order)) {
            return res.status(400).json({
                message: 'Invalid sort order. Use ASC or DESC.'
            });
        }

        const query = `
            SELECT
                l.listing_id,
                l.asking_price,
                l.condition,
                l.description,
                l.location,
                l.created_at,
                s.brand,
                s.model,
                s.ram_gb,
                s.storage_gb,
                u.full_name AS seller_name
            FROM listings l
            JOIN smartphones s
                ON l.smartphone_id = s.smartphone_id
            JOIN users u
                ON l.seller_id = u.user_id
            WHERE ${conditions.join(' AND ')}
            ORDER BY ${sortColumns[sort_by]} ${order}
        `;

        const result = await pool.query(query, values);

        return res.status(200).json({
            count: result.rowCount,
            listings: result.rows
        });

    } catch (error) {
        console.error('Search listings error:', error);

        return res.status(500).json({
            message: 'Server error while searching listings.'
        });
    }
};


// Export all listing controllers
module.exports = {
    getAllListings,
    getListingById,
    createListing,
    getMyListings,
    updateListing,
    deleteListing,
    searchListings
};
