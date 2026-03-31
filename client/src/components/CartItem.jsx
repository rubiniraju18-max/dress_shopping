import { useState } from 'react';
import { formatPrice } from '../utils/helpers';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="flex gap-4 p-4 border-b border-gray-200">
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded"
        />
      )}

      <div className="flex-1">
        <h4 className="font-semibold">{item.name}</h4>
        <p className="text-sm text-gray-600">Size: {item.size}</p>
        <p className="text-primary font-bold mt-2">{formatPrice(item.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQuantity(item.product, item.size, item.quantity - 1)}
          className="btn btn-outline p-2"
        >
          <FaMinus />
        </button>
        <span className="px-3">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.product, item.size, item.quantity + 1)}
          className="btn btn-outline p-2"
        >
          <FaPlus />
        </button>
      </div>

      <div className="flex flex-col items-end justify-between">
        <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
        <button
          onClick={() => onRemove(item.product, item.size)}
          className="btn btn-outline text-red-600 p-2"
        >
          <FaTrash />
        </button>
      </div>
    </div>
  );
};
