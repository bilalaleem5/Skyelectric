import React from 'react';
import { Shield, Leaf, TrendingUp } from 'lucide-react';

const SolarPanelAnimation: React.FC = () => {
  return (
    <>
      {/* No background elements (use clean overlay on hero image) */}

      <div 
        className="relative animate-fade-in"
      >
        {/* Interactive Solar Panel Visualization without container background */}
        <div className="relative w-full h-96 lg:h-[560px] bg-transparent rounded-3xl overflow-visible">
          {/* 10 Years badge repositioned here */}
          <div className="absolute -top-6 -right-6 md:top-4 md:right-4 z-20">
            <img 
              src="/Website Images/10_years_anniversary.png" 
              alt="10 Years of Excellence" 
              className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
            />
          </div>
          {/* Removed background overlays and sweeps */}
          
          {/* 3D Solar Panel Grid with Rotation */}
          <div className="absolute inset-4 grid grid-cols-4 gap-3 perspective-1000">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="relative bg-gradient-to-br from-[#163A6B] to-[#0D2546] rounded-lg shadow-[inset_0_2px_6px_rgba(255,255,255,0.04),0_8px_18px_rgba(0,0,0,0.35)] transform transition-all duration-500 hover:scale-105 hover:rotate-y-12"
                style={{
                  animationDelay: `${i * 100}ms`,
                  animation: `solarPanelGlow 3s infinite alternate, rotate3d 10s infinite linear`
                }}
              >
                {/* Cell matrix */}
                <div className="absolute inset-2 grid grid-cols-2 gap-[3px]">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={j} className="bg-[#0B2A52] rounded-[2px] border border-[#2A5C8F]/20 shadow-inner"></div>
                  ))}
                </div>
                {/* Specular highlight */}
                <div className="pointer-events-none absolute -inset-0.5 rounded-lg opacity-15" style={{
                  background: 'linear-gradient(120deg, rgba(255,255,255,0.08), rgba(255,255,255,0) 45%)'
                }} />
                {/* Soft drop shadow to ground the tile */}
                <div className="absolute -bottom-2 left-2 right-2 h-3 bg-black/40 blur-md rounded-full opacity-20"></div>
              </div>
            ))}
          </div>

          {/* Floating Performance Indicators */}
          <div className="absolute top-6 right-6 w-14 h-14 bg-background-navy/80 backdrop-blur rounded-full shadow-lg flex items-center justify-center animate-bounce">
            <Shield className="w-7 h-7 text-primary" />
          </div>
          <div className="absolute bottom-6 left-6 w-14 h-14 bg-background-navy/80 backdrop-blur rounded-full shadow-lg flex items-center justify-center animate-bounce animation-delay-1000">
            <Leaf className="w-7 h-7 text-emerald-400" />
          </div>
          <div className="absolute top-1/2 right-4 w-14 h-14 bg-background-navy/80 backdrop-blur rounded-full shadow-lg flex items-center justify-center animate-bounce animation-delay-2000">
            <TrendingUp className="w-7 h-7 text-accent" />
          </div>

          {/* Energy Flow Animation */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-emerald-400 rounded-full animate-ping animation-delay-500"></div>
            <div className="absolute top-3/4 left-3/4 w-2 h-2 bg-accent rounded-full animate-ping animation-delay-1000"></div>
          </div>
        </div>
      </div>
      
    </>
  );
};

export default SolarPanelAnimation;
