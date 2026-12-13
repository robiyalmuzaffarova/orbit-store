"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ExplodedRing3DProps {
  /** Scroll progress 0..1 driven smoothly without React re-renders */
  progressRef: React.MutableRefObject<number>;
  className?: string;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Procedural high-contrast studio reflection map for aerospace titanium sheen */
function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#07050E");

  const panels: {
    pos: [number, number, number];
    rot: [number, number, number];
    size: [number, number];
    color: string;
  }[] = [
    { pos: [0, 9, 3], rot: [Math.PI / 2, 0, 0], size: [16, 6], color: "#FFFFFF" },
    { pos: [10, 3, 5], rot: [0, -Math.PI / 2.5, 0], size: [9, 12], color: "#D4C9FF" },
    { pos: [-10, 2, 4], rot: [0, Math.PI / 2.5, 0], size: [9, 12], color: "#8B74F2" },
    { pos: [0, -8, 4], rot: [-Math.PI / 2.2, 0, 0], size: [14, 5], color: "#1C1338" },
    { pos: [0, 2, -11], rot: [0, 0, 0], size: [18, 9], color: "#EAE6FA" },
  ];

  for (const panel of panels) {
    const geo = new THREE.PlaneGeometry(panel.size[0], panel.size[1]);
    const mat = new THREE.MeshBasicMaterial({
      color: panel.color,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...panel.pos);
    mesh.rotation.set(...panel.rot);
    envScene.add(mesh);
  }

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

/** Chamfered cylindrical ring lathe helper */
function createBandLathe(
  rIn: number,
  rOut: number,
  halfH: number,
  bevel: number,
  segments = 112
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(rIn + bevel * 0.45, -halfH),
    new THREE.Vector2(rIn, -halfH + bevel * 0.6),
    new THREE.Vector2(rIn, halfH - bevel * 0.6),
    new THREE.Vector2(rIn + bevel * 0.45, halfH),
    new THREE.Vector2(rOut - bevel, halfH),
    new THREE.Vector2(rOut, halfH - bevel),
    new THREE.Vector2(rOut, -halfH + bevel),
    new THREE.Vector2(rOut - bevel, -halfH),
    new THREE.Vector2(rIn + bevel * 0.45, -halfH),
  ];
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  return geo;
}

/** Flush four-point ORVIA star emblem */
function createFourPointStarGeometry(): THREE.ExtrudeGeometry {
  const s = 0.145;
  const inner = 0.032;
  const shape = new THREE.Shape();
  shape.moveTo(0, s);
  shape.quadraticCurveTo(inner * 0.55, inner * 0.55, s, 0);
  shape.quadraticCurveTo(inner * 0.55, -inner * 0.55, 0, -s);
  shape.quadraticCurveTo(-inner * 0.55, -inner * 0.55, -s, 0);
  shape.quadraticCurveTo(-inner * 0.55, inner * 0.55, 0, s);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.012,
    bevelEnabled: false,
    curveSegments: 16,
  });
}

