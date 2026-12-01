import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function useDisposeGroup(groupRef, deps = []) {
  useEffect(() => {
    const group = groupRef.current;
    return () => {
      if (!group) return;
      const geometries = new Set();
      const materials = new Set();
      group.traverse((child) => {
        if (!child.isMesh) return;
        if (child.geometry) geometries.add(child.geometry);
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => m && materials.add(m));
      });
      geometries.forEach((g) => g.dispose?.());
      materials.forEach((m) => m.dispose?.());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * 3D Water Sculpture: Crystalline physical water droplet poised above
 * concentric standing ripple rings and floating satellite droplets.
 */
export function WaterSculptureModel({ reducedMotion, onModelLoaded }) {
  const rootRef = useRef(null);
  const dropletRef = useRef(null);
  const satARef = useRef(null);
  const satBRef = useRef(null);
  const crownRef = useRef(null);

  useEffect(() => {
    onModelLoaded?.();
  }, [onModelLoaded]);

  const { dropletGeo, poolGeo, waveGeoA, waveGeoB, splashGeo } = useMemo(() => {
    // Classic smooth teardrop silhouette via analytical profile
    const dropletPts = [];
    const steps = 44;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 = bottom pole, 1 = top tip
      const theta = t * Math.PI;
      // Teardrop equation: bulbous base tapering smoothly into an upright tip
      const r = Math.sin(theta) * Math.pow(Math.sin(theta / 2), 0.72) * 0.92;
      const y = (1 - Math.cos(theta)) * 1.18 - 0.1;
      dropletPts.push(new THREE.Vector2(Math.max(0, r), y));
    }
    const dGeo = new THREE.LatheGeometry(dropletPts, 64);
    dGeo.computeVertexNormals();

    // Shallow calm water disc
    const pGeo = new THREE.CylinderGeometry(2.35, 2.42, 0.08, 64);

    // Inner standing ripple wave
    const wPtsA = [];
    for (let i = 0; i <= 36; i++) {
      const r = 0.35 + (i / 36) * 1.15;
      const envelope = Math.sin(((r - 0.35) / 1.15) * Math.PI);
      const y = 0.04 + envelope * (0.14 + 0.06 * Math.cos((r - 0.5) * 10));
      wPtsA.push(new THREE.Vector2(r, Math.max(0.02, y)));
    }
    const wGeoA = new THREE.LatheGeometry(wPtsA, 64);
    wGeoA.computeVertexNormals();

    // Outer subtle ripple ring
    const wPtsB = [];
    for (let i = 0; i <= 32; i++) {
      const r = 1.25 + (i / 32) * 0.98;
      const envelope = Math.sin(((r - 1.25) / 0.98) * Math.PI);
      const y = 0.03 + envelope * 0.075;
      wPtsB.push(new THREE.Vector2(r, Math.max(0.02, y)));
    }
    const wGeoB = new THREE.LatheGeometry(wPtsB, 64);
    wGeoB.computeVertexNormals();

    // Rising splash crown ring around impact center
    const sPts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const r = 0.25 + t * 0.36;
      const y = 0.04 + Math.sin(t * Math.PI * 0.85) * 0.34;
      sPts.push(new THREE.Vector2(r, y));
    }
    const sGeo = new THREE.LatheGeometry(sPts, 48);
    sGeo.computeVertexNormals();

    return {
      dropletGeo: dGeo,
      poolGeo: pGeo,
      waveGeoA: wGeoA,
      waveGeoB: wGeoB,
      splashGeo: sGeo,
    };
  }, []);

  useDisposeGroup(rootRef, [dropletGeo, poolGeo, waveGeoA, waveGeoB, splashGeo]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (dropletRef.current) {
      dropletRef.current.position.y = 1.08 + Math.sin(t * 1.35) * 0.08;
      dropletRef.current.rotation.y = t * 0.18;
    }
    if (satARef.current) {
      satARef.current.position.y = 2.45 + Math.sin(t * 1.7 + 1.1) * 0.06;
    }
    if (satBRef.current) {
      satBRef.current.position.y = 1.62 + Math.cos(t * 1.5 + 0.5) * 0.05;
    }
    if (crownRef.current) {
      const pulse = 1 + Math.sin(t * 1.35 - 0.6) * 0.015;
      crownRef.current.scale.set(pulse, 1, pulse);
    }
  });

  const waterMaterialProps = {
    color: '#cce7f7',
    transmission: 0.92,
    opacity: 1,
    transparent: true,
    ior: 1.333,
    thickness: 1.9,
    roughness: 0.04,
    metalness: 0.0,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    attenuationColor: '#256fa8',
    attenuationDistance: 2.6,
    envMapIntensity: 1.65,
  };

  const poolMaterialProps = {
    color: '#9ecde8',
    transmission: 0.84,
    opacity: 0.95,
    transparent: true,
    ior: 1.333,
    thickness: 0.7,
    roughness: 0.06,
    metalness: 0.0,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    attenuationColor: '#1b588c',
    attenuationDistance: 2.2,
    envMapIntensity: 1.4,
    side: THREE.DoubleSide,
  };

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* Main suspended crystal droplet */}
      <mesh ref={dropletRef} geometry={dropletGeo} position={[0, 1.08, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial {...waterMaterialProps} />
      </mesh>

      {/* Satellite micro-droplets */}
      <mesh ref={satARef} position={[0.58, 2.45, 0.34]} scale={[0.9, 1.18, 0.9]} castShadow>
        <sphereGeometry args={[0.13, 32, 24]} />
        <meshPhysicalMaterial {...waterMaterialProps} thickness={0.6} />
      </mesh>
      <mesh ref={satBRef} position={[-0.78, 1.62, -0.28]} scale={[0.92, 1.15, 0.92]} castShadow>
        <sphereGeometry args={[0.095, 28, 20]} />
        <meshPhysicalMaterial {...waterMaterialProps} thickness={0.5} />
      </mesh>

      {/* Water surface basin & standing ripples */}
      <mesh geometry={poolGeo} position={[0, 0.04, 0]} receiveShadow>
        <meshPhysicalMaterial {...poolMaterialProps} />
      </mesh>

      <group ref={crownRef}>
        <mesh geometry={splashGeo} position={[0, 0.03, 0]}>
          <meshPhysicalMaterial {...poolMaterialProps} />
        </mesh>
        <mesh geometry={waveGeoA} position={[0, 0.02, 0]}>
          <meshPhysicalMaterial {...poolMaterialProps} />
        </mesh>
        <mesh geometry={waveGeoB} position={[0, 0.02, 0]}>
          <meshPhysicalMaterial {...poolMaterialProps} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3D Water Pump: Industrial horizontal centrifugal booster pump assembly
 * with ribbed motor housing, cast volute, bolted flanges, brass check valve,
 * and analog pressure gauge mounted on a steel skid.
 */
export function WaterPumpModel({ onModelLoaded }) {
  const rootRef = useRef(null);

  useEffect(() => {
    onModelLoaded?.();
  }, [onModelLoaded]);

  useDisposeGroup(rootRef, []);

  const finOffsets = [-0.62, -0.46, -0.3, -0.14, 0.02, 0.18, 0.34, 0.5];
  const flangeAngles = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i / 8) * Math.PI * 2);
  const footCoords = [
    [-1.45, 0.14, 0.72],
    [1.45, 0.14, 0.72],
    [-1.45, 0.14, -0.72],
    [1.45, 0.14, -0.72],
  ];

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* Cast-iron mounting skid */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.35, 0.24, 1.78]} />
        <meshStandardMaterial color="#1B2A3E" metalness={0.62} roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.05, 1.56]} />
        <meshStandardMaterial color="#273A54" metalness={0.68} roughness={0.38} />
      </mesh>

      {/* Corner mounting bolts */}
      {footCoords.map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y + 0.14, z]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 0.1, 6]} />
          <meshStandardMaterial color="#C8D1DC" metalness={0.85} roughness={0.22} />
        </mesh>
      ))}

      {/* Motor mounting saddle */}
      <mesh position={[-0.68, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.34, 1.02]} />
        <meshStandardMaterial color="#142338" metalness={0.55} roughness={0.52} />
      </mesh>

      {/* Electric motor barrel */}
      <mesh position={[-0.65, 1.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.66, 0.66, 1.62, 40]} />
        <meshStandardMaterial color="#0F233C" metalness={0.52} roughness={0.36} />
      </mesh>

      {/* Radial cooling fins */}
      {finOffsets.map((xPos, idx) => (
        <mesh key={idx} position={[xPos - 0.56, 1.08, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.66, 0.024, 12, 40]} />
          <meshStandardMaterial color="#17304F" metalness={0.58} roughness={0.34} />
        </mesh>
      ))}

      {/* Rear fan cowl */}
      <mesh position={[-1.56, 1.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.68, 0.36, 36]} />
        <meshStandardMaterial color="#182C46" metalness={0.56} roughness={0.4} />
      </mesh>
      <mesh position={[-1.76, 1.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.45, 0.6, 0.08, 32]} />
        <meshStandardMaterial color="#0B192C" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Motor electrical junction box */}
      <mesh position={[-0.62, 1.84, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.34, 0.48]} />
        <meshStandardMaterial color="#1A2F4B" metalness={0.55} roughness={0.38} />
      </mesh>
      <mesh position={[-0.62, 2.03, 0]} castShadow>
        <boxGeometry args={[0.56, 0.06, 0.52]} />
        <meshStandardMaterial color="#C5A467" metalness={0.78} roughness={0.28} />
      </mesh>
      <mesh position={[-0.3, 1.84, 0.12]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.14, 16]} />
        <meshStandardMaterial color="#C5A467" metalness={0.82} roughness={0.24} />
      </mesh>

      {/* Drive shaft & brass coupling housing */}
      <mesh position={[0.38, 1.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.52, 24]} />
        <meshStandardMaterial color="#D4DCE5" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0.44, 1.08, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.42, 28]} />
        <meshStandardMaterial color="#25374E" metalness={0.68} roughness={0.36} />
      </mesh>
      <mesh position={[0.44, 1.29, 0]} castShadow>
        <boxGeometry args={[0.26, 0.04, 0.2]} />
        <meshStandardMaterial color="#C5A467" metalness={0.8} roughness={0.25} />
      </mesh>

      {/* Pump pedestal support */}
      <mesh position={[1.02, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.68, 0.44, 0.76]} />
        <meshStandardMaterial color="#142338" metalness={0.58} roughness={0.5} />
      </mesh>

      {/* Cast spiral volute casing */}
      <mesh position={[1.05, 1.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.74, 0.74, 0.56, 44]} />
        <meshStandardMaterial color="#1F3654" metalness={0.64} roughness={0.38} />
      </mesh>
      <mesh position={[1.35, 1.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.66, 0.72, 0.1, 40]} />
        <meshStandardMaterial color="#2C4669" metalness={0.7} roughness={0.32} />
      </mesh>

      {/* Inspection face bolts on volute */}
      {flangeAngles.map((ang, idx) => (
        <mesh
          key={idx}
          position={[1.41, 1.12 + Math.sin(ang) * 0.54, Math.cos(ang) * 0.54]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.036, 0.036, 0.06, 6]} />
          <meshStandardMaterial color="#D6DEE7" metalness={0.88} roughness={0.2} />
        </mesh>
      ))}

      {/* Horizontal suction intake pipe & flange */}
      <mesh position={[1.66, 1.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.24, 0.62, 32]} />
        <meshStandardMaterial color="#C8D2DE" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[1.97, 1.12, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.08, 32]} />
        <meshStandardMaterial color="#B59254" metalness={0.82} roughness={0.26} />
      </mesh>

      {/* Vertical discharge riser, check valve & flange */}
      <mesh position={[1.05, 1.98, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.21, 0.23, 0.64, 32]} />
        <meshStandardMaterial color="#CED7E2" metalness={0.86} roughness={0.22} />
      </mesh>
      {/* Forged brass check valve body */}
      <mesh position={[1.05, 2.38, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.26, 24]} />
        <meshStandardMaterial color="#C5A467" metalness={0.82} roughness={0.26} />
      </mesh>
      {/* Valve lever arm */}
      <mesh position={[1.28, 2.4, 0.28]} rotation={[0.45, 0, -0.25]} castShadow>
        <boxGeometry args={[0.06, 0.06, 0.52]} />
        <meshStandardMaterial color="#9E2A2B" metalness={0.25} roughness={0.45} />
      </mesh>
      {/* Top discharge collar & flange */}
      <mesh position={[1.05, 2.68, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.36, 32]} />
        <meshStandardMaterial color="#CED7E2" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[1.05, 2.86, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.07, 32]} />
        <meshStandardMaterial color="#1F3654" metalness={0.68} roughness={0.34} />
      </mesh>

      {/* Analog pressure gauge mounted on riser */}
      <mesh position={[1.05, 2.1, 0.3]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.2, 16]} />
        <meshStandardMaterial color="#C5A467" metalness={0.84} roughness={0.24} />
      </mesh>
      <mesh position={[1.05, 2.1, 0.42]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.17, 0.17, 0.08, 32]} />
        <meshStandardMaterial color="#C5A467" metalness={0.82} roughness={0.26} />
      </mesh>
      <mesh position={[1.05, 2.1, 0.465]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.145, 0.145, 0.01, 32]} />
        <meshStandardMaterial color="#F8F7F4" metalness={0.05} roughness={0.4} />
      </mesh>
      <mesh position={[1.08, 2.13, 0.474]} rotation={[0, 0, -0.55]}>
        <boxGeometry args={[0.014, 0.1, 0.01]} />
        <meshStandardMaterial color="#0B192C" />
      </mesh>
    </group>
  );
}

