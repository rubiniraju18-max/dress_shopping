import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { getProductById } from '../api/products';
import { PageLoader } from '../components/Loader';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';
import { FaShoppingCart, FaArrowLeft } from 'react-icons/fa';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductById(id);
        setProduct(response.data);
        if (response.data.sizes && response.data.sizes.length > 0) {
          setSelectedSize(response.data.sizes[0]);
        }
      } catch (error) {
        toast.error('Product not found');
        navigate('/shop');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Out of stock');
      return;
    }

    dispatch(addToCart({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity,
      size: selectedSize,
      image: product.images[0]?.url
    }));

    toast.success('Added to cart!');
  };

  if (loading) return <PageLoader />;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  return (
    <div className="container py-8">
      <button
        onClick={() => navigate('/shop')}
        className="flex items-center gap-2 text-primary hover:text-red-600 mb-8"
      >
        <FaArrowLeft /> Back to Shop
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="bg-gray-100 rounded-lg overflow-hidden mb-4 h-96">
            {product.images && product.images[mainImage] ? (
              <img
                src={product.images[mainImage].url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No image</div>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {product.images?.map((image, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(idx)}
                className={`rounded border-2 overflow-hidden ${
                  mainImage === idx ? 'border-primary' : 'border-gray-200'
                }`}
              >
                <img src={image.url} alt="" className="w-full h-20 object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div className="mb-4">
            <span className="text-sm text-gray-600">{product.category}</span>
            <h1 className="text-4xl font-bold mt-2">{product.name}</h1>
          </div>

          <div className="mb-6">
            <span className="text-primary font-bold text-3xl">{formatPrice(product.price)}</span>
            <span className="text-gray-600 ml-4">Stock: {product.stock}</span>
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          {/* Size Selection */}
          <div className="mb-6">
            <label className="block font-semibold mb-3">Select Size</label>
            <div className="flex gap-2">
              {product.sizes?.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`size-10 border-2 rounded font-semibold transition ${
                    selectedSize === size
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block font-semibold mb-3">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="btn btn-outline w-10 h-10 p-0"
              >
                -
              </button>
              <span className="text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="btn btn-outline w-10 h-10 p-0"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="btn btn-primary w-full py-3 flex items-center justify-center gap-2 text-lg disabled:opacity-50"
          >
            <FaShoppingCart /> Add to Cart
          </button>

          {/* Product Info */}
          <div className="mt-8 space-y-4 border-t border-gray-200 pt-8">
            <div>
              <h3 className="font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600 text-sm">Free shipping on orders over $50</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600 text-sm">30-day return policy</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Customer Support</h3>
              <p className="text-gray-600 text-sm">24/7 customer support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
