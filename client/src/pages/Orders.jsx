import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getUserOrders } from '../api/orders';
import { formatPrice, formatDate } from '../utils/helpers';
import { PageLoader } from '../components/Loader';
import toast from 'react-hot-toast';

export const Orders = () => {
  const { user } = useSelector(state => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getUserOrders();
        setOrders(response.data);
      } catch (error) {
        toast.error('Failed to fetch orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <span className="text-gray-600 text-sm">Order ID</span>
                  <p className="font-semibold text-sm">{order._id.substring(0, 8)}...</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Date</span>
                  <p className="font-semibold">{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Status</span>
                  <p className={`font-semibold ${
                    order.orderStatus === 'delivered' ? 'text-green-600' :
                    order.orderStatus === 'cancelled' ? 'text-red-600' :
                    'text-yellow-600'
                  }`}>
                    {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                  </p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Total</span>
                  <p className="font-semibold text-primary">{formatPrice(order.totalAmount)}</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold mb-2">Items</h4>
                <div className="space-y-2">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm text-gray-600">
                      <span>{item.product?.name} (Size: {item.size})</span>
                      <span>x{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
