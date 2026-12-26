import { useGLTF } from "@react-three/drei"
import { useFrame } from "@react-three/fiber";
import { shake } from "../model/shake";
import { IDLE, RINGING, ANSWERED } from "/model/state";

export default function Phone() {
        const { scene, nodes } = useGLTF("/models/phone.glb");
        const [IDLE, RINGING, ANSWERED] = usePhone
        console.log(nodes.handset)

        useFrame((state) => {
            const t = state.clock.elapsedTime;
            nodes.handset.rotation.y = shake(t).x;
            nodes.handset.rotation.z = shake(t).z;
        })
    return <primitive object={scene}/>
}