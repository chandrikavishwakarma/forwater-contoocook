import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  WaterFiltrationModel,
  WaterPumpModel,
  WaterSculptureModel,
} from './EquipmentModels3D';

const MODEL_URL = '/land-drilling-rig.glb';
const PAINTED_MATERIAL_NAMES = new Set(['Paint_Orange', 'Paint_Yellow']);

const MODEL_VIEW_PRESETS = {
  rig: {
    cameraPos: [6.4, 4.35, 7.6],
    target: [0, 2.7, 0],
    minDistance: 5.2,
    maxDistance: 16.5,
  },
  water: {
    cameraPos: [3.9, 2.5, 4.8],
    target: [0, 1.55, 0],
    minDistance: 3.0,
    maxDistance: 11.0,
  },
  pump: {
    cameraPos: [4.7, 2.55, 5.2],
    target: [0.1, 1.35, 0],
    minDistance: 3.4,
    maxDistance: 12.0,
  },
  filtration: {
    cameraPos: [4.9, 2.9, 5.8],
    target: [0, 1.85, 0],
    minDistance: 3.6,
    maxDistance: 12.5,
  },
};

function RigModel({ selectedColor, reducedMotion, onModelLoaded }) {
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    onModelLoaded?.();
  }, [onModelLoaded]);

  const { clonedScene, paintedEntries, scale, offset } = useMemo(() => {
    const clone = scene.clone(true);
    const entries = [];
    const seenMaterials = new Map();

    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = true;
      child.receiveShadow = true;

      const materials = Array.isArray(child.material) ? child.material : [child.material];
      const nextMaterials = materials.map((mat) => {
        if (!mat) return mat;
        if (seenMaterials.has(mat)) {
          return seenMaterials.get(mat);
        }
        const matClone = mat.clone();
        seenMaterials.set(mat, matClone);

        if (PAINTED_MATERIAL_NAMES.has(matClone.name)) {
          entries.push({
            name: matClone.name,
            material: matClone,
            originalColor: matClone.color.clone(),
            targetColor: matClone.color.clone(),
          });
        }
        return matClone;
      });

      child.material = Array.isArray(child.material) ? nextMaterials : nextMaterials[0];
    });

    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const normScale = 6 / maxDim;

    const normOffset = new THREE.Vector3(
      -center.x * normScale,
      -box.min.y * normScale,
      -center.z * normScale
    );

    return {
      clonedScene: clone,
      paintedEntries: entries,
      scale: normScale,
      offset: [normOffset.x, normOffset.y, normOffset.z],
    };
  }, [scene]);

  useEffect(() => {
    paintedEntries.forEach((entry) => {
      if (!selectedColor) {
        entry.targetColor.copy(entry.originalColor);
        return;
      }
      const next = new THREE.Color(selectedColor);
      if (entry.name === 'Paint_Yellow') {
        next.multiplyScalar(0.86);
      }
      entry.targetColor.copy(next);
    });
  }, [paintedEntries, selectedColor]);

  useEffect(() => {
    return () => {
      clonedScene.traverse((child) => {
        if (!child.isMesh) return;
        child.geometry?.dispose();
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat) => mat?.dispose?.());
      });
    };
  }, [clonedScene]);

  useFrame((_, delta) => {
    const step = reducedMotion ? 1 : Math.min(1, delta * 8);
    for (let i = 0; i < paintedEntries.length; i++) {
      const { material, targetColor } = paintedEntries[i];
      if (!material.color.equals(targetColor)) {
        material.color.lerp(targetColor, step);
      }
    }
  });

  return <primitive object={clonedScene} scale={scale} position={offset} />;
}

function ModelStage({ modelKey, reducedMotion, children }) {
  const stageRef = useRef(null);
  const progressRef = useRef(reducedMotion ? 1 : 0);

  useEffect(() => {
    progressRef.current = reducedMotion ? 1 : 0;
  }, [modelKey, reducedMotion]);

  useFrame((_, delta) => {
    const stage = stageRef.current;
    if (!stage) return;

    if (reducedMotion || progressRef.current >= 1) {
      stage.scale.setScalar(1);
      stage.position.y = 0;
      return;
    }

    progressRef.current = Math.min(1, progressRef.current + delta * 3.2);
    const eased = 1 - Math.pow(1 - progressRef.current, 3);
    const s = 0.92 + eased * 0.08;
    stage.scale.setScalar(s);
    stage.position.y = (1 - eased) * -0.14;
  });

  return <group ref={stageRef}>{children}</group>;
}

function CameraRig({
  activeModel,
  controlsRef,
  autoRotate,
  onUserInteract,
  zoomSignal,
  resetSignal,
  reducedMotion,
}) {
  const { camera } = useThree();
  const viewPreset = MODEL_VIEW_PRESETS[activeModel] || MODEL_VIEW_PRESETS.rig;
  const isFirstZoom = useRef(true);
  const isFirstMount = useRef(true);
  const transitioningRef = useRef(false);
  const desiredPosRef = useRef(new THREE.Vector3(...viewPreset.cameraPos));
  const desiredTargetRef = useRef(new THREE.Vector3(...viewPreset.target));
  const directionVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const controls = controlsRef.current;
    desiredPosRef.current.set(...viewPreset.cameraPos);
    desiredTargetRef.current.set(...viewPreset.target);

    if (isFirstMount.current || reducedMotion) {
      isFirstMount.current = false;
      transitioningRef.current = false;
      camera.position.copy(desiredPosRef.current);
      if (controls) {
        controls.target.copy(desiredTargetRef.current);
        controls.update();
      }
      return;
    }

    transitioningRef.current = true;
  }, [activeModel, resetSignal, viewPreset, reducedMotion, camera, controlsRef]);

  useEffect(() => {
    if (isFirstZoom.current) {
      isFirstZoom.current = false;
      return;
    }
    const controls = controlsRef.current;
    if (!controls || !zoomSignal.delta) return;

    transitioningRef.current = false;
    directionVec.subVectors(camera.position, controls.target);
    const currentDist = directionVec.length();
    const factor = zoomSignal.delta < 0 ? 0.84 : 1.18;
    const nextDist = THREE.MathUtils.clamp(
      currentDist * factor,
      viewPreset.minDistance,
      viewPreset.maxDistance
    );
    directionVec.setLength(nextDist);
    camera.position.copy(controls.target).add(directionVec);
    controls.update();
  }, [zoomSignal, camera, controlsRef, directionVec, viewPreset]);

  useFrame((_, delta) => {
    if (!transitioningRef.current) return;
    const controls = controlsRef.current;
    if (!controls) return;

    const alpha = Math.min(1, delta * 6.5);
    camera.position.lerp(desiredPosRef.current, alpha);
    controls.target.lerp(desiredTargetRef.current, alpha);
    controls.update();

    if (
      camera.position.distanceToSquared(desiredPosRef.current) < 0.0005 &&
      controls.target.distanceToSquared(desiredTargetRef.current) < 0.0005
    ) {
      camera.position.copy(desiredPosRef.current);
      controls.target.copy(desiredTargetRef.current);
      controls.update();
      transitioningRef.current = false;
    }
  });

  const handleControlsStart = () => {
    transitioningRef.current = false;
    onUserInteract?.();
  };

  return (
    <OrbitControls
      ref={controlsRef}
      target={viewPreset.target}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      rotateSpeed={0.75}
      zoomSpeed={0.8}
      minDistance={viewPreset.minDistance}
      maxDistance={viewPreset.maxDistance}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI / 2 - 0.04}
      autoRotate={autoRotate}
      autoRotateSpeed={0.75}
      onStart={handleControlsStart}
    />
  );
}

export default function RigViewer3D({
  activeModel = 'rig',
  selectedColor,
  autoRotate,
  inView = true,
  onUserInteract,
  zoomSignal,
  resetSignal,
  reducedMotion,
  onLoaded,
}) {
  const controlsRef = useRef(null);
  const initialPreset = MODEL_VIEW_PRESETS.rig;

  return (
    <Canvas
      frameloop={inView ? 'always' : 'demand'}
      shadows
      dpr={[1, 2]}
      camera={{ position: initialPreset.cameraPos, fov: 38, near: 0.1, far: 100 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
    >
      <ambientLight intensity={0.45} />
      <hemisphereLight args={['#F8F7F4', '#E6EBF1', 0.55]} />
      <directionalLight
        position={[9, 14, 10]}
        intensity={1.55}
        color="#F8F7F4"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={8}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-8, 6, -6]} intensity={0.5} color="#E6EBF1" />
      <directionalLight position={[0, 5, -10]} intensity={0.45} color="#C5A467" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#F8F7F4"
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 12, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#E6EBF1"
          position={[-8, 4, 4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#C5A467"
          position={[8, 3, -4]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[8, 5, 1]}
        />
      </Environment>

      <ModelStage modelKey={activeModel} reducedMotion={reducedMotion}>
        {activeModel === 'rig' && (
          <Suspense fallback={null}>
            <RigModel
              selectedColor={selectedColor}
              reducedMotion={reducedMotion}
              onModelLoaded={onLoaded}
            />
          </Suspense>
        )}
        {activeModel === 'water' && (
          <WaterSculptureModel reducedMotion={reducedMotion} onModelLoaded={onLoaded} />
        )}
        {activeModel === 'pump' && <WaterPumpModel onModelLoaded={onLoaded} />}
        {activeModel === 'filtration' && <WaterFiltrationModel onModelLoaded={onLoaded} />}
      </ModelStage>

      <ContactShadows
        key={activeModel}
        frames={activeModel === 'water' ? Infinity : 1}
        position={[0, -0.02, 0]}
        opacity={0.28}
        scale={14}
        blur={2.1}
        far={6}
        color="#0B192C"
      />

      <CameraRig
        activeModel={activeModel}
        controlsRef={controlsRef}
        autoRotate={autoRotate}
        onUserInteract={onUserInteract}
        zoomSignal={zoomSignal}
        resetSignal={resetSignal}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);
