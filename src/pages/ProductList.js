import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { addToCart } from '../store/cartSlice';
import { showToast } from '../store/toastSlice';
import SearchFilter from '../components/SearchFilter';
import LoadingSpinner from '../components/LoadingSpinner';

const ProductList = () => {
  const dispatch = useDispatch();
  const { items: products, isLoading, filters } = useSelector(state => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    dispatch(showToast({ message: `${product.name} added to cart!`, type: 'success' }));
  };

  if (isLoading) return (
    <div className="container">
      <LoadingSpinner size="lg" />
    </div>
  );

  return (
    <div className="container">
      <h1>Our Products</h1>
      <SearchFilter />
      <div className="product-grid">
        {products.map(product => (
          <div key={product._id} className="product-card">
            <Link to={`/product/${product._id}`}>
              <img src={product.image} alt={product.name} className="product-image" />
            </Link>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price}</p>
              <p className="product-category">{product.category}</p>
              <button 
                className="btn" 
                onClick={() => handleAddToCart(product)}
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && !isLoading && (
        <div className="no-products">No products found matching your criteria.</div>
      )}
    </div>
  );
};

export default ProductList;