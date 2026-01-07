import React, { useState, useEffect } from 'react';

const UI: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Simple fade-in animation trigger
    const t = setTimeout(() => setMounted(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`absolute inset-0 pointer-events-none flex flex-col justify-between p-8 md:p-12 transition-opacity duration-[2000ms] ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header / Brand */}
      <header className="flex flex-col items-start space-y-2">
        <h1 className="font-[Cinzel] text-white/90 text-2xl md:text-3xl tracking-[0.2em] font-semibold uppercase drop-shadow-lg">
          Arix Signature
        </h1>
        <div className="h-[1px] w-12 bg-white/40"></div>
        <span className="font-[Inter] text-blue-100/50 text-xs tracking-widest uppercase">
          Cinematic Galaxy Approach
        </span>
      </header>

      {/* Footer / Status */}
      <footer className="flex w-full justify-between items-end">
        <div className="flex flex-col space-y-1">
          <p className="font-[Inter] text-white/40 text-[10px] tracking-widest">
            COORDINATES
          </p>
          <p className="font-[Inter] text-white/70 text-xs font-mono">
            RA 00h 42m 44s | DEC +41° 16′ 9″
          </p>
        </div>

        <div className="hidden md:flex flex-col items-end space-y-1">
          <p className="font-[Inter] text-white/40 text-[10px] tracking-widest text-right">
            STATUS
          </p>
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse"></span>
            <p className="font-[Inter] text-white/70 text-xs uppercase tracking-wider">
              Telemetry Active
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UI;