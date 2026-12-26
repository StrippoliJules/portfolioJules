import { useGLTF } from "@react-three/drei"

export default function Phone() {
        const { scene } = useGLTF("/models/phone.glb");
    return <primitive object={scene}/>
}