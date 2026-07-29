import React from 'react';

export function Container({ children, className = '', size = 'max-w-7xl' }) {
  return (
    <div className={`w-full ${size} mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export default Container;
