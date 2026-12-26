
const adminMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({
            message: 'Access denied. Only administrators can perform this action.'
        });
    }

    next();
};

module.exports = adminMiddleware;
