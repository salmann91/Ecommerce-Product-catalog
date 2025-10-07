import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../utils/api';

const UserDashboard = () => {
  const { user } = useSelector(state => state.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserOrders();
  }, []);

  const fetchUserOrders = async () => {
    try {
      const response = await api.get('/orders/my-orders');
      setOrders(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>My Dashboard</h1>
      
      <div className="user-info">
        <h2>Welcome, {user.name}!</h2>
        <p>Email: {user.email}</p>
        <p>Account Type: {user.role}</p>
      </div>

      <div className="orders-section">
        <h2>My Orders</h2>
        {orders.length === 0 ? (
          <p>No orders found. Start shopping to see your orders here!</p>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <h3>Order #{order._id.slice(-6)}</h3>
                  <span className={`order-status status-${order.status}`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>
                <div className="order-details">
                  <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                  <p>Total: ${order.totalAmount.toFixed(2)}</p>
                  <p>Items: {order.items.length}</p>
                </div>
                <div className="order-items">
                  {order.items.map(item => (
                    <div key={item._id} className="order-item">
                      <span>{item.product.name}</span>
                      <span>Qty: {item.quantity}</span>
                      <span>${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;