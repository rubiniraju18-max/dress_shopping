import { useState } from 'react';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { formatPrice, truncateText } from '../utils/helpers';

export const ProductCard = ({ product, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('M');

  const handleAddToCart = () => {
    onAddToCart({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      size: selectedSize,
      image: product.images[0]?.url
    });
  };

  return (
    <div className="card max-w-sm">
      <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-100 h-64">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">No image</div>
        )}
        {product.featured && (
          <div className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded text-sm">
            Featured
          </div>
        )}
      </div>

      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{truncateText(product.description, 60)}</p>

      <div className="mb-3">
        <span className="text-primary font-bold text-xl">{formatPrice(product.price)}</span>
        <span className="text-gray-500 text-sm ml-2">Stock: {product.stock}</span>
      </div>

      <div className="mb-3">
        <label className="text-sm font-medium">Size:</label>
        <select
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="input text-sm mt-1"
        >
          {product.sizes?.map(size => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={product.stock === 0}
        className="btn btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <FaShoppingCart /> Add to Cart
      </button>
    </div>
  );
};
