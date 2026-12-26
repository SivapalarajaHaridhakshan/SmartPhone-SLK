
const pool = require('../config/db');

// Get all registered users (Admin only)
const getAllUsers = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                user_id,
                full_name,
                email,
                role,
                created_at
            FROM users
            ORDER BY user_id ASC
        `);

        res.status(200).json({
            count: result.rows.length,
            users: result.rows
        });

    } catch (error) {
        console.error('Get all users error:', error);
        res.status(500).json({
            message: 'Server error while retrieving users.'
        });
    }
};

// Update user role (Admin only)
const updateUserRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        const allowedRoles = ['buyer', 'seller', 'admin'];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: 'Invalid role. Choose buyer, seller, or admin.'
            });
        }

        if (Number(id) === Number(req.user.id)) {
            return res.status(400).json({
                message: 'You cannot change your own role.'
            });
        }

        const result = await pool.query(
            `UPDATE users
             SET role = $1
             WHERE user_id = $2
             RETURNING user_id, full_name, email, role`,
            [role, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        res.status(200).json({
            message: 'User role updated successfully.',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Update user role error:', error);
        res.status(500).json({
            message: 'Server error while updating user role.'
        });
    }
};

// Delete a user (Admin only)
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (Number(id) === Number(req.user.id)) {
            return res.status(400).json({
                message: 'You cannot delete your own account.'
            });
        }

        const result = await pool.query(
            `DELETE FROM users
             WHERE user_id = $1
             RETURNING user_id, full_name, email, role`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found.'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully.',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({
            message: 'Server error while deleting user.'
        });
    }
};

module.exports = {
    getAllUsers,
    updateUserRole,
    deleteUser
};
