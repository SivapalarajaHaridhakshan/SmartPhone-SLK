
// const express = require('express');

// const router = express.Router();

// const {
//     getAllListings,
//     getListingById,
//     createListing,
//     getMyListings,
//     updateListing,
//     deleteListing,
//     searchListings,
//     uploadListingImages,
//     deleteListingImage
// } = require('../controllers/listingController');

// // Upload images for a seller's own listing
// router.post(
//     '/:id/images',
//     authMiddleware,
//     sellerMiddleware,
//     checkListingOwnership,
//     upload.array('images', 5),
//     uploadListingImages 
// );

// // Delete an image from a seller's own listing
// router.delete(
//     '/:id/images/:imageId',
//     authMiddleware,
//     sellerMiddleware,
//     checkListingOwnership,
//     deleteListingImage
// );

// const authMiddleware = require('../middleware/authMiddleware');
// const sellerMiddleware = require('../middleware/sellerMiddleware');

// const checkListingOwnership = require('../middleware/checkListingOwnership');
// const upload = require('../middleware/uploadMiddleware');



// // Get all active smartphone listings
// router.get('/', getAllListings);

// // Get logged-in seller's own listings
// router.get('/my-listings', authMiddleware, sellerMiddleware, getMyListings);

// // Update a smartphone listing (Seller only)
// router.put('/:id', authMiddleware, sellerMiddleware, updateListing);

// // Delete a smartphone listing (Seller only)
// router.delete('/:id', authMiddleware, sellerMiddleware, deleteListing);

// // Search and filter smartphone listings
// router.get('/search', searchListings);

// // Get one smartphone listing by ID
// router.get('/:id', getListingById);

// // Create a new smartphone listing (Seller only)
// router.post('/', authMiddleware, sellerMiddleware, createListing);

// module.exports = router;

const express = require('express');

const router = express.Router();

// Controllers
const {
    getAllListings,
    getListingById,
    createListing,
    getMyListings,
    updateListing,
    deleteListing,
    searchListings,
    uploadListingImages,
    deleteListingImage
} = require('../controllers/listingController');

// Middleware
const authMiddleware = require('../middleware/authMiddleware');
const sellerMiddleware = require('../middleware/sellerMiddleware');
const checkListingOwnership = require('../middleware/checkListingOwnership');
const upload = require('../middleware/uploadMiddleware');

// Get all active smartphone listings
router.get('/', getAllListings);

// Get logged-in seller's own listings
router.get('/my-listings', authMiddleware, sellerMiddleware, getMyListings);

// Search and filter smartphone listings
router.get('/search', searchListings);

// Upload images for a seller's own listing
router.post(
    '/:id/images',
    authMiddleware,
    sellerMiddleware,
    checkListingOwnership,
    upload.array('images', 5),
    uploadListingImages
);

// Delete an image from a seller's own listing
router.delete(
    '/:id/images/:imageId',
    authMiddleware,
    sellerMiddleware,
    checkListingOwnership,
    deleteListingImage
);

// Update a smartphone listing (Seller only)
router.put('/:id', authMiddleware, sellerMiddleware, updateListing);

// Delete a smartphone listing (Seller only)
router.delete('/:id', authMiddleware, sellerMiddleware, deleteListing);

// Get one active listing by ID
router.get('/:id', getListingById);

// Create a new smartphone listing (Seller only)
router.post('/', authMiddleware, sellerMiddleware, createListing);

module.exports = router;
