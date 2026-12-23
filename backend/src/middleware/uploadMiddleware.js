
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

// Store uploaded images
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../uploads/listings'));
    },

    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`;
        cb(null, uniqueName);
    }
});

// Allowed image formats
const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp'
];

// File validation
const fileFilter = (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG, JPEG, PNG and WEBP images are allowed.'));
    }
};

// Multer configuration
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 5
    }
});

module.exports = upload;
