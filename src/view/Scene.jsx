import { Canvas } from "@react-three/fiber"
import { Suspense } from "react";
import Phone from "./Phone";

export default function Scene() {
    return(
        <Canvas camera={{position: [-0.3, 0.3, 0.3]}}>
            <pointLight position={[0,2,3]} intensity={50} />
            <Suspense fallback={null}> <Phone/> </Suspense>
        </Canvas>
    );
}