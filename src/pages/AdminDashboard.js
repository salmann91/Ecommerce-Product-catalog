import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import api from '../utils/api';
import { showToast } from '../store/toastSlice';
import { fetchProducts } from '../store/productSlice';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data.products || response.data);
    } catch (error) {
      dispatch(showToast({ message: 'Error fetching products', type: 'error' }));
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, data);
        dispatch(showToast({ message: 'Product updated successfully!', type: 'success' }));
      } else {
        await api.post('/products', data);
        dispatch(showToast({ message: 'Product added successfully!', type: 'success' }));
      }
      reset();
      setEditingProduct(null);
      fetchAllProducts();
      dispatch(fetchProducts());
    } catch (error) {
      dispatch(showToast({ message: error.response?.data?.message || 'Error saving product', type: 'error' }));
    }
    setLoading(false);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setValue('name', product.name);
    setValue('description', product.description);
    setValue('price', product.price);
    setValue('image', product.image);
    setValue('category', product.category);
    setValue('stock', product.stock);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        dispatch(showToast({ message: 'Product deleted successfully!', type: 'success' }));
        fetchAllProducts();
        dispatch(fetchProducts());
      } catch (error) {
        dispatch(showToast({ message: 'Error deleting product', type: 'error' }));
      }
    }
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    reset();
  };

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      
      <div className="admin-content">
        <div className="admin-form-section">
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="admin-form">
            <div className="form-group">
              <input
                {...register('name', { required: 'Product name is required' })}
                placeholder="Product Name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </div>

            <div className="form-group">
              <textarea
                {...register('description', { required: 'Description is required' })}
                placeholder="Product Description"
                className={errors.description ? 'error' : ''}
                rows="3"
              />
              {errors.description && <span className="field-error">{errors.description.message}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <input
                  {...register('price', { required: 'Price is required', min: 0 })}
                  type="number"
                  step="0.01"
                  placeholder="Price"
                  className={errors.price ? 'error' : ''}
                />
                {errors.price && <span className="field-error">{errors.price.message}</span>}
              </div>

              <div className="form-group">
                <input
                  {...register('stock', { required: 'Stock is required', min: 0 })}
                  type="number"
                  placeholder="Stock Quantity"
                  className={errors.stock ? 'error' : ''}
                />
                {errors.stock && <span className="field-error">{errors.stock.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <input
                {...register('category', { required: 'Category is required' })}
                placeholder="Category"
                className={errors.category ? 'error' : ''}
              />
              {errors.category && <span className="field-error">{errors.category.message}</span>}
            </div>

            <div className="form-group">
              <input
                {...register('image', { required: 'Image URL is required' })}
                placeholder="Image URL"
                className={errors.image ? 'error' : ''}
              />
              {errors.image && <span className="field-error">{errors.image.message}</span>}
            </div>

            <div className="form-buttons">
              <button type="submit" disabled={loading} className="btn btn-primary">
                {loading ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
              </button>
              {editingProduct && (
                <button type="button" onClick={cancelEdit} className="btn btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="admin-products-section">
          <h2>Manage Products</h2>
          <div className="products-table">
            {products.map(product => (
              <div key={product._id} className="product-row">
                <img src={product.image} alt={product.name} className="product-thumb" />
                <div className="product-details">
                  <h4>{product.name}</h4>
                  <p>${product.price} | Stock: {product.stock} | {product.category}</p>
                </div>
                <div className="product-actions">
                  <button onClick={() => handleEdit(product)} className="btn btn-sm btn-secondary">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(product._id)} className="btn btn-sm btn-danger">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;