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

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 500;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 8.2);

    // Gallery Studio Lighting: Pure white key + crisp cobalt rim + subtle silver bounce
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x1d4ed8, 22, 24);
    rimLight.position.set(-5.5, 2.5, 3.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.3);
    fillLight.position.set(5, -4, -3);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sleek Brushed Architectural Glass/Chrome Ribbon Sculpture (Monochrome + Cobalt edge reflection)
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.3, 180, 32, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff2f7,
      metalness: 0.72,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // 2. Crisp Cobalt Precision Inner Core
    const coreGeo = new THREE.OctahedronGeometry(0.58, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1.0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 3. Single Razor-Thin Obsidian Orbit Ring with One Cobalt Node
    const ringGroup = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(2.55, 0.016, 16, 160);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x0f1115,
      metalness: 0.9,
      roughness: 0.25,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringGroup.add(ringMesh);

    const nodeGeo = new THREE.SphereGeometry(0.11, 24, 24);
    const nodeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      metalness: 0.35,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
    nodeMesh.position.set(2.55, 0, 0);
    ringGroup.add(nodeMesh);

    ringGroup.rotation.x = 1.18;
    ringGroup.rotation.y = 0.28;
    rootGroup.add(ringGroup);

    // 4. Second Subtle Silver Ring (perpendicular depth)
    const ring2Group = new THREE.Group();
    const ring2Geo = new THREE.TorusGeometry(2.92, 0.009, 12, 160);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.8,
      roughness: 0.3,
      transparent: true,
      opacity: 0.55,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Group.add(ring2Mesh);
    ring2Group.rotation.x = -0.68;
    ring2Group.rotation.y = 0.92;
    rootGroup.add(ring2Group);

    // 5. Minimal Architectural Floating Monoliths (pure obsidian/cobalt/frost harmony)
    const pillGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
    const frostMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.35,
      roughness: 0.2,
      clearcoat: 1,
    });
    const obsMat = new THREE.MeshStandardMaterial({
      color: 0x0f1115,
      metalness: 0.75,
      roughness: 0.28,
    });
    const sats: { mesh: THREE.Mesh; baseAngle: number; dist: number; yOff: number; speed: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(pillGeo, i % 2 === 0 ? frostMat : obsMat);
      const scale = i % 3 === 0 ? 1.1 : 0.72;
      mesh.scale.set(scale, scale * 1.4, scale);
      const dist = 2.75 + (i % 2) * 0.45;
      const baseAngle = (i / 6) * Math.PI * 2;
      const yOff = Math.sin(i * 1.8) * 1.2;
      mesh.position.set(Math.cos(baseAngle) * dist, yOff, Math.sin(baseAngle) * dist * 0.7);
      rootGroup.add(mesh);
      sats.push({ mesh, baseAngle, dist, yOff, speed: 0.22 + (i % 3) * 0.06 });
    }

    // 6. Subtle Monochrome Fine Dust Field
    const pCount = 140;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 3.2 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x64748b,
      size: 0.042,
      transparent: true,
      opacity: 0.42,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const disposables = [
      knotGeo,
      knotMat,
      coreGeo,
      coreMat,
      ringGeo,
      ringMat,
      nodeGeo,
      nodeMat,
      ring2Geo,
      ring2Mat,
      pillGeo,
      frostMat,
      obsMat,
      pGeo,
      pMat,
    ];

    const target = { x: 0, y: 0, scrollY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const handleScroll = () => {
      target.scrollY = window.scrollY;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      knotMesh.rotation.x = t * 0.16;
      knotMesh.rotation.y = t * 0.24;
      coreMesh.rotation.x = -t * 0.38;
      coreMesh.rotation.y = -t * 0.44;
      ringGroup.rotation.z = t * 0.32;
      ring2Group.rotation.z = -t * 0.18;

      sats.forEach((s) => {
        const a = s.baseAngle + t * s.speed;
        s.mesh.position.x = Math.cos(a) * s.dist;
        s.mesh.position.z = Math.sin(a) * s.dist * 0.7;
        s.mesh.position.y = s.yOff + Math.sin(t * 1.1 + s.baseAngle) * 0.18;
        s.mesh.rotation.x = t * 0.4;
        s.mesh.rotation.y = t * 0.3;
      });

      particles.rotation.y = t * 0.03;

      const scrollTilt = Math.min(target.scrollY / 900, 1.0);
      rootGroup.rotation.y += (target.x * 0.38 + scrollTilt * 0.75 - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (-target.y * 0.22 + scrollTilt * 0.18 - rootGroup.rotation.x) * 0.05;
      rootGroup.position.y = Math.sin(t * 0.75) * 0.09;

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
      <div className={`flex items-center justify-center ${className}`}>
        <div className="w-56 h-56 rounded-full border border-ink/15 bg-gradient-to-br from-slate-200/50 via-white to-blue-100/60 shadow-inner" />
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
