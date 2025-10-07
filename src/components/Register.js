import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, clearError } from '../store/authSlice';
import { showToast } from '../store/toastSlice';

const Register = () => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector(state => state.auth);
  const password = watch('password');

  const onSubmit = async (data) => {
    const result = await dispatch(registerUser({ ...data, role: selectedRole }));
    if (result.type === 'auth/register/fulfilled') {
      dispatch(showToast({ message: `Welcome to E-Commerce Product Catalog, ${result.payload.user.name}!`, type: 'success' }));
      // Redirect based on selected role
      if (selectedRole === 'admin') {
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
        <h2>Register</h2>
        
        <div className="role-selection">
          <label>Select Account Type:</label>
          <div className="role-buttons">
            <button 
              type="button" 
              onClick={() => selectRole('user')} 
              className={`btn role-btn ${selectedRole === 'user' ? 'btn-user active' : 'btn-outline'}`}
            >
              👤 User Account
            </button>
            <button 
              type="button" 
              onClick={() => selectRole('admin')} 
              className={`btn role-btn ${selectedRole === 'admin' ? 'btn-admin active' : 'btn-outline'}`}
            >
              🛡️ Admin Account
            </button>
          </div>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <input
            {...register('name', { required: 'Name is required' })}
            type="text"
            placeholder="Full Name"
            className={errors.name ? 'error' : ''}
          />
          {errors.name && <span className="field-error">{errors.name.message}</span>}
        </div>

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
            {...register('password', { 
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' }
            })}
            type="password"
            placeholder="Password"
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </div>

        <div className="form-group">
          <input
            {...register('confirmPassword', { 
              required: 'Please confirm password',
              validate: value => value === password || 'Passwords do not match'
            })}
            type="password"
            placeholder="Confirm Password"
            className={errors.confirmPassword ? 'error' : ''}
          />
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword.message}</span>}
        </div>

        <button type="submit" disabled={isLoading} className="btn btn-primary">
          {isLoading ? 'Registering...' : 'Register'}
        </button>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
};

export default Register;