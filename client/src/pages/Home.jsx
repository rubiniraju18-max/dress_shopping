import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { getProducts } from '../api/products';
import { ProductCard } from '../components/ProductCard';
import { PageLoader } from '../components/Loader';
import toast from 'react-hot-toast';

export const Home = () => {
  const dispatch = useDispatch();
  const { products, isLoading } = useSelector(state => state.products);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await getProducts({ limit: 6 });
        dispatch(setProducts(response.data));
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchFeaturedProducts();
  }, [dispatch]);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success('Added to cart!');
  };

  if (isLoading) return <PageLoader />;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container">
          <h1 className="text-5xl font-bold mb-4">Welcome to DressHub</h1>
          <p className="text-xl mb-8">Discover the perfect dress for every occasion</p>
          <Link to="/shop" className="btn bg-white text-primary hover:bg-gray-200 inline-block">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Featured Dresses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 6).map(product => (
              <div key={product._id} onClick={() => navigate(`/product/${product._id}`)}>
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-100 py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Women', 'Men', 'Kids'].map(category => (
              <Link
                key={category}
                to={`/shop?category=${category}`}
                className="card text-center p-8 hover:shadow-xl cursor-pointer"
              >
                <div className="text-5xl mb-4">👗</div>
                <h3 className="text-2xl font-semibold">{category}</h3>
                <p className="text-gray-600 mt-2">Explore our {category.toLowerCase()} collection</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: '💳', title: 'Easy Payment', desc: 'Secure checkout' },
              { icon: '🔄', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '👥', title: '24/7 Support', desc: 'Dedicated customer service' }
            ].map((feature, i) => (
              <div key={i} className="card text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-semibold mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
