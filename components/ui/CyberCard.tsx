import React from 'react';

interface CyberCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export const CyberCard: React.FC<CyberCardProps> = ({ children, className = "", hoverEffect = true }) => {
  return (
    <div 
      className={`
        relative overflow-hidden bg-slate-900/60 backdrop-blur-md 
        border border-white/10 p-6 rounded-xl
        transition-all duration-300 group
        ${hoverEffect ? 'hover:border-cyber-primary/50 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)]' : ''}
        ${className}
      `}
    >
      {hoverEffect && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}
      {children}
      
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyber-primary/50 opacity-50 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyber-secondary/50 opacity-50 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};
