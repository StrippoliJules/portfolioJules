import { Canvas } from "@react-three/fiber"

export default function Scene() {
    return(
        <Canvas>
            <pointLight position={[1,2,3]} intensity={50} />
            <mesh>
                <sphereGeometry args={[1]} />
                <meshStandardMaterial color="red" />
            </mesh>
        </Canvas>
    );
}