import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const NanoLightEffect: React.FC = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger the light effect immediately upon navigation/hash change
    setIsVisible(true);

    // Start the slow fade out after a brief "landing" period
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 600); 

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <div 
      className={`pointer-events-none fixed top-0 left-0 right-0 h-32 z-[100] transition-opacity duration-[1500ms] ease-out ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* 1. Sharp White Core Energy Line - The "Nano" beam */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.8)] z-10"></div>
      
      {/* 2. Intense Gradient Beam (Bluish/Purpleish) */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-blue-500 via-purple-500 via-white via-purple-500 via-blue-500 to-transparent blur-[0.5px]"></div>
      
      {/* 3. Upper Atmospheric Glow (Purple/Blue Haze) */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-purple-600/30 via-blue-500/10 to-transparent blur-xl transform -translate-y-2"></div>
      
      {/* 4. Subtle Wide Dispersion */}
      <div className="absolute top-[-10px] left-1/4 right-1/4 h-8 bg-white/20 blur-3xl rounded-full"></div>
    </div>
  );
};

export default NanoLightEffect;