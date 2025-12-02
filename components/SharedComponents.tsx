
import React from 'react';

export const Section: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  id?: string;
  noPadding?: boolean;
}> = ({ children, className = '', id, noPadding = false }) => (
  <section 
    id={id} 
    // REMOVED overflow-hidden here to fix sticky positioning in the calculator
    className={`relative ${noPadding ? '' : 'py-20 md:py-32'} px-4 sm:px-6 lg:px-8 ${className}`}
  >
    <div className="max-w-7xl mx-auto relative z-10">
      {children}
    </div>
  </section>
);

export const PrimaryButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  glow?: boolean;
}> = ({ children, onClick, className = '', glow = false }) => (
  <button 
    onClick={onClick}
    className={`
      relative group overflow-hidden
      bg-gradient-to-r from-primary-600 to-primary-500 
      hover:from-primary-500 hover:to-primary-400
      text-white font-bold py-4 px-10 rounded-full 
      transition-all duration-300 transform hover:-translate-y-1 hover:scale-105
      ${glow ? 'shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:shadow-[0_0_30px_rgba(124,58,237,0.7)]' : 'shadow-lg'}
      ${className}
    `}
  >
    <span className="relative z-10 text-lg flex items-center justify-center gap-2">{children}</span>
    <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></div>
  </button>
);

export const SecondaryButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}> = ({ children, onClick, className = '' }) => (
  <button 
    onClick={onClick}
    className={`
      glass-light text-white border border-white/10 hover:border-white/30 hover:bg-white/10 
      font-bold py-3 px-8 rounded-full shadow-lg backdrop-blur-md transition-all duration-300
      text-lg flex items-center gap-2
      ${className}
    `}
  >
    {children}
  </button>
);

export const Badge: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => (
  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-300 text-sm font-medium mb-4 backdrop-blur-sm ${className}`}>
    <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
    {text}
  </div>
);
