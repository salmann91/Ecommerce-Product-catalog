import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
import api from '../utils/api';

const Cart = () => {
  const dispatch = useDispatch();
  const { items: cart, total } = useSelector(state => state.cart);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const handleRemoveFromCart = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const handleUpdateQuantity = (productId, quantity) => {
    dispatch(updateQuantity({ id: productId, quantity }));
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const orderData = {
        items: cart.map(item => ({
          product: item._id,
          quantity: item.quantity
        })),
        shippingAddress
      };
      
      await api.post('/orders', orderData);
      dispatch(clearCart());
      alert('Order placed successfully!');
      setShowCheckout(false);
    } catch (error) {
      alert('Error placing order: ' + (error.response?.data?.message || error.message));
    }
    setIsCheckingOut(false);
  };

  if (cart.length === 0) {
    return (
      <div className="container">
        <h1>Your Cart</h1>
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>
      <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden' }}>
        {cart.map(item => (
          <div key={item._id} className="cart-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img 
                src={item.image} 
                alt={item.name} 
                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <div>
                <h4>{item.name}</h4>
                <p>${item.price}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                className="btn" 
                onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button 
                className="btn" 
                onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
              >
                +
              </button>
              <button 
                className="btn" 
                onClick={() => handleRemoveFromCart(item._id)}
                style={{ background: '#dc3545' }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <div className="cart-total">
          <div>Total: ${total.toFixed(2)}</div>
          <button 
            className="btn btn-primary" 
            onClick={() => setShowCheckout(true)}
            style={{ marginTop: '1rem' }}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {showCheckout && (
        <div className="checkout-modal">
          <div className="checkout-form">
            <h3>Shipping Address</h3>
            <input
              type="text"
              placeholder="Street Address"
              value={shippingAddress.street}
              onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})}
            />
            <input
              type="text"
              placeholder="City"
              value={shippingAddress.city}
              onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
            />
            <input
              type="text"
              placeholder="State"
              value={shippingAddress.state}
              onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
            />
            <input
              type="text"
              placeholder="Zip Code"
              value={shippingAddress.zipCode}
              onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
            />
            <input
              type="text"
              placeholder="Country"
              value={shippingAddress.country}
              onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
            />
            <div className="checkout-buttons">
              <button 
                className="btn btn-primary" 
                onClick={handleCheckout}
                disabled={isCheckingOut}
              >
                {isCheckingOut ? 'Placing Order...' : 'Place Order'}
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setShowCheckout(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;