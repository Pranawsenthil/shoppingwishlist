const WishlistItem = require('../models/WishlistItem');
const User = require('../models/User');

// @desc    Get wishlist items
// @route   GET /api/wishlist
// @access  Private
const getWishlistItems = async (req, res) => {
  const wishlistItems = await WishlistItem.find({ user: req.user.id });
  res.status(200).json(wishlistItems);
};

// @desc    Create wishlist item
// @route   POST /api/wishlist
// @access  Private
const createWishlistItem = async (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: 'Please add a name' });
  }

  const wishlistItem = await WishlistItem.create({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    link: req.body.link,
    user: req.user.id,
  });

  res.status(200).json(wishlistItem);
};

// @desc    Update wishlist item
// @route   PUT /api/wishlist/:id
// @access  Private
const updateWishlistItem = async (req, res) => {
  const wishlistItem = await WishlistItem.findById(req.params.id);

  if (!wishlistItem) {
    return res.status(404).json({ message: 'Wishlist item not found' });
  }

  // Check for user
  if (!req.user) {
    return res.status(401).json({ message: 'User not found' });
  }

  // Make sure the logged in user matches the wishlist item user
  if (wishlistItem.user.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized' });
  }

  const updatedWishlistItem = await WishlistItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.status(200).json(updatedWishlistItem);
};

// @desc    Delete wishlist item
// @route   DELETE /api/wishlist/:id
// @access  Private
const deleteWishlistItem = async (req, res) => {
  const wishlistItem = await WishlistItem.findById(req.params.id);

  if (!wishlistItem) {
    return res.status(404).json({ message: 'Wishlist item not found' });
  }

  // Check for user
  if (!req.user) {
    return res.status(401).json({ message: 'User not found' });
  }

  // Make sure the logged in user matches the wishlist item user
  if (wishlistItem.user.toString() !== req.user.id) {
    return res.status(401).json({ message: 'User not authorized' });
  }

  await wishlistItem.deleteOne();

  res.status(200).json({ id: req.params.id });
};

module.exports = {
  getWishlistItems,
  createWishlistItem,
  updateWishlistItem,
  deleteWishlistItem,
};
