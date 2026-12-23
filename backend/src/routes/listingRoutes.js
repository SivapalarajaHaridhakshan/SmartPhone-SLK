
const express = require('express');

const router = express.Router();

const {
    getAllListings,
    getListingById,
    createListing,
    getMyListings,
    updateListing,
    deleteListing,
    searchListings
} = require('../controllers/listingController');

const authMiddleware = require('../middleware/authMiddleware');
const sellerMiddleware = require('../middleware/sellerMiddleware');

// Get all active smartphone listings
router.get('/', getAllListings);

// Get logged-in seller's own listings
router.get('/my-listings', authMiddleware, sellerMiddleware, getMyListings);

// Update a smartphone listing (Seller only)
router.put('/:id', authMiddleware, sellerMiddleware, updateListing);

// Delete a smartphone listing (Seller only)
router.delete('/:id', authMiddleware, sellerMiddleware, deleteListing);

// Search and filter smartphone listings
router.get('/search', searchListings);

// Get one smartphone listing by ID
router.get('/:id', getListingById);

// Create a new smartphone listing (Seller only)
router.post('/', authMiddleware, sellerMiddleware, createListing);

module.exports = router;
