const mongoose = require('mongoose');

const wishlistItemSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  name: {
    type: String,
    required: [true, 'Please add a name'],
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
  },
  link: {
    type: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('WishlistItem', wishlistItemSchema);
