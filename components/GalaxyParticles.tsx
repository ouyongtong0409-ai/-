import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { GalaxyParameters } from '../types';

interface GalaxyParticlesProps {
  config: GalaxyParameters;
}

const GalaxyParticles: React.FC<GalaxyParticlesProps> = ({ config }) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Memoize the geometry generation to run only when config changes
  const { positions, colors, randoms } = useMemo(() => {
    const positions = new Float32Array(config.count * 3);
    const colors = new Float32Array(config.count * 3);
    const randoms = new Float32Array(config.count); // Used for twinkling/variation

    const colorInside = new THREE.Color(config.insideColor);
    const colorOutside = new THREE.Color(config.outsideColor);

    for (let i = 0; i < config.count; i++) {
      const i3 = i * 3;

      // Radius distribution: Exponential falloff for dense core, sparse edges
      // Using Math.pow(Math.random(), n) to cluster points near center
      const radius = Math.random() * config.radius;
      
      // Spin angle
      const spinAngle = radius * config.spin;
      
      // Branch angle (evenly distributed)
      const branchAngle = ((i % config.branches) / config.branches) * Math.PI * 2;

      // Randomness (Spherical distribution for thickness)
      // We want the galaxy to be a disc, so Y randomness is smaller than X/Z
      const randomX = Math.pow(Math.random(), config.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * config.randomness * radius;
      const randomY = Math.pow(Math.random(), config.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * (config.randomness * 0.5) * radius; // Thinner disk
      const randomZ = Math.pow(Math.random(), config.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * config.randomness * radius;

      positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      positions[i3 + 1] = randomY;
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      // Color mixing based on radius
      const mixedColor = colorInside.clone();
      // Non-linear mixing to keep core distinct
      mixedColor.lerp(colorOutside, Math.min(radius / config.radius + 0.1, 1));

      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;

      randoms[i] = Math.random();
    }

    return { positions, colors, randoms };
  }, [config]);

  // Subtle rotation animation
  useFrame((state, delta) => {
    if (pointsRef.current) {
      // Extremely slow rotation for "Cinematic" feel
      pointsRef.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      {/* 
        Using AdditiveBlending for that glowing light accumulation effect.
        sizeAttenuation ensures stars get smaller as they move away.
        depthWrite=false prevents particles from occluding each other weirdly.
      */}
      <pointsMaterial
        size={0.035}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
      />
    </points>
  );
};

export default GalaxyParticles;
