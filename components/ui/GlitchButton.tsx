import React from 'react';

interface GlitchButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  isActive?: boolean;
}

export const GlitchButton: React.FC<GlitchButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isActive = false,
  className = "",
  ...props 
}) => {
  
  const baseColors = variant === 'primary' 
    ? 'border-cyber-primary text-cyber-primary hover:bg-cyber-primary/10' 
    : 'border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary/10';

  const activeColors = variant === 'primary'
    ? 'bg-cyber-primary text-black shadow-[0_0_15px_rgba(0,243,255,0.5)]'
    : 'bg-cyber-secondary text-black shadow-[0_0_15px_rgba(188,19,254,0.5)]';

  return (
    <button
      className={`
        relative px-6 py-2 font-orbitron text-sm tracking-wider uppercase font-bold
        border transition-all duration-200 clip-path-slant
        ${isActive ? activeColors : baseColors}
        ${className}
      `}
      style={{
        clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)'
      }}
      {...props}
    >
      {children}
    </button>
  );
};
