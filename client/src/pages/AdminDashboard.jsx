import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getAllOrders, updateOrderStatus } from '../api/orders';
import { getProducts, createProduct, deleteProduct } from '../api/products';
import { formatPrice, formatDate } from '../utils/helpers';
import { PageLoader, LoadingSpinner } from '../components/Loader';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';

export const AdminDashboard = () => {
  const { user } = useSelector(state => state.auth);
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Women',
    price: '',
    stock: '',
    sizes: '',
    images: []
  });

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'Women',
      price: '',
      stock: '',
      sizes: '',
      images: []
    });
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.price || !formData.stock) {
      toast.error('Name, description, price, and stock are required');
      return;
    }

    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        price: Number(formData.price),
        stock: Number(formData.stock),
        sizes: formData.sizes ? formData.sizes.split(',').map(s => s.trim()) : [],
        images: formData.images
      };

      await createProduct(payload);
      toast.success('Product created successfully');
      resetForm();
      setShowAddProduct(false);
      fetchData();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create product');
    }
  };

  useEffect(() => {
    fetchData();
  }, [tab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (tab === 'products') {
        const response = await getProducts({ limit: 100 });
        setProducts(response.data.products);
      } else {
        const response = await getAllOrders({ limit: 100 });
        setOrders(response.data.orders);
      }
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await deleteProduct(id);
        toast.success('Product deleted');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  if (loading) return <PageLoader />;

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-gray-200">
        <button
          onClick={() => setTab('products')}
          className={`px-4 py-2 border-b-2 font-semibold transition ${
            tab === 'products'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Products
        </button>
        <button
          onClick={() => setTab('orders')}
          className={`px-4 py-2 border-b-2 font-semibold transition ${
            tab === 'orders'
              ? 'border-primary text-primary'
              : 'border-transparent text-gray-600 hover:text-primary'
          }`}
        >
          Orders
        </button>
      </div>

      {/* Products Tab */}
      {tab === 'products' && (
        <div>
          <button
            onClick={() => setShowAddProduct(!showAddProduct)}
            className="btn btn-primary mb-6 flex items-center gap-2"
          >
            <FaPlus /> Add Product
          </button>

          {showAddProduct && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Add New Product</h3>
              <form onSubmit={handleCreateProduct} className="space-y-4">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                />
                <textarea
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input"
                  rows="3"
                ></textarea>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Kids">Kids</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="input"
                  />
                </div>
                <input
                  type="number"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="input"
                />
                <input
                  type="text"
                  placeholder="Sizes (comma separated, e.g. S,M,L)"
                  value={formData.sizes}
                  onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                  className="input"
                />
                <button type="submit" className="btn btn-primary w-full">
                  Create Product
                </button>
              </form>
            </div>
          )}

          <div className="grid gap-4">
            {products.map(product => (
              <div key={product._id} className="bg-white rounded-lg shadow-md p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-gray-600">{product.category} - Stock: {product.stock}</p>
                  <p className="text-primary font-bold mt-1">{formatPrice(product.price)}</p>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-secondary p-2">
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product._id)}
                    className="btn btn-outline text-red-600 p-2"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order._id} className="bg-white rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <span className="text-gray-600 text-sm">Order ID</span>
                  <p className="font-semibold text-sm">{order._id.substring(0, 8)}...</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Customer</span>
                  <p className="font-semibold">{order.user?.name}</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Total</span>
                  <p className="text-primary font-bold">{formatPrice(order.totalAmount)}</p>
                </div>
                <div>
                  <span className="text-gray-600 text-sm">Status</span>
                  <select
                    value={order.orderStatus}
                    onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                    className="input text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
