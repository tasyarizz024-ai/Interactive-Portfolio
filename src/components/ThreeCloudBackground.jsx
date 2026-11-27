import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * ThreeCloudBackground
 * Minimal, airy 3D ambient floating particles.
 * Kept lightweight and calm to maintain clean background aesthetics.
 */
export default function ThreeCloudBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const scene = new THREE.Scene();
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    currentMount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xd8b4fe, 1.2);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    const group = new THREE.Group();
    scene.add(group);

    const mat = new THREE.MeshStandardMaterial({
      color: 0xd8b4fe,
      roughness: 0.3,
      metalness: 0.1,
      transparent: true,
      opacity: 0.45,
    });

    const sphereGeo = new THREE.SphereGeometry(0.8, 24, 24);
    const orbs = [];

    // Only 6 subtle floating orbs along the outer perimeter
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(sphereGeo, mat);
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * (8 + Math.random() * 4);
      const y = (Math.random() - 0.5) * 12;
      const z = (Math.random() - 0.5) * 6;

      mesh.position.set(x, y, z);
      const s = 0.35 + Math.random() * 0.4;
      mesh.scale.set(s, s, s);

      group.add(mesh);
      orbs.push({ mesh, initialY: y, speed: 0.6 + Math.random() * 0.6 });
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (event) => {
      const { innerWidth, innerHeight } = window;
      targetX = (event.clientX / innerWidth - 0.5) * 1.5;
      targetY = (event.clientY / innerHeight - 0.5) * -1.5;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!currentMount) return;
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentX += (targetX - currentX) * 0.04;
      currentY += (targetY - currentY) * 0.04;
      group.rotation.y = currentX * 0.1;
      group.rotation.x = currentY * 0.08;

      orbs.forEach((orb, i) => {
        orb.mesh.position.y = orb.initialY + Math.sin(elapsed * orb.speed + i) * 0.3;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      sphereGeo.dispose();
      mat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-60"
      aria-hidden="true"
    />
  );
}
