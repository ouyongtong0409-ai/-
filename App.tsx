import React from 'react';
import Scene from './components/Scene';
import UI from './components/UI';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-[#020203]">
      {/* 3D Scene Layer */}
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      
      {/* UI Overlay Layer */}
      <div className="absolute inset-0 z-10">
        <UI />
      </div>
    </div>
  );
};

export default App;