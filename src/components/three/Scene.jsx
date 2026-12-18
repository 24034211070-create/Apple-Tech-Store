import { Float } from "@react-three/drei";

const Scene = () => {
  return (

    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh>
        <boxGeometry args={[2, 4, 0.3]} />
        <meshStandardMaterial
          color="#f4f4f4"
          metalness={1}
          roughness={0.4}
        />

      </mesh>
    </Float>
  );
};

export default Scene;