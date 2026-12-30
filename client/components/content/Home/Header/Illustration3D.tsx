import * as React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import { LoopRepeat } from "three";
import { Pause, Play } from "lucide-react";

const motions = ["Wave", "Walk", "Run"] as const;
type Motion = typeof motions[number];

function Robot({ playing, motion }: { playing: boolean; motion: Motion }) {
  const { scene, animations } = useGLTF("/robot-wave.glb");
  const { actions } = useAnimations(animations, scene);
  React.useEffect(() => {
    const action = actions[motion];
    if (!action) return;
    action.reset().setLoop(LoopRepeat, Infinity).play();
    return () => { action.stop(); };
  }, [actions, motion]);

  React.useEffect(() => {
    actions[motion]?.setEffectiveTimeScale(playing ? 1 : 0);
  }, [actions, motion, playing]);

  return <group position={[0, -1.4, 0]} rotation={[0, motion === "Wave" ? 0 : 0.78, 0]}><primitive object={scene} /></group>;
}

export default function Illustration3D({ visible }: { visible: boolean }) {
  const [motion, setMotion] = React.useState<Motion>("Wave");
  const [playbackOverride, setPlaybackOverride] = React.useState<boolean | null>(null);
  const enabled = playbackOverride ?? true;
  const playing = visible && enabled;
  const label = enabled ? "Pause robot animation" : "Play robot animation";

  return (
    <>
      <Canvas
        aria-label={`3D robot animation: ${motion}`}
        frameloop={playing ? "always" : "demand"}
        camera={{ fov: 40, near: 0.1, far: 100, position: [0.45, 0.12, 5.15] }}
      >
        <Lights />
        <React.Suspense fallback={null}>
          <Robot playing={playing} motion={motion} />
        </React.Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minAzimuthAngle={-0.5}
          maxAzimuthAngle={0.5}
          maxPolarAngle={2.25}
          minPolarAngle={1}
          enableDamping
          dampingFactor={0.025}
          rotateSpeed={0.3}
        />
      </Canvas>
      <div className="robot-motions" role="group" aria-label="Robot movement">
        {motions.map(option => (
          <button key={option} type="button" aria-pressed={motion === option} onClick={() => setMotion(option)}>
            {option}
          </button>
        ))}
      </div>
      <button type="button" className="robot-playback" aria-label={label} title={label} onClick={() => setPlaybackOverride(!enabled)}>
        {enabled ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
      </button>
    </>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={4} />
      <directionalLight castShadow intensity={4} position={[1.2, 2.4, 1]} />
    </>
  );
}
