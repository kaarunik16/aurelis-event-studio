"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Respect user motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Check WebGL availability cleanly
    try {
      const testCanvas = document.createElement("canvas");
      if (
        !window.WebGLRenderingContext ||
        (!testCanvas.getContext("webgl") && !testCanvas.getContext("experimental-webgl"))
      ) {
        return;
      }
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.0016);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      2000,
    );
    camera.position.z = 640;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    const createParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(245, 242, 235, 0.95)");
      gradient.addColorStop(0.25, "rgba(200, 169, 110, 0.7)");
      gradient.addColorStop(0.55, "rgba(168, 137, 84, 0.25)");
      gradient.addColorStop(1, "rgba(9, 9, 11, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    };

    const particleTexture = createParticleTexture();

    const particleCount = 420;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1600;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1600;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1000;
      velocities[i] = Math.random() * 0.22 + 0.08;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 11,
      map: particleTexture ?? undefined,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: new THREE.Color(0xc8a96e),
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const ringsGroup = new THREE.Group();
    const ringDisposables: Array<{ geo: THREE.TorusGeometry; mat: THREE.MeshBasicMaterial }> = [];

    const ringConfigs = [
      { radius: 150, tube: 1.0, rotX: 0.8, rotY: 0.3, color: 0xc8a96e, op: 0.28 },
      { radius: 225, tube: 0.8, rotX: -0.5, rotY: 1.1, color: 0xa88954, op: 0.22 },
      { radius: 310, tube: 0.65, rotX: 1.1, rotY: -0.6, color: 0xb8b0a2, op: 0.14 },
    ];

    ringConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.op,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = cfg.rotX;
      mesh.rotation.y = cfg.rotY;
      ringsGroup.add(mesh);
      ringDisposables.push({ geo, mat });
    });

    ringsGroup.position.set(240, 20, -140);
    scene.add(ringsGroup);

    let targetX = 0;
    let targetY = 0;
    let targetScrollY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX = mouseX * 70;
      targetY = mouseY * 55;
    };

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      targetScrollY = progress * 240;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    let animationFrameId = 0;
    const clock = new THREE.Clock();
    let isPaused = document.hidden;

    const animate = () => {
      if (isPaused) return;
      animationFrameId = window.requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      camera.position.x += (targetX - camera.position.x) * 0.035;
      camera.position.y += (-targetScrollY + targetY - camera.position.y) * 0.035;
      camera.lookAt(0, -targetScrollY * 0.25, 0);

      particles.rotation.y = elapsedTime * 0.015;
      const pos = particles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += velocities[i];
        if (pos[i * 3 + 1] > 800) {
          pos[i * 3 + 1] = -800;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

      ringsGroup.rotation.y = elapsedTime * 0.04;
      ringsGroup.rotation.x = Math.sin(elapsedTime * 0.03) * 0.12;

      renderer.render(scene, camera);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true;
        clock.stop();
        if (animationFrameId !== 0) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      } else {
        isPaused = false;
        clock.start();
        animate();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    handleScroll();
    if (!isPaused) animate();

    return () => {
      if (animationFrameId !== 0) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      ringDisposables.forEach(({ geo, mat }) => {
        geo.dispose();
        mat.dispose();
      });
      geometry.dispose();
      material.dispose();
      particleTexture?.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="canvas-3d-background" aria-hidden="true" />;
}
