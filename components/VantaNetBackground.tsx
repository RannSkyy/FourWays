'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface VantaNetBackgroundProps {
  className?: string;
}

export function VantaNetBackground({ className = '' }: VantaNetBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // Verify WebGL availability gracefully before initializing Vanta
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) return;
    } catch {
      return;
    }

    let effect: { destroy: () => void } | null = null;
    let isMounted = true;

    const initVanta = async () => {
      try {
        // Compatibility shim for Three.js r187+ where THREE.VertexColors was replaced by boolean true
        const threeCompat = {
          ...THREE,
          VertexColors: true,
        };
        (window as unknown as { THREE: unknown }).THREE = threeCompat;

        const mod = await import('vanta/dist/vanta.net.min');
        const NET = mod.default;

        if (!isMounted || !el || typeof NET !== 'function') return;

        effect = NET({
          el,
          THREE: threeCompat,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0xe61e50,
          backgroundColor: 0x111111,
          points: 7,
          maxDistance: 19,
          spacing: 19,
          showDots: true,
        });
      } catch {
        // Fallback: subtle dark gradient remains visible without throwing
      }
    };

    initVanta();

    return () => {
      isMounted = false;
      try {
        effect?.destroy();
      } catch {
        // Ignore cleanup errors on unmount
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="vanta-net-bg"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
