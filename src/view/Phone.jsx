import { useGLTF } from "@react-three/drei"
import { useFrame } from "@react-three/fiber";
import { shake } from "../model/shake";
import { usePhone } from "../viewmodel/usePhone";
import { RINGING } from "../model/states";

export default function Phone() {
        const { scene, nodes } = useGLTF("/models/phone.glb");
        const { phoneState, clickPhone} = usePhone()
        console.log(nodes.handset)

        useFrame((state) => {
            const t = state.clock.elapsedTime;
            if(phoneState === RINGING) {
                nodes.handset.rotation.y = shake(t).x;
                nodes.handset.rotation.z = shake(t).z;
            } else {
                nodes.handset.rotation.y = 0;
                nodes.handset.rotation.z = 0;
            }     
        })
    return <primitive onClick={clickPhone} object={scene}/>
}