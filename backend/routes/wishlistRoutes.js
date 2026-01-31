const express = require('express');
const router = express.Router();
const {
  getWishlistItems,
  createWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
} = require('../controllers/wishlistController');

const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getWishlistItems).post(protect, createWishlistItem);
router.route('/:id').put(protect, updateWishlistItem).delete(protect, deleteWishlistItem);

module.exports = router;
