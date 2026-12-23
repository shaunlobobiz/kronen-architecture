import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ArchitecturalScene3DProps {
  className?: string;
}

export const ArchitecturalScene3D: React.FC<ArchitecturalScene3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Respect reduced motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frameId = 0;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 8.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(1);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Master architectural wireframe group (Cantilevered modernist structure)
    const structureGroup = new THREE.Group();
    scene.add(structureGroup);

    const lineMaterialPrimary = new THREE.LineBasicMaterial({
      color: 0xb89f80,
      transparent: true,
      opacity: 0.24,
    });

    const lineMaterialSubtle = new THREE.LineBasicMaterial({
      color: 0xf4f1ec,
      transparent: true,
      opacity: 0.1,
    });

    // Helper to create architectural wireframe volumes
    const addWireBox = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.LineBasicMaterial
    ) => {
      const box = new THREE.BoxGeometry(w, h, d);
      const edges = new THREE.EdgesGeometry(box);
      const line = new THREE.LineSegments(edges, mat);
      line.position.set(x, y, z);
      structureGroup.add(line);
      box.dispose();
    };

    // Cantilevered architectural volumes
    addWireBox(4.4, 0.45, 2.6, 0.4, 1.15, 0, lineMaterialPrimary);
    addWireBox(3.1, 1.2, 2.0, -0.45, 0.3, -0.25, lineMaterialSubtle);
    addWireBox(5.2, 0.35, 3.0, 0, -0.55, 0.15, lineMaterialPrimary);
    addWireBox(1.2, 2.1, 1.2, 1.45, 0.15, 0.2, lineMaterialSubtle);

    // Structural datum grid plane underneath
    const gridHelper = new THREE.GridHelper(16, 16, 0xb89f80, 0xf4f1ec);
    const gridMaterials = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.07;
    });
    gridHelper.position.y = -1.65;
    structureGroup.add(gridHelper);

    // Initial architectural axonometric angle
    structureGroup.rotation.x = 0.24;
    structureGroup.rotation.y = -0.48;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.2;
    };

    const onScroll = () => {
      const heroProgress = Math.min(window.scrollY / (window.innerHeight * 1.4), 1);
      scrollFactor = heroProgress;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let clockTime = 0;
    let lastFrame = 0;
    let sceneVisible = true;
    let rafId = 0;

    // Skip rendering entirely while offscreen or hidden to save battery/GPU
    let inViewObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      inViewObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            sceneVisible = entry.isIntersecting;
            if (sceneVisible && !document.hidden) {
              cancelAnimationFrame(frameId);
              lastFrame = 0;
              frameId = requestAnimationFrame(animate);
            }
          });
        },
        { threshold: 0.01 }
      );
      inViewObserver.observe(container);
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
      } else if (sceneVisible) {
        lastFrame = 0;
        cancelAnimationFrame(frameId);
        frameId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const animate = (now: number) => {
      if (document.hidden || !sceneVisible) return;
      rafId = requestAnimationFrame(animate);
      frameId = rafId;

      // Cap the subtle wireframe overlay to ~30fps to keep scrolling silky
      if (now - lastFrame < 33) return;
      const delta = lastFrame ? Math.min(now - lastFrame, 100) : 33;
      lastFrame = now;
      clockTime += delta * 0.0001;

      const desiredRotY = -0.48 + clockTime * 0.25 + targetMouseX + scrollFactor * 0.65;
      const desiredRotX = 0.24 + targetMouseY - scrollFactor * 0.22;

      const ease = Math.min(1, delta / 33) * 0.04;
      structureGroup.rotation.y += (desiredRotY - structureGroup.rotation.y) * ease;
      structureGroup.rotation.x += (desiredRotX - structureGroup.rotation.x) * ease;
      camera.position.z = 8.5 - scrollFactor * 2.1;
      camera.position.y = 0.6 + scrollFactor * 0.4;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);
    frameId = rafId;

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(rafId);
      inViewObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      structureGroup.traverse((obj) => {
        if (obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      lineMaterialPrimary.dispose();
      lineMaterialSubtle.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`pointer-events-none ${className}`} aria-hidden="true" />;
};
