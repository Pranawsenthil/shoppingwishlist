import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AddWishlistItemForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    link: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/wishlist', formData);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <div className="container p-4">
      <h2 className="text-2xl font-bold mb-4">Add Wishlist Item</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="card">
        <div className="mb-4">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Link</label>
          <input
            type="url"
            name="link"
            value={formData.link}
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
        >
          Add Item
        </button>
      </form>
    </div>
  );
};

export default AddWishlistItemForm;
