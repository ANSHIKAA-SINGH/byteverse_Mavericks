import React from 'react';

const Card = ({ children, className = '', hover = false, ...props }) => {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100/80 shadow-sm p-6 transition-all duration-300 ${hover ? 'hover:shadow-xl hover:-translate-y-1 hover:border-primary/20 cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
