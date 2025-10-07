import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.cart);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">E-Commerce Product Catalog</Link>
          <div className="nav-links">
            <Link to="/">Products</Link>
            {user ? (
              <>
                <Link to="/cart">Cart ({cartCount})</Link>
                <Link to="/dashboard">My Dashboard</Link>
                {user.role === 'admin' && <Link to="/admin" className="admin-link">Admin Panel</Link>}
                <span>Welcome, {user.name}</span>
                {user.role === 'admin' && <span className="admin-badge">Admin</span>}
                <button onClick={handleLogout} className="btn btn-link">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;