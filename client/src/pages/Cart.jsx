import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity } from '../store/cartSlice';
import { CartItem } from '../components/CartItem';
import { OrderSummary } from '../components/OrderSummary';
import { formatPrice } from '../utils/helpers';

export const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalPrice } = useSelector(state => state.cart);

  const handleUpdateQuantity = (product, size, quantity) => {
    dispatch(updateQuantity({ product, size, quantity }));
  };

  const handleRemove = (product, size) => {
    dispatch(removeFromCart({ product, size }));
  };

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Add some dresses to get started</p>
          <Link to="/shop" className="btn btn-primary inline-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md">
            {items.map((item, idx) => (
              <CartItem
                key={idx}
                item={item}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <OrderSummary cartItems={items} totalPrice={totalPrice} />
        </div>
      </div>
    </div>
  );
};
