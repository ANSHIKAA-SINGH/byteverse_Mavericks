import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.97]';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  const variants = {
    primary: 'gradient-primary text-white shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 focus:ring-primary',
    secondary: 'bg-secondary text-white shadow-md shadow-secondary/25 hover:shadow-lg hover:shadow-secondary/30 hover:-translate-y-0.5 focus:ring-secondary',
    outline: 'border-2 border-primary/30 text-primary hover:bg-primary/5 hover:border-primary focus:ring-primary',
    danger: 'bg-danger text-white shadow-md shadow-danger/25 hover:shadow-lg hover:shadow-danger/30 hover:-translate-y-0.5 focus:ring-danger',
    ghost: 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/80 focus:ring-gray-300',
  };

  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
