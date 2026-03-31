import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  filteredProducts: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  filters: {
    category: '',
    search: '',
    priceRange: [0, 500]
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    limit: 12
  }
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload.products;
      state.filteredProducts = action.payload.products;
      state.pagination = action.payload.pagination;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    applyFilters: (state) => {
      state.filteredProducts = state.products.filter(product => {
        const matchCategory = !state.filters.category || product.category === state.filters.category;
        const matchPrice = product.price >= state.filters.priceRange[0] && product.price <= state.filters.priceRange[1];
        return matchCategory && matchPrice;
      });
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setPagination: (state, action) => {
      state.pagination = action.payload;
    }
  }
});

export const {
  setProducts,
  setSelectedProduct,
  setFilters,
  applyFilters,
  setLoading,
  setError,
  setPagination
} = productSlice.actions;

export default productSlice.reducer;
