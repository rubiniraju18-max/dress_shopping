import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts, setLoading } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { getProducts } from '../api/products';
import { ProductCard } from '../components/ProductCard';
import { ProductFilters } from '../components/ProductFilters';
import { Pagination } from '../components/Pagination';
import { PageLoader } from '../components/Loader';
import toast from 'react-hot-toast';

export const Shop = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { filteredProducts, isLoading, pagination } = useSelector(state => state.products);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: '',
    priceRange: [0, 500]
  });

  useEffect(() => {
    fetchProducts(1);
  }, []);

  const fetchProducts = async (page = 1) => {
    dispatch(setLoading(true));
    try {
      const response = await getProducts({
        category: filters.category,
        search: filters.search,
        page,
        limit: 12
      });
      dispatch(setProducts(response.data));
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchProducts(1);
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success('Added to cart!');
  };

  const handlePageChange = (page) => {
    fetchProducts(page);
  };

  if (isLoading && filteredProducts.length === 0) return <PageLoader />;

  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold mb-8">Shop</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div>
          <ProductFilters onFilterChange={handleFilterChange} />
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products found</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div
                    key={product._id}
                    onClick={() => navigate(`/product/${product._id}`)}
                    className="cursor-pointer"
                  >
                    <ProductCard
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  </div>
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <Pagination
                  currentPage={pagination.currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
