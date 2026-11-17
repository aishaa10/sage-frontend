//import React from 'react';

const variants = {
  primary: 'bg-[#A80D0D] text-white hover:bg-[#8A0A0A] border border-transparent',
  outline: 'bg-white text-gray-800 border border-gray-300 hover:bg-gray-50',
  white: 'bg-white text-gray-900 hover:bg-gray-100 border border-transparent',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#A80D0D]/40 ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="h-4 w-4" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="h-4 w-4" />}
    </button>
  );
}