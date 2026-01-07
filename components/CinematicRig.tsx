import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CinematicRigProps {
  children: React.ReactNode;
}

const CinematicRig: React.FC<CinematicRigProps> = ({ children }) => {
  const groupRef = useRef<THREE.Group>(null);
  const { camera, pointer } = useThree();

  // Initial setup for the camera
  // We don't use useEffect for position here to allow the rig to control it cleanly in the frame loop if needed,
  // but for a static approach, we set an initial target.
  
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // 1. Mouse Parallax (The "Cinematic Look" - dampening)
    // We rotate the UNIVERSE slightly based on mouse, rather than the camera,
    // or we rotate the group holding the camera. Here we rotate the object group.
    
    // Smooth dampening factor
    const damping = 2.5 * delta;

    // Target rotation based on mouse position (clamped and subtle)
    // X controls Yaw (Y-axis rotation), Y controls Pitch (X-axis rotation)
    const targetRotationX = (pointer.y * Math.PI) / 20; // Pitch: +/- 9 degrees
    const targetRotationY = (pointer.x * Math.PI) / 12; // Yaw: +/- 15 degrees

    // Interpolate current rotation to target
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, damping);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, damping);


    // 2. The "Slow Approach"
    // Move camera slowly along Z axis towards the galaxy, but stop before getting too close.
    // Start at roughly Z=12, approach Z=6 over a long time.
    const targetZ = 6;
    const speed = 0.05 * delta; // Very slow drift
    
    if (camera.position.z > targetZ) {
      camera.position.z -= speed;
    }

    // 3. Subtle Camera Roll/Banking based on horizontal mouse movement for extra immersion
    camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, -pointer.x * 0.05, damping);
  });

  return (
    <group ref={groupRef}>
      {children}
    </group>
  );
};

export default CinematicRig;