import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-40">
      <div className="relative w-24 h-24">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-cyber-primary/30 rounded-full animate-spin-slow"></div>
        <div className="absolute top-0 left-0 w-full h-full border-t-4 border-cyber-primary rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-cyber-primary font-orbitron text-xs animate-pulse">
          LOADING
        </div>
      </div>
    </div>
  );
};
