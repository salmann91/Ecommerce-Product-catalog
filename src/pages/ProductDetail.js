import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="container">Loading...</div>;
  if (!product) return <div className="container">Product not found</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '400px', height: '400px', objectFit: 'cover', borderRadius: '8px' }}
        />
        <div>
          <h1>{product.name}</h1>
          <p style={{ fontSize: '1.5rem', color: '#007bff', margin: '1rem 0' }}>
            ${product.price}
          </p>
          <p style={{ marginBottom: '1rem' }}>{product.description}</p>
          <p style={{ marginBottom: '1rem' }}>Category: {product.category}</p>
          <p style={{ marginBottom: '2rem' }}>Stock: {product.stock}</p>
          <button 
            className="btn" 
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            style={{ fontSize: '1.1rem', padding: '0.75rem 1.5rem' }}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;