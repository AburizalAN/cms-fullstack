import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { LoopRepeat, MathUtils, type Group, type Object3D } from "three";

export type RobotMotion = "Wave" | "Walk" | "Run";

interface PointerTarget {
  x: number;
  y: number;
}

function Robot({
  playing,
  motion,
  pointerRef,
}: {
  playing: boolean;
  motion: RobotMotion;
  pointerRef: React.MutableRefObject<PointerTarget>;
}) {
  const { scene, animations } = useGLTF("/robot-wave.glb");
  const { actions } = useAnimations(animations, scene);
  const rootRef = React.useRef<Group>(null);
  const headRef = React.useRef<Object3D | null>(null);
  const torsoRef = React.useRef<Object3D | null>(null);
  const smoothPointer = React.useRef({ x: 0, y: 0 });
  const baseYawRef = React.useRef(0);

  React.useEffect(() => {
    headRef.current = scene.getObjectByName("Head · swivel") ?? null;
    torsoRef.current = scene.getObjectByName("Torso · pivot") ?? null;
  }, [scene]);

  React.useEffect(() => {
    const action = actions[motion];
    if (!action) return;
    action.reset().setLoop(LoopRepeat, Infinity).play();
    return () => {
      action.stop();
    };
  }, [actions, motion]);

  React.useEffect(() => {
    actions[motion]?.setEffectiveTimeScale(playing ? 1 : 0);
  }, [actions, motion, playing]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const factor = 1 - Math.exp(-7 * dt);

    const target = pointerRef.current;
    smoothPointer.current.x = MathUtils.lerp(
      smoothPointer.current.x,
      target.x,
      factor
    );
    smoothPointer.current.y = MathUtils.lerp(
      smoothPointer.current.y,
      target.y,
      factor
    );

    const desiredBaseYaw = motion === "Wave" ? 0 : 0.42;
    baseYawRef.current = MathUtils.lerp(
      baseYawRef.current,
      desiredBaseYaw,
      1 - Math.exp(-5 * dt)
    );

    const px = smoothPointer.current.x;
    const py = smoothPointer.current.y;

    // Subtle whole-body turn, tilt, and parallax shift toward the mouse
    if (rootRef.current) {
      rootRef.current.rotation.y = baseYawRef.current + px * 0.28;
      rootRef.current.rotation.x = py * 0.08;
      rootRef.current.rotation.z = -px * 0.04;
      rootRef.current.position.x = px * 0.16;
      rootRef.current.position.y = -1.32 - py * 0.08;
    }

    // Additive torso follow (all 3 clips animate Torso · pivot each frame)
    if (torsoRef.current) {
      torsoRef.current.rotation.y += px * 0.16;
      torsoRef.current.rotation.x += py * 0.1;
    }

    // Expressive head look-at toward the cursor
    if (headRef.current) {
      const headYaw = px * 0.46;
      const headPitch = py * 0.3;
      const headRoll = -px * 0.08;

      if (motion === "Wave") {
        // Wave clip updates Head · swivel each frame; layer additively on top
        headRef.current.rotation.y += headYaw;
        headRef.current.rotation.x += headPitch;
        headRef.current.rotation.z += headRoll;
      } else {
        // Walk & Run do not keyframe Head · swivel; set directly from rest pose
        headRef.current.rotation.y = headYaw;
        headRef.current.rotation.x = headPitch;
        headRef.current.rotation.z = headRoll;
      }
    }
  });

  return (
    <group ref={rootRef} position={[0, -1.32, 0]} scale={0.95}>
      <primitive object={scene} />
    </group>
  );
}

interface Illustration3DProps {
  visible: boolean;
  motion: RobotMotion;
  playing: boolean;
}

export default function Illustration3D({
  visible,
  motion,
  playing,
}: Illustration3DProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const pointerRef = React.useRef<PointerTarget>({ x: 0, y: 0 });

  React.useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.42;

      const normX = MathUtils.clamp(
        (event.clientX - centerX) / (window.innerWidth * 0.45),
        -1,
        1
      );
      const normY = MathUtils.clamp(
        (event.clientY - centerY) / (window.innerHeight * 0.45),
        -1,
        1
      );

      pointerRef.current.x = normX;
      pointerRef.current.y = normY;
    };

    const handleReset = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handleReset);
    window.addEventListener("blur", handleReset);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handleReset);
      window.removeEventListener("blur", handleReset);
    };
  }, []);

  return (
    <div ref={containerRef} className="h-full w-full">
      <Canvas
        aria-label={`Interactive 3D robot animation: ${motion}`}
        frameloop={visible ? "always" : "demand"}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        camera={{ fov: 38, near: 0.1, far: 100, position: [0, 0.12, 5.55] }}
        className="h-full w-full"
      >
        <Lights />
        <React.Suspense fallback={null}>
          <Robot playing={visible && playing} motion={motion} pointerRef={pointerRef} />
        </React.Suspense>
      </Canvas>
    </div>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={3.3} />
      <directionalLight castShadow intensity={3.8} position={[1.8, 2.8, 2.2]} />
      <directionalLight intensity={1.8} position={[-2.2, 1.4, -1.6]} color="#67e8f9" />
    </>
  );
}
