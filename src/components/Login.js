import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, clearError } from '../store/authSlice';
import { showToast } from '../store/toastSlice';

const Login = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector(state => state.auth);

  const onSubmit = async (data) => {
    const result = await dispatch(loginUser(data));
    if (result.type === 'auth/login/fulfilled') {
      dispatch(showToast({ message: `Welcome back, ${result.payload.user.name}!`, type: 'success' }));
      // Redirect based on actual user role from server
      if (result.payload.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  };

  const [selectedRole, setSelectedRole] = React.useState('user');

  const selectRole = (role) => {
    setSelectedRole(role);
  };

  React.useEffect(() => {
    return () => dispatch(clearError());
  }, [dispatch]);

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        <h2>Login</h2>
        
        <div className="role-selection">
          <label>Select Account Type:</label>
          <div className="role-buttons">
            <button 
              type="button" 
              onClick={() => selectRole('user')} 
              className={`btn role-btn ${selectedRole === 'user' ? 'btn-user active' : 'btn-outline'}`}
            >
              👤 User Login
            </button>
            <button 
              type="button" 
              onClick={() => selectRole('admin')} 
              className={`btn role-btn ${selectedRole === 'admin' ? 'btn-admin active' : 'btn-outline'}`}
            >
              🛡️ Admin Login
            </button>
          </div>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <input
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
            })}
            type="email"
            placeholder="Email"
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <input
            {...register('password', { required: 'Password is required' })}
            type="password"
            placeholder="Password"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </div>

        <button type="submit" disabled={isLoading} className="btn btn-primary">
          {isLoading ? 'Logging in...' : 'Login'}
        </button>

        <p>Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
};

export default Login;