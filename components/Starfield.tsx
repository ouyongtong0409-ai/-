import React, { useMemo } from 'react';
import * as THREE from 'three';

const Starfield: React.FC = () => {
  const count = 3000;
  const radius = 50; // Far away

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Random point on sphere surface * random distance multiplier
      // We want them far away to act as a backdrop
      const r = radius + Math.random() * 50; 
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i3] = x;
      pos[i3 + 1] = y;
      pos[i3 + 2] = z;
    }
    return pos;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        color="#3a4a5a" // Dark cold grey
        transparent
        opacity={0.4}
        blending={THREE.NormalBlending} // Normal blending for background stars to not over-shine
      />
    </points>
  );
};

export default Starfield;