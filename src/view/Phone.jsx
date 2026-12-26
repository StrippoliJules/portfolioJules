import { useGLTF } from "@react-three/drei"
import { useFrame } from "@react-three/fiber";
import { shake } from "../model/shake";

export default function Phone() {
        const { scene, nodes } = useGLTF("/models/phone.glb");
        console.log(nodes.handset)

        useFrame((state) => {
            const t = state.clock.elapsedTime;
            nodes.handset.rotation.y = shake(t).x;
            nodes.handset.rotation.z = shake(t).z;
        })
    return <primitive object={scene}/>
}