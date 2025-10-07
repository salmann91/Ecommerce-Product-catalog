import React from 'react';

const LoadingSpinner = ({ size = 'md' }) => {
  return (
    <div className={`loading-spinner loading-${size}`}>
      <div className="spinner"></div>
    </div>
  );
};

export default LoadingSpinner;