const sellerMiddleware = (req, res, next) => {
    if (!req.user || req.user.role !== 'seller') {
        return res.status(403).json({
            message: 'Access denied. Only sellers can perform this action.'
        });
    }

    next();
};

module.exports = sellerMiddleware;