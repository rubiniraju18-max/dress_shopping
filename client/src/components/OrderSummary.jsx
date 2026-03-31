import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import { createOrder } from '../api/orders';
import { createPaymentIntent } from '../api/payment';
import toast from 'react-hot-toast';
import { formatPrice } from '../utils/helpers';
import { LoadingSpinner } from './Loader';

export const OrderSummary = ({ cartItems, totalPrice }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    country: '',
    zipCode: ''
  });

  const handleAddressChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value
    });
  };

  const handleCreateOrder = async () => {
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.country) {
      toast.error('Please fill all shipping details');
      return;
    }

    setIsProcessing(true);
    try {
      // Create order
      const orderResponse = await createOrder({
        items: cartItems.map(item => ({
          product: item.product,
          quantity: item.quantity,
          size: item.size,
          price: item.price
        })),
        shippingAddress,
        totalAmount: totalPrice
      });

      const orderId = orderResponse.data.order._id;

      // Create payment intent
      const paymentResponse = await createPaymentIntent({
        items: cartItems,
        totalAmount: totalPrice,
        orderId
      });

      // Store order data for checkout
      sessionStorage.setItem('orderId', orderId);
      sessionStorage.setItem('clientSecret', paymentResponse.data.clientSecret);

      // Navigate to checkout
      navigate('/checkout', { state: { orderId, clientSecret: paymentResponse.data.clientSecret } });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

      <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span className="text-primary">{formatPrice(totalPrice)}</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <h3 className="font-semibold">Shipping Address</h3>
        <input
          type="text"
          name="street"
          placeholder="Street Address"
          value={shippingAddress.street}
          onChange={handleAddressChange}
          className="input"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={shippingAddress.city}
            onChange={handleAddressChange}
            className="input"
          />
          <input
            type="text"
            name="zipCode"
            placeholder="Zip Code"
            value={shippingAddress.zipCode}
            onChange={handleAddressChange}
            className="input"
          />
        </div>
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={shippingAddress.country}
          onChange={handleAddressChange}
          className="input"
        />
      </div>

      <button
        onClick={handleCreateOrder}
        disabled={isProcessing}
        className="btn btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isProcessing ? <LoadingSpinner size="sm" /> : 'Proceed to Payment'}
      </button>
    </div>
  );
};