/**
 * 3D Water Filtration System: Multi-stage whole-house conditioner & filtration unit
 * featuring main fiberglass mineral tank, metered digital control valve,
 * dual sediment & carbon housings, and copper-brass manifold piping.
 */
export function WaterFiltrationModel({ onModelLoaded }) {
  const rootRef = useRef(null);

  useEffect(() => {
    onModelLoaded?.();
  }, [onModelLoaded]);

  const { tankProfileGeo, pipeCurveA, pipeCurveB, outletCurve } = useMemo(() => {
    // FRP tank dome-and-barrel Lathe profile
    const pts = [];
    pts.push(new THREE.Vector2(0, 0.05));
    pts.push(new THREE.Vector2(0.76, 0.05));
    pts.push(new THREE.Vector2(0.76, 2.45));
    for (let i = 0; i <= 18; i++) {
      const a = (i / 18) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.cos(a) * 0.76, 2.45 + Math.sin(a) * 0.62));
    }
    const tankGeo = new THREE.LatheGeometry(pts, 48);
    tankGeo.computeVertexNormals();

    const pCurveA = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.32, 2.26, 0.22),
        new THREE.Vector3(-0.98, 2.26, 0.22),
        new THREE.Vector3(-0.72, 2.26, 0.22),
      ]),
      16,
      0.06,
      16,
      false
    );

    const pCurveB = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.34, 2.26, 0.22),
        new THREE.Vector3(-0.08, 2.26, 0.22),
        new THREE.Vector3(0.08, 2.86, 0.14),
        new THREE.Vector3(0.45, 3.22, 0.1),
      ]),
      24,
      0.06,
      16,
      false
    );

    const oCurve = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.96, 3.22, -0.08),
        new THREE.Vector3(1.38, 3.22, -0.08),
        new THREE.Vector3(1.48, 2.75, -0.08),
      ]),
      18,
      0.06,
      16,
      false
    );

    return { tankProfileGeo: tankGeo, pipeCurveA: pCurveA, pipeCurveB: pCurveB, outletCurve: oCurve };
  }, []);

  useDisposeGroup(rootRef, [tankProfileGeo, pipeCurveA, pipeCurveB, outletCurve]);

  return (
    <group ref={rootRef} position={[0, 0, 0]}>
      {/* Ground equipment tray / skid */}
      <mesh position={[-0.08, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.15, 0.12, 1.85]} />
        <meshStandardMaterial color="#1C2A3B" metalness={0.55} roughness={0.5} />
      </mesh>

      {/* Main mineral/carbon pressure tank */}
      <mesh position={[0.7, 0.08, 0]} geometry={tankProfileGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#0D1F36"
          metalness={0.18}
          roughness={0.26}
          clearcoat={0.75}
          clearcoatRoughness={0.22}
        />
      </mesh>
      {/* Tank bottom protective boot */}
      <mesh position={[0.7, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.79, 0.81, 0.36, 44]} />
        <meshStandardMaterial color="#111923" metalness={0.15} roughness={0.65} />
      </mesh>
      {/* Champagne-gold brand collar band */}
      <mesh position={[0.7, 2.15, 0]}>
        <cylinderGeometry args={[0.768, 0.768, 0.18, 48, 1, true]} />
        <meshStandardMaterial color="#C5A467" metalness={0.78} roughness={0.28} side={THREE.DoubleSide} />
      </mesh>

      {/* Top metered digital control head valve */}
      <mesh position={[0.7, 3.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.22, 0.42, 28]} />
        <meshStandardMaterial color="#1B2838" metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0.7, 3.44, 0.14]} rotation={[-0.22, 0, 0]} castShadow>
        <boxGeometry args={[0.58, 0.36, 0.36]} />
        <meshStandardMaterial color="#142130" metalness={0.3} roughness={0.42} />
      </mesh>
      {/* Control display screen */}
      <mesh position={[0.7, 3.46, 0.325]} rotation={[-0.22, 0, 0]}>
        <boxGeometry args={[0.38, 0.18, 0.015]} />
        <meshStandardMaterial
          color="#8FC6E8"
          emissive="#2E6B9E"
          emissiveIntensity={0.45}
          roughness={0.2}
        />
      </mesh>
      {/* Bypass valve knobs */}
      <mesh position={[0.42, 3.22, 0.1]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.26, 20]} />
        <meshStandardMaterial color="#C5A467" metalness={0.82} roughness={0.25} />
      </mesh>
      <mesh position={[0.98, 3.22, -0.08]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.26, 20]} />
        <meshStandardMaterial color="#C5A467" metalness={0.82} roughness={0.25} />
      </mesh>

      {/* Dual Stage Filter Mounting Frame */}
      <mesh position={[-0.88, 1.32, -0.26]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 2.42, 0.1]} />
        <meshStandardMaterial color="#273A54" metalness={0.65} roughness={0.42} />
      </mesh>
      <mesh position={[-0.88, 2.38, 0.02]} castShadow>
        <boxGeometry args={[1.48, 0.12, 0.62]} />
        <meshStandardMaterial color="#273A54" metalness={0.65} roughness={0.42} />
      </mesh>

      {/* Stage 1: Clear/Aqua Sediment Housing showing pleated core */}
      <group position={[-1.24, 1.48, 0.22]}>
        {/* Internal pleated sediment cartridge */}
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[0.21, 0.21, 1.24, 24]} />
          <meshStandardMaterial color="#F2EFE8" roughness={0.75} metalness={0.05} />
        </mesh>
        {/* Translucent blue-tinted outer bowl */}
        <mesh position={[0, -0.06, 0]} castShadow>
          <cylinderGeometry args={[0.29, 0.26, 1.42, 36]} />
          <meshPhysicalMaterial
            color="#A8D4EE"
            transmission={0.68}
            transparent
            opacity={0.92}
            ior={1.48}
            roughness={0.1}
            thickness={0.4}
          />
        </mesh>
        {/* Heavy top sump cap */}
        <mesh position={[0, 0.72, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.31, 0.22, 32]} />
          <meshStandardMaterial color="#0B192C" metalness={0.3} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.85, 0.16]}>
          <cylinderGeometry args={[0.04, 0.04, 0.06, 16]} />
          <meshStandardMaterial color="#9E2A2B" roughness={0.4} />
        </mesh>
      </group>

      {/* Stage 2: Deep Navy Carbon Block Housing */}
      <group position={[-0.52, 1.48, 0.22]}>
        <mesh position={[0, -0.06, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.29, 0.26, 1.42, 36]} />
          <meshPhysicalMaterial
            color="#152B47"
            metalness={0.2}
            roughness={0.32}
            clearcoat={0.5}
          />
        </mesh>
        <mesh position={[0, 0.72, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.31, 0.22, 32]} />
          <meshStandardMaterial color="#0B192C" metalness={0.3} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.85, 0.16]}>
          <cylinderGeometry args={[0.04, 0.04, 0.06, 16]} />
          <meshStandardMaterial color="#9E2A2B" roughness={0.4} />
        </mesh>
      </group>

      {/* Interconnecting Stainless & Brass Manifold Piping */}
      <mesh geometry={pipeCurveA} castShadow>
        <meshStandardMaterial color="#C8D2DE" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh geometry={pipeCurveB} castShadow>
        <meshStandardMaterial color="#C8D2DE" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh geometry={outletCurve} castShadow>
        <meshStandardMaterial color="#C5A467" metalness={0.84} roughness={0.24} />
      </mesh>

      {/* Inlet pipe stub + brass gauge on left */}
      <mesh position={[-1.68, 2.26, 0.22]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.065, 0.065, 0.44, 20]} />
        <meshStandardMaterial color="#C5A467" metalness={0.84} roughness={0.24} />
      </mesh>
      <mesh position={[-1.56, 2.46, 0.22]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.07, 24]} />
        <meshStandardMaterial color="#C5A467" metalness={0.84} roughness={0.24} />
      </mesh>
      <mesh position={[-1.56, 2.46, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.105, 0.105, 0.01, 24]} />
        <meshStandardMaterial color="#F8F7F4" roughness={0.4} />
      </mesh>
    </group>
  );
}
