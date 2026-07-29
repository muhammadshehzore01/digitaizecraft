import React from 'react';

export function Card({ children, className = '', hover = true, glass = false, ...props }) {
  const cardClass = glass 
    ? "glass-panel rounded-2xl p-6 shadow-md transition-all duration-300" 
    : "luxury-card rounded-2xl p-6 transition-all duration-300";

  return (
    <div 
      className={`${cardClass} ${className}`} 
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
