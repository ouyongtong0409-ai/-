import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import GalaxyParticles from './GalaxyParticles';
import Starfield from './Starfield';
import CinematicRig from './CinematicRig';
import { GalaxyParameters } from '../types';

// Configuration based on "Andromeda-like" requirements
const galaxyConfig: GalaxyParameters = {
  count: 75000,
  radius: 8,
  branches: 3,
  spin: 1.2,
  randomness: 0.35,
  randomnessPower: 3,
  // Core: Cold white/silver (#ffeded)
  insideColor: '#f8f9fa', 
  // Arms: Blue/Grey (#1b3984)
  outsideColor: '#2b4c7e', 
};

const Scene: React.FC = () => {
  return (
    <Canvas
      camera={{ position: [0, 3, 14], fov: 45, near: 0.1, far: 100 }}
      dpr={[1, 2]} // Handle high DPI screens
      gl={{ 
        antialias: false, // Post-processing chain handles AA usually, or turn off for style
        toneMapping: 0, // No tone mapping to preserve raw colors for bloom
        powerPreference: "high-performance"
      }}
    >
      <color attach="background" args={['#020203']} />
      
      <Suspense fallback={null}>
        <CinematicRig>
          {/* Main Galaxy Body */}
          <group rotation={[Math.PI / 8, 0, 0]}> {/* Tilt galaxy slightly to show structure */}
            <GalaxyParticles config={galaxyConfig} />
          </group>
          
          {/* Background Starfield */}
          <Starfield />
        </CinematicRig>

        {/* Post Processing for Cinematic Effect */}
        <EffectComposer disableNormalPass>
          {/* 
            Bloom: Creates the glowing core effect.
            Threshold: Only bright pixels glow.
            LuminanceSmoothing: Softens the transition.
          */}
          <Bloom 
            luminanceThreshold={0.2} 
            mipmapBlur 
            intensity={1.2} 
            radius={0.6}
          />
          
          {/* Vignette: Focuses eyes on center, darkens edges */}
          <Vignette 
            offset={0.3} 
            darkness={0.6} 
            eskil={false} 
            blendFunction={BlendFunction.NORMAL} 
          />

          {/* Noise: Adds film grain for realism (prevents banding in dark gradients) */}
          <Noise 
            opacity={0.05} 
            blendFunction={BlendFunction.OVERLAY} 
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
};

export default Scene;