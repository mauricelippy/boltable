import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  type = 'button',
  className = '',
  disabled = false
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-lg font-medium transition-all duration-300
        hover:scale-[1.03] active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-white/25
        disabled:opacity-50 disabled:cursor-not-allowed
        bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;