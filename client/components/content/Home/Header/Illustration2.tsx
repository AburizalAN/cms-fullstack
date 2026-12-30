import * as React from "react";
import { Model } from "@/components/content/Home/Header/Program";
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from "three";
import { OrbitControls } from '@react-three/drei';

const withCanvas = <P extends object>(Component: (props: P) => React.JSX.Element) => {
  const WithCanvas = (props: P) => {
    return (
      <Canvas shadows camera={{ fov: 75, near: 0.1, far: 1000, position: [-1.13, 0, 3.9] }}>
        <Component {...props} />
      </Canvas>
    )
  }
  return WithCanvas;
}

const Illustration3D = () => {
  const orbitControlsRef = React.useRef<any>(null!);

  // useFrame(() => {
  //   console.log("orbitControlsRef", orbitControlsRef.current.object.position);
  // })

  return (
    <>
      <Lights />
      <pointLight  position={[5, 5, 5]} intensity={1} />
      <Model receiveShadow position={new THREE.Vector3(0, -1.8, 0)} />
      {/* <axesHelper args={[3]} /> */}
      <OrbitControls
        enableZoom={false}
        ref={orbitControlsRef}
        enableDamping={true}
        dampingFactor={0.025}
        rotateSpeed={0.3}
        panSpeed={0.1}
      />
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

export default withCanvas(Illustration3D);