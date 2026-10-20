"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const testCanvas = document.createElement("canvas");
      if (!window.WebGLRenderingContext || (!testCanvas.getContext("webgl") && !testCanvas.getContext("experimental-webgl"))) {
        return;
      }
    } catch {
      return;
    }

    // ─── SCENE SETUP ───
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x141412, 0.0018);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 600;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // ─── GLOWING GOLD PARTICLE TEXTURE (DYNAMIC) ───
    const createParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255, 248, 220, 1)");
      gradient.addColorStop(0.2, "rgba(229, 193, 88, 0.85)");
      gradient.addColorStop(0.5, "rgba(180, 140, 50, 0.35)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    };

    const particleTexture = createParticleTexture();

    // ─── 1. FLOATING GOLDEN STARDUST (PARTICLES) ───
    const particleCount = 750;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const opacities = new Float32Array(particleCount);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // Wide distribution in 3D space
      positions[i * 3] = (Math.random() - 0.5) * 1600;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1800;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1200;

      velocities[i * 3] = (Math.random() - 0.5) * 0.25;
      velocities[i * 3 + 1] = Math.random() * 0.4 + 0.1; // Gentle upward drift
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.2;

      scales[i] = Math.random() * 8 + 4;
      opacities[i] = Math.random() * 0.7 + 0.3;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      size: 14,
      map: particleTexture ?? undefined,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: new THREE.Color(0xd4af37),
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // ─── 2. FLOATING LUXURY 3D RINGS (CELESTIAL/INSTALLATION SCULPTURE) ───
    const ringsGroup = new THREE.Group();

    // Golden metallic rings reminiscent of high-end gala ceiling installations
    const ringConfigs = [
      { radius: 140, tube: 1.2, rotX: 0.8, rotY: 0.3, color: 0xd4af37, op: 0.5 },
      { radius: 210, tube: 0.9, rotX: -0.5, rotY: 1.1, color: 0xe5c158, op: 0.4 },
      { radius: 290, tube: 0.7, rotX: 1.2, rotY: -0.7, color: 0xc49b38, op: 0.3 },
      { radius: 380, tube: 0.6, rotX: -0.9, rotY: 0.6, color: 0xecd79b, op: 0.25 },
    ];

    ringConfigs.forEach((cfg) => {
      const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const ringMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.op,
        wireframe: false,
      });
      const mesh = new THREE.Mesh(ringGeo, ringMat);
      mesh.rotation.x = cfg.rotX;
      mesh.rotation.y = cfg.rotY;
      ringsGroup.add(mesh);
    });

    // Elegant curved orbit ring
    const curveGeo = new THREE.TorusGeometry(180, 0.5, 8, 100);
    const curveMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      wireframe: true,
    });
    const curveMesh = new THREE.Mesh(curveGeo, curveMat);
    curveMesh.rotation.x = Math.PI / 3;
    ringsGroup.add(curveMesh);

    ringsGroup.position.set(220, 40, -100);
    scene.add(ringsGroup);

    // ─── 3. SECONDARY FAINT 3D GEOMETRIC CONSTELLATION ───
    const constellationGeo = new THREE.IcosahedronGeometry(90, 1);
    const constellationWire = new THREE.WireframeGeometry(constellationGeo);
    const constellationLine = new THREE.LineSegments(
      constellationWire,
      new THREE.LineBasicMaterial({
        color: 0xd4af37,
        transparent: true,
        opacity: 0.22,
      })
    );
    constellationLine.position.set(-280, -120, -50);
    scene.add(constellationLine);

    // ─── LIGHTING ───
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mouseLight = new THREE.PointLight(0xe5c158, 2, 800);
    mouseLight.position.set(0, 0, 300);
    scene.add(mouseLight);

    // ─── MOUSE & SCROLL INTERACTION ───
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let scrollY = 0;
    let targetScrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalized between -1 and 1
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX = mouseX * 120;
      targetY = mouseY * 100;

      // Update point light position
      mouseLight.position.x = mouseX * 350;
      mouseLight.position.y = mouseY * 300;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollY / docHeight : 0;
      targetScrollY = progress * 400; // 3D camera travel distance
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Initial sync
    handleScroll();

    // ─── ANIMATION LOOP ───
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth camera interpolation based on mouse tilt & scroll
      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (-targetScrollY + targetY - camera.position.y) * 0.04;
      camera.lookAt(0, -targetScrollY * 0.3, 0);

      // Rotate stardust gently
      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.x = Math.sin(elapsedTime * 0.03) * 0.05;

      // Drift individual particles upwards
      const pos = particles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += velocities[i * 3 + 1];
        pos[i * 3] += Math.sin(elapsedTime + i) * 0.1;

        // Reset if drifted beyond top
        if (pos[i * 3 + 1] > 900) {
          pos[i * 3 + 1] = -900;
        }
      }
      particles.geometry.attributes.position.needsUpdate = true;

      // Rotate luxury rings gracefully
      ringsGroup.rotation.y = elapsedTime * 0.06;
      ringsGroup.rotation.x = Math.sin(elapsedTime * 0.04) * 0.15;
      ringsGroup.rotation.z = elapsedTime * 0.03;

      // Orbit the secondary constellation
      constellationLine.rotation.x = elapsedTime * 0.05;
      constellationLine.rotation.y = elapsedTime * 0.08;
      constellationLine.position.y = -120 + Math.sin(elapsedTime * 0.7) * 20;

      renderer.render(scene, camera);
    };

    animate();

    // ─── CLEANUP ───
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      geometry.dispose();
      material.dispose();
      particleTexture?.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="canvas-3d-background"
      aria-hidden="true"
    />
  );
}
