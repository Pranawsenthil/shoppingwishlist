import React from 'react';
import { Link } from 'react-router-dom';

const WishlistItemCard = ({ item, onDelete }) => {
  return (
    <div className="card">
      <h3 className="text-lg font-bold">{item.name}</h3>
      <p className="text-gray-600">{item.description}</p>
      {item.price && <p className="text-green-600 font-semibold">${item.price}</p>}
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Item
        </a>
      )}
      <div className="mt-4 flex space-x-2">
        <Link
          to={`/edit-wishlist-item/${item._id}`}
          className="btn btn-primary"
        >
          Edit
        </Link>
        <button
          onClick={() => onDelete(item._id)}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default WishlistItemCard;
