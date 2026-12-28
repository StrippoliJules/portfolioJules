import { useGLTF } from "@react-three/drei"
import { useFrame } from "@react-three/fiber";
import { shake } from "../model/shake";
import { ANSWERED, RINGING, HANGING_UP, IDLE } from "../model/states";
import { hangUp, pickUp } from "../model/pickUp";
import { useEffect, useRef } from "react"
import { HANG_UP_DURATION, ANSWERED_DURATION } from "../model/constants";


export default function Phone({phoneState, clickPhone}) {
        const { scene, nodes } = useGLTF("/models/phone.glb");
        const startRef = useRef(null);

        const restRef = useRef({
            position: nodes.handset.position.clone(),
            rotation: nodes.handset.rotation.clone(),
        });

        useEffect(() => {
            startRef.current = null;
        }, [phoneState]);

        useFrame((state) => {
            const t = state.clock.elapsedTime;

        switch(phoneState) {
            case RINGING:
                nodes.handset.rotation.y = shake(t).x;
                nodes.handset.rotation.z = shake(t).z;
                break;
            case ANSWERED:
                 if(startRef.current === null) {
                startRef.current = t
            }   
                nodes.handset.position.y = restRef.current.position.y + pickUp(startRef.current, t, 2).lift;
                nodes.handset.rotation.z = pickUp(startRef.current, t, ANSWERED_DURATION).tilt;
                nodes.handset.rotation.x = pickUp(startRef.current, t, ANSWERED_DURATION).test;
                break;
            case HANGING_UP:
                if(startRef.current === null) {
                startRef.current = t
            }   
                nodes.handset.position.y = restRef.current.position.y + hangUp(startRef.current, t, HANG_UP_DURATION).lift;
                nodes.handset.rotation.z = restRef.current.position.z + hangUp(startRef.current, t, HANG_UP_DURATION).tilt;
                nodes.handset.rotation.x = restRef.current.position.x + hangUp(startRef.current, t, HANG_UP_DURATION).test;
                break;
            case IDLE:
                 nodes.handset.position.y = restRef.current.position.y;
                 nodes.handset.rotation.y = restRef.current.rotation.y;
                 nodes.handset.rotation.z = restRef.current.rotation.z;
                 nodes.handset.rotation.x = restRef.current.rotation.x;
                break;
            }
        });
        
    return <primitive onClick={clickPhone} object={scene}/>
}