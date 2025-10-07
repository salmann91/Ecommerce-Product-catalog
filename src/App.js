import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector, useDispatch } from 'react-redux';
import store from './store';
import { loadUserCart } from './store/cartSlice';
import Header from './components/Header';
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import Toast from './components/Toast';

const ProtectedRoute = ({ children }) => {
  const { user } = useSelector(state => state.auth);
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user } = useSelector(state => state.auth);
  return user && user.role === 'admin' ? children : <Navigate to="/" />;
};

const AppRoutes = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  
  // Load user cart on app initialization if user is already logged in
  React.useEffect(() => {
    if (user) {
      dispatch(loadUserCart());
    }
  }, [user, dispatch]);
  
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} />} />
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        </Routes>
        <Toast />
      </div>
    </Router>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  );
}

export default App;