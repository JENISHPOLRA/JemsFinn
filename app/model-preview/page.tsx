"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { Suspense, useEffect, useMemo } from "react";
import * as THREE from "three";

function Sculpture() {
  const { gl } = useThree();

  const ktx2Loader = useMemo(
    () => new KTX2Loader().setTranscoderPath("/basis/").detectSupport(gl),
    [gl]
  );

  const configureLoader = useMemo(
    () => (loader: any) => loader.setKTX2Loader(ktx2Loader),
    [ktx2Loader]
  );

  const rock = useGLTF("/models/rock.glb", undefined, undefined, configureLoader);
  const rings = useGLTF("/models/tech-rings-v2.glb", undefined, undefined, configureLoader);

  const { actions } = useAnimations(rings.animations, rings.scene);

  useEffect(() => {
    const animationActions = Object.values(actions).filter(
      (action): action is THREE.AnimationAction => Boolean(action)
    );

    animationActions.forEach((action) => {
      action.reset().play();
      action.paused = true;
    });

    let pauseTimer: number | undefined;

    const handleWheel = (event: WheelEvent) => {
      animationActions.forEach((action) => {
        action.timeScale = event.deltaY >= 0 ? 1 : -1;
        action.paused = false;
      });

      window.clearTimeout(pauseTimer);

      pauseTimer = window.setTimeout(() => {
        animationActions.forEach((action) => {
          action.paused = true;
        });
      }, 180);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.clearTimeout(pauseTimer);
    };
  }, [actions]);

  return (
    <group>
      <primitive object={rock.scene} />
      <primitive object={rings.scene} />
    </group>
  );
}

export default function ModelPreview() {
  return (
    <main className="h-screen w-full bg-[#F0E9DF]">
      <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 8, 5]} intensity={2} />

        <Suspense fallback={null}>
          <Sculpture />
        </Suspense>

        <OrbitControls />
      </Canvas>
    </main>
  );
}