export function ExplodedRing3D({
  progressRef,
  className = "",
}: ExplodedRing3DProps) {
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
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    const initialDesktop = container.clientWidth >= 1024;
    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      60
    );
    camera.position.set(0, 0.25, initialDesktop ? 8.15 : 9.6);

    // Three-point luxury product lighting + warm copper underside bounce
    const keyLight = new THREE.DirectionalLight("#FFFFFF", 2.8);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#C4B5FD", 22, 18);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight("#7E64E0", 14, 16);
    fillLight.position.set(4, -3.5, 4);
    scene.add(fillLight);

    const copperGlowLight = new THREE.PointLight("#E59F71", 8, 10);
    copperGlowLight.position.set(0, -1.5, 2.5);
    scene.add(copperGlowLight);

    // Root transform controlled by scroll choreography + user drag
    const stageGroup = new THREE.Group();
    stageGroup.position.set(initialDesktop ? 1.85 : 0, initialDesktop ? 0 : -1.05, 0);
    scene.add(stageGroup);

    const ringAssembly = new THREE.Group();
    stageGroup.add(ringAssembly);

    // Track geometries & materials for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // =========================================================================
    // LAYER 1: Outer Aerospace Titanium Shell (PVD-Coated Armor)
    // =========================================================================
    const layer1Shell = new THREE.Group();
    ringAssembly.add(layer1Shell);

    const shellGeo = createBandLathe(1.52, 1.66, 0.44, 0.055, 128);
    geometries.push(shellGeo);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#4B475E"),
      metalness: 0.95,
      roughness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.7,
    });
    materials.push(shellMat);
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    layer1Shell.add(shellMesh);

    // Precision dark obsidian inlay window on front face (+Z)
    const inlayGeo = new THREE.CylinderGeometry(
      1.664,
      1.664,
      0.72,
      36,
      1,
      true,
      -0.25,
      0.5
    );
    geometries.push(inlayGeo);
    const inlayMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0C0819"),
      metalness: 0.35,
      roughness: 0.1,
      clearcoat: 1,
      side: THREE.DoubleSide,
    });
    materials.push(inlayMat);
    layer1Shell.add(new THREE.Mesh(inlayGeo, inlayMat));

    // Signature Four-Point Star Emblem flush on front
    const starGeo = createFourPointStarGeometry();
    geometries.push(starGeo);
    const starMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#FFFFFF"),
      emissive: new THREE.Color("#C4B5FD"),
      emissiveIntensity: 0.95,
      metalness: 0.9,
      roughness: 0.1,
    });
    materials.push(starMat);
    const starMesh = new THREE.Mesh(starGeo, starMat);
    starMesh.position.set(0, 0, 1.663);
    layer1Shell.add(starMesh);

    // =========================================================================
    // LAYER 2: Structural Subframe (Torsional Titanium Chassis)
    // =========================================================================
    const layer2Subframe = new THREE.Group();
    ringAssembly.add(layer2Subframe);

    const subframeGeo = createBandLathe(1.445, 1.505, 0.39, 0.025, 96);
    geometries.push(subframeGeo);
    const subframeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#C9CDD8"),
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.4,
      envMapIntensity: 1.5,
    });
    materials.push(subframeMat);
    layer2Subframe.add(new THREE.Mesh(subframeGeo, subframeMat));

    // =========================================================================
    // LAYER 3: 360° Flexible PCB (FPCB) + BLE SoC + RF Antenna + Accelerometer
    // =========================================================================
    const layer3Fpcb = new THREE.Group();
    ringAssembly.add(layer3Fpcb);

    const fpcbGeo = createBandLathe(1.38, 1.43, 0.34, 0.014, 96);
    geometries.push(fpcbGeo);
    const fpcbMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1E1838"),
      metalness: 0.55,
      roughness: 0.32,
      clearcoat: 0.5,
    });
    materials.push(fpcbMat);
    layer3Fpcb.add(new THREE.Mesh(fpcbGeo, fpcbMat));

    // Gold/lavender micro-circuit traces wrapping the FPCB
    const traceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D8C7FF"),
      emissive: new THREE.Color("#7E64E0"),
      emissiveIntensity: 0.65,
      metalness: 0.9,
      roughness: 0.2,
    });
    materials.push(traceMat);
    for (const yOff of [-0.18, 0.0, 0.18]) {
      const traceGeo = new THREE.TorusGeometry(1.434, 0.008, 8, 96);
      geometries.push(traceGeo);
      const trace = new THREE.Mesh(traceGeo, traceMat);
      trace.rotation.x = Math.PI / 2;
      trace.position.y = yOff;
      layer3Fpcb.add(trace);
    }

    // Mounted silicon IC chips (BLE SoC, RF Antenna, 3-Axis Accelerometer)
    const chipMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#12101B"),
      metalness: 0.75,
      roughness: 0.22,
    });
    const chipPinMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#E5B883"),
      metalness: 0.95,
      roughness: 0.18,
    });
    materials.push(chipMat, chipPinMat);

    const chipGeo = new THREE.BoxGeometry(0.24, 0.2, 0.055);
    const pinGeo = new THREE.BoxGeometry(0.28, 0.23, 0.02);
    geometries.push(chipGeo, pinGeo);

    const chipAngles = [0.25, 1.65, 3.1, 4.75];
    for (const angle of chipAngles) {
      const chipHolder = new THREE.Group();
      const chip = new THREE.Mesh(chipGeo, chipMat);
      const pins = new THREE.Mesh(pinGeo, chipPinMat);
      pins.position.z = -0.02;
      chipHolder.add(chip, pins);
      chipHolder.position.set(
        Math.sin(angle) * 1.44,
        0,
        Math.cos(angle) * 1.44
      );
      chipHolder.rotation.y = angle;
      layer3Fpcb.add(chipHolder);
    }

    // =========================================================================
    // LAYER 4: Curved Micro-Battery (4–7 Day Cell) & Copper Inductive Coil
    // =========================================================================
    const layer4Power = new THREE.Group();
    ringAssembly.add(layer4Power);

    // Curved high-density battery arc
    const battGeo = new THREE.TorusGeometry(1.36, 0.068, 18, 64, Math.PI * 1.15);
    geometries.push(battGeo);
    const battMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#8B8E9E"),
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.6,
    });
    materials.push(battMat);
    const battMesh = new THREE.Mesh(battGeo, battMat);
    battMesh.rotation.x = Math.PI / 2;
    battMesh.rotation.z = 0.6;
    battMesh.position.y = 0.07;
    layer4Power.add(battMesh);

    // Warm copper wound inductive wireless charging coil
    const coilMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#E59F71"),
      emissive: new THREE.Color("#B85D32"),
      emissiveIntensity: 0.55,
      metalness: 0.92,
      roughness: 0.22,
    });
    materials.push(coilMat);
    for (const yOff of [-0.14, -0.09, -0.04, 0.01]) {
      const coilGeo = new THREE.TorusGeometry(1.355, 0.012, 12, 96);
      geometries.push(coilGeo);
      const coil = new THREE.Mesh(coilGeo, coilMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.y = yOff;
      layer4Power.add(coil);
    }

    // =========================================================================
    // LAYER 5: Optical PPG Sensors (HR, HRV, SpO2) & NTC Thermal Array
    // =========================================================================
    const layer5Sensors = new THREE.Group();
    ringAssembly.add(layer5Sensors);

    const carrierGeo = createBandLathe(1.315, 1.35, 0.24, 0.012, 84);
    geometries.push(carrierGeo);
    const carrierMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#251D40"),
      metalness: 0.6,
      roughness: 0.3,
    });
    materials.push(carrierMat);
    layer5Sensors.add(new THREE.Mesh(carrierGeo, carrierMat));

    // Glowing optical PPG micro-LEDs (Ruby Red, Emerald Green, Amber IR) + NTC Thermal
    const ledSpecs: { angle: number; color: string; emissive: string }[] = [
      { angle: Math.PI - 0.34, color: "#FF6B8A", emissive: "#FF2E5B" },
      { angle: Math.PI, color: "#6EE7B7", emissive: "#10B981" },
      { angle: Math.PI + 0.34, color: "#FBBF24", emissive: "#F59E0B" },
      { angle: 0.0, color: "#C4B5FD", emissive: "#8B74F2" },
      { angle: 0.42, color: "#6EE7B7", emissive: "#10B981" },
      { angle: -0.42, color: "#FF6B8A", emissive: "#FF2E5B" },
    ];
    const ledGeo = new THREE.SphereGeometry(0.056, 20, 20);
    geometries.push(ledGeo);

    const ledMaterials: THREE.MeshStandardMaterial[] = [];
    for (const spec of ledSpecs) {
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(spec.color),
        emissive: new THREE.Color(spec.emissive),
        emissiveIntensity: 2.2,
        roughness: 0.12,
      });
      materials.push(mat);
      ledMaterials.push(mat);
      const pod = new THREE.Mesh(ledGeo, mat);
      pod.position.set(
        Math.sin(spec.angle) * 1.32,
        0,
        Math.cos(spec.angle) * 1.32
      );
      layer5Sensors.add(pod);
    }

    // =========================================================================
    // LAYER 6: Biocompatible Inner Lining (Hypoallergenic Resin & Optical Lenses)
    // =========================================================================
    const layer6Lining = new THREE.Group();
    ringAssembly.add(layer6Lining);

    const liningGeo = createBandLathe(1.255, 1.31, 0.38, 0.04, 108);
    geometries.push(liningGeo);
    const liningMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2D2548"),
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.78,
      envMapIntensity: 1.4,
    });
    materials.push(liningMat);
    layer6Lining.add(new THREE.Mesh(liningGeo, liningMat));

    // =========================================================================
    // RESONANCE ORBITAL FIELD RINGS (Kinetic H1 inspired, ORVIA lavender DNA)
    // =========================================================================
    const fieldGroup = new THREE.Group();
    stageGroup.add(fieldGroup);

    const fieldRings: THREE.MeshBasicMaterial[] = [];
    const ringRadii = [2.15, 2.55, 2.98, 3.45];
    ringRadii.forEach((radius, idx) => {
      const geo = new THREE.TorusGeometry(radius, 0.004, 8, 128);
      geometries.push(geo);
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? "#C4B5FD" : "#7E64E0",
        transparent: true,
        opacity: 0.12,
      });
      materials.push(mat);
      fieldRings.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = Math.PI / 2.3 + idx * 0.08;
      mesh.rotation.y = -0.22 + idx * 0.06;
      fieldGroup.add(mesh);
    });

    // Subtle orbiting starlight point
    const starBeadGeo = new THREE.SphereGeometry(0.026, 16, 16);
    const starBeadMat = new THREE.MeshBasicMaterial({ color: "#EDE9FE" });
    geometries.push(starBeadGeo);
    materials.push(starBeadMat);
    const starBead = new THREE.Mesh(starBeadGeo, starBeadMat);
    stageGroup.add(starBead);

    // =========================================================================
    // INTERACTIVE DRAG-TO-ORBIT PHYSICS (Blends seamlessly with scroll)
    // =========================================================================
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let userOffsetX = 0;
    let userOffsetY = 0;
    let velX = 0;
    let velY = 0;

    const domEl = renderer.domElement;
    domEl.style.cursor = "grab";
    domEl.style.touchAction = "pan-y";

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      domEl.style.cursor = "grabbing";
      domEl.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.007;
      velX = dy * 0.005;
      userOffsetY += velY;
      userOffsetX = clamp(userOffsetX + velX, -0.75, 0.75);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      domEl.style.cursor = "grab";
      try {
        domEl.releasePointerCapture(e.pointerId);
      } catch {
        // Already released
      }
    };

    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointermove", onPointerMove);
    domEl.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("pointercancel", onPointerUp);

    let viewportW = container.clientWidth;
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      viewportW = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = viewportW / h;
      camera.updateProjectionMatrix();
      renderer.setSize(viewportW, h);
    });
    resizeObserver.observe(container);

    // =========================================================================
    // 60FPS SCROLL-SCRUBBED CHOREOGRAPHY LOOP
    // =========================================================================
    let rafId = 0;
    let clockTime = 0;
    let curProgress = progressRef.current;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      clockTime += 0.016;

      // Critically smooth scrub progress
      const targetProgress = clamp(progressRef.current, 0, 1);
      curProgress += (targetProgress - curProgress) * 0.095;

      // Inertial decay for user drag offsets
      if (!isDragging) {
        velX *= 0.92;
        velY *= 0.92;
        userOffsetY += velY;
        userOffsetX = clamp(userOffsetX + velX, -0.75, 0.75);
        // Very gentle spring back toward choreographed angle after drag stops
        userOffsetX *= 0.992;
      }

      const isDesktop = viewportW >= 1024;

      // Explode factor:
      // 0.00..0.24 -> 0 (assembled hero)
      // 0.24..0.50 -> 0 -> 1 (exploding apart into 6 concentric layers)
      // 0.50..0.72 -> 1 (full architectural breakdown)
      // 0.72..1.00 -> 1 -> 0.36 (dramatic semi-exploded macro core)
      const explodeIn = smoothstep(0.18, 0.46, curProgress);
      const explodeTighten = smoothstep(0.72, 0.96, curProgress);
      const explode = clamp(explodeIn - explodeTighten * 0.62, 0, 1);

      // Horizontal stage framing:
      // Beat 1 (Hero): framed cleanly in the right half (+1.85) with zero text overlap
      // Beat 2 (Exploded): dead center (0.0) between left & right leader callouts
      // Beat 3 (Core Macro): right side (+1.78) so left editorial specs shine clearly
      const toCenter = smoothstep(0.16, 0.42, curProgress);
      const toRightMacro = smoothstep(0.66, 0.88, curProgress);
      const baseDesktopX =
        1.85 * (1 - toCenter) + 1.78 * toRightMacro;
      const stageX = isDesktop ? baseDesktopX : 0;
      const mobileHeroDrop = (1 - toCenter) * -1.05;
      const stageY = isDesktop
        ? Math.sin(clockTime * 1.05) * 0.055
        : mobileHeroDrop + Math.sin(clockTime * 1.05) * 0.04;

      stageGroup.position.x += (stageX - stageGroup.position.x) * 0.1;
      stageGroup.position.y += (stageY - stageGroup.position.y) * 0.1;

      // Dynamic camera pull-back during full explosion, closer during core macro
      const baseZ = isDesktop ? 8.15 : 9.6;
      const targetCamZ =
        baseZ + explode * (isDesktop ? 0.85 : 0.9) - toRightMacro * 0.7;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;

      // Sculptural rotation choreography across beats
      const idleSway = isDragging ? 0 : Math.sin(clockTime * 0.5) * 0.18;
      const heroRx = 0.46;
      const heroRy = -0.35 + clockTime * 0.16;
      const heroRz = -0.22;

      const explodedRx = 0.52;
      const explodedRy = 0.58 + idleSway;
      const explodedRz = -0.88; // Diagonal horizontal explosion like Kinetic H1 + diagram

      const macroRx = 0.62;
      const macroRy = 1.95 + clockTime * 0.12;
      const macroRz = -0.45;

      const rx =
        heroRx * (1 - toCenter) +
        explodedRx * (toCenter - toRightMacro) +
        macroRx * toRightMacro +
        userOffsetX;
      const ry =
        heroRy * (1 - toCenter) +
        explodedRy * (toCenter - toRightMacro) +
        macroRy * toRightMacro +
        userOffsetY;
      const rz =
        heroRz * (1 - toCenter) +
        explodedRz * (toCenter - toRightMacro) +
        macroRz * toRightMacro;

      ringAssembly.rotation.set(rx, ry, rz);

      // Physically separate the 6 concentric layers along local Y axis!
      const spread = explode * (isDesktop ? 0.86 : 0.72);
      layer1Shell.position.y = 1.55 * spread;
      layer2Subframe.position.y = 0.92 * spread;
      layer3Fpcb.position.y = 0.30 * spread;
      layer4Power.position.y = -0.32 * spread;
      layer5Sensors.position.y = -0.94 * spread;
      layer6Lining.position.y = -1.52 * spread;

      // Subtle counter-rotation of internal layers during disassembly for precision feel
      layer2Subframe.rotation.y = spread * 0.25;
      layer3Fpcb.rotation.y = -spread * 0.42;
      layer4Power.rotation.y = spread * 0.35;
      layer5Sensors.rotation.y = -spread * 0.22;

      // Pulse optical PPG sensors & copper coil emissive intensity
      const pulse = 0.85 + 0.35 * Math.sin(clockTime * 3.4);
      for (const lMat of ledMaterials) {
        lMat.emissiveIntensity = (1.2 + explode * 1.9) * pulse;
      }
      coilMat.emissiveIntensity = 0.35 + explode * 0.75 + toRightMacro * 0.35;
      copperGlowLight.intensity = 4 + explode * 12;

      // Orbital resonance rings breathe with explosion
      fieldGroup.rotation.z = clockTime * 0.09;
      fieldRings.forEach((fMat, idx) => {
        const baseOp = idx === 0 ? 0.2 : 0.04;
        fMat.opacity = baseOp + explode * (0.34 - idx * 0.055);
      });

      // Orbit starlight bead
      const orbAngle = clockTime * 0.52;
      const beadPos = new THREE.Vector3(
        Math.cos(orbAngle) * 2.15,
        Math.sin(orbAngle) * 2.15,
        0
      );
      beadPos.applyEuler(new THREE.Euler(Math.PI / 2.3, -0.22, 0));
      starBead.position.copy(beadPos);
      starBead.rotation.y = clockTime * 2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointercancel", onPointerUp);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envMap.dispose();
      renderer.dispose();
    };
  }, [progressRef]);

  if (webglFailed) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <img
          src="./assets/ring-closeup.png"
          alt="ORVIA Smart Ring close-up"
          className="max-h-[75vh] w-auto object-contain orvia-plate-mask"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive scroll-scrubbed 3D ORVIA Smart Ring — scroll to explode layers or drag to rotate"
      className={`relative w-full h-full select-none ${className}`}
    />
  );
}
