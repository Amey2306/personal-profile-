import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  className?: string;
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 8.2);

    // Bright Daylight Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const cobaltLight = new THREE.PointLight(0x2563eb, 18, 22);
    cobaltLight.position.set(-5, 3, 4);
    scene.add(cobaltLight);

    const emeraldLight = new THREE.PointLight(0x059669, 16, 22);
    emeraldLight.position.set(5, -3, 3);
    scene.add(emeraldLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 14, 18);
    amberLight.position.set(0, 5, -3);
    scene.add(amberLight);

    // Master kinetic group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Central Iridescent Glass/Chrome Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 140, 24, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.28,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 1.0,
      iridescenceIOR: 1.45,
      iridescenceThicknessRange: [180, 620],
      reflectivity: 0.95,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // 2. Inner Crystal Core + Wireframe Cage
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x059669,
      metalness: 0.65,
      roughness: 0.14,
      clearcoat: 1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // 3. Three Precision Orbital Rings
    const ringConfigs = [
      { radius: 2.35, tube: 0.028, color: 0x1d4ed8, rx: 1.15, ry: 0.35, speed: 0.45 },
      { radius: 2.72, tube: 0.024, color: 0x059669, rx: -0.75, ry: 0.85, speed: -0.32 },
      { radius: 3.12, tube: 0.018, color: 0xd97706, rx: 0.45, ry: -0.9, speed: 0.25 },
    ];

    const ringGroups: { group: THREE.Group; speed: number }[] = [];
    const disposables: { dispose: () => void }[] = [
      knotGeo,
      knotMat,
      coreGeo,
      coreMat,
      wireGeo,
      wireMat,
    ];

    ringConfigs.forEach((cfg, idx) => {
      const rg = new THREE.Group();
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 128);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        metalness: 0.82,
        roughness: 0.18,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      rg.add(ring);

      // Orbital glowing satellite node on each ring
      const satGeo = new THREE.SphereGeometry(idx === 0 ? 0.13 : 0.1, 20, 20);
      const satMat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        metalness: 0.4,
        roughness: 0.1,
        clearcoat: 1,
        emissive: cfg.color,
        emissiveIntensity: 0.35,
      });
      const sat = new THREE.Mesh(satGeo, satMat);
      sat.position.set(cfg.radius, 0, 0);
      rg.add(sat);

      rg.rotation.x = cfg.rx;
      rg.rotation.y = cfg.ry;
      rootGroup.add(rg);
      ringGroups.push({ group: rg, speed: cfg.speed });
      disposables.push(rGeo, rMat, satGeo, satMat);
    });

    // 4. Floating Architectural 3D Data Bars (towers & revenue growth spiral)
    const barGroup = new THREE.Group();
    const barColors = [0x1d4ed8, 0x059669, 0xd97706, 0x0f172a];
    const barMeshes: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
    const barGeoUnit = new THREE.BoxGeometry(0.18, 1, 0.18);
    disposables.push(barGeoUnit);

    const barMaterials = barColors.map((c) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: c,
        metalness: 0.52,
        roughness: 0.2,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.82,
      });
      disposables.push(mat);
      return mat;
    });

    const totalBars = 14;
    for (let i = 0; i < totalBars; i++) {
      const angle = (i / totalBars) * Math.PI * 2;
      const dist = 2.85 + (i % 3) * 0.32;
      const h = 0.45 + (i / totalBars) * 1.15;
      const mesh = new THREE.Mesh(barGeoUnit, barMaterials[i % barMaterials.length]);
      mesh.scale.set(1, h, 1);
      const baseY = -1.75 + Math.sin(angle * 2) * 0.35;
      mesh.position.set(Math.cos(angle) * dist, baseY, Math.sin(angle) * dist * 0.72);
      barGroup.add(mesh);
      barMeshes.push({ mesh, baseY, phase: i * 0.55 });
    }
    rootGroup.add(barGroup);

    // 5. Floating Particle Constellation Field
    const particleCount = 240;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x1d4ed8),
      new THREE.Color(0x059669),
      new THREE.Color(0xd97706),
      new THREE.Color(0x334155),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    // Pointer & Scroll tracking for tactile 3D response
    const target = { x: 0, y: 0, scrollY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      target.x = nx;
      target.y = ny;
    };
    const handleScroll = () => {
      target.scrollY = window.scrollY;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth knot & core rotation
      knotMesh.rotation.x = t * 0.24;
      knotMesh.rotation.y = t * 0.34;
      coreMesh.rotation.x = -t * 0.48;
      coreMesh.rotation.y = -t * 0.62;
      wireMesh.rotation.y = t * 0.14;
      wireMesh.rotation.z = t * 0.08;

      // Orbital rings spin
      ringGroups.forEach(({ group, speed }) => {
        group.rotation.z += speed * 0.014;
        group.rotation.y += speed * 0.005;
      });

      // Rising growth bars gently breathe
      barGroup.rotation.y = t * 0.12;
      barMeshes.forEach((b) => {
        b.mesh.position.y = b.baseY + Math.sin(t * 1.4 + b.phase) * 0.14;
      });

      // Particles softly swirl
      particles.rotation.y = t * 0.04;
      particles.rotation.x = Math.sin(t * 0.08) * 0.08;

      // Smooth pointer + scroll spring easing
      const scrollBoost = Math.min(target.scrollY / 900, 1.2);
      rootGroup.rotation.y +=
        (target.x * 0.42 + scrollBoost * 0.85 - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x +=
        (-target.y * 0.28 + scrollBoost * 0.22 - rootGroup.rotation.x) * 0.05;
      rootGroup.position.y = Math.sin(t * 0.9) * 0.12;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-500/20 via-emerald-400/20 to-amber-400/20 blur-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
