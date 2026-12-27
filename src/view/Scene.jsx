import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import Phone from "./Phone";

export default function Scene() {
    return(
        <Canvas camera={{position: [-0.3, 0.3, 0.3]}}>
            <OrbitControls /> 
            <pointLight position={[0,2,3]} intensity={50} />
            <Suspense fallback={null}> <Phone/> </Suspense>
        </Canvas>
    );
}