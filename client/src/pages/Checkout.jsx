import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { confirmPayment } from '../api/payment';
import { clearCart } from '../store/cartSlice';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { LoadingSpinner } from '../components/Loader';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ clientSecret, orderId, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    try {
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)
        }
      });

      if (error) {
        toast.error(error.message);
        setIsProcessing(false);
        return;
      }

      // Payment succeeded, confirm on backend
      if (paymentIntent.status === 'succeeded') {
        await confirmPayment({
          paymentIntentId: paymentIntent.id,
          orderId
        });

        toast.success('Payment successful!');
        onSuccess();
      }
    } catch (error) {
      toast.error('Payment failed');
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement
        options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4'
              }
            },
            invalid: {
              color: '#9e2146'
            }
          }
        }}
      />
      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="btn btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isProcessing ? <LoadingSpinner size="sm" /> : 'Pay Now'}
      </button>
    </form>
  );
};

export const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [clientSecret, setClientSecret] = useState('');
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    const orderId = sessionStorage.getItem('orderId');
    const clientSecret = sessionStorage.getItem('clientSecret');

    if (!orderId || !clientSecret) {
      toast.error('Invalid checkout session');
      navigate('/cart');
      return;
    }

    setOrderId(orderId);
    setClientSecret(clientSecret);
    setIsLoading(false);
  }, [navigate]);

  const handlePaymentSuccess = () => {
    dispatch(clearCart());
    sessionStorage.removeItem('orderId');
    sessionStorage.removeItem('clientSecret');
    navigate('/orders');
  };

  if (isLoading) return <div className="container py-16"><LoadingSpinner /></div>;

  return (
    <div className="container py-8 md:flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-md p-8 w-full md:w-96">
        <h1 className="text-2xl font-bold mb-6">Complete Your Payment</h1>

        {clientSecret && (
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm
              clientSecret={clientSecret}
              orderId={orderId}
              onSuccess={handlePaymentSuccess}
            />
          </Elements>
        )}

        <p className="text-sm text-gray-600 mt-4">
          🔒 Your payment information is secure and encrypted
        </p>
      </div>
    </div>
  );
};
