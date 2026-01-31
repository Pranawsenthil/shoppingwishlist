import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import WishlistItemCard from '../components/WishlistItemCard';
import api from '../services/api';

const Dashboard = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWishlistItems = async () => {
      try {
        const response = await api.get('/wishlist');
        setWishlistItems(response.data);
      } catch (error) {
        setError('Failed to fetch wishlist items');
      }
    };
    fetchWishlistItems();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/wishlist/${id}`);
      setWishlistItems(wishlistItems.filter(item => item._id !== id));
    } catch (error) {
      setError('Failed to delete item');
    }
  };

  return (
    <div className="container p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">My Wishlist</h2>
        <Link
          to="/add-wishlist-item"
          className="btn btn-secondary"
        >
          Add Item
        </Link>
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3">
        {wishlistItems.map(item => (
          <WishlistItemCard key={item._id} item={item} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
