import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import Phone from "./Phone";
import PopUpStart from "./popUpStart";
import { usePhone } from "../viewmodel/usePhone";
import { STARTING } from "../model/states";

export default function Scene() {
    const {phoneState, clickPhone, clickAcceptPopUpStart, clickRefusePopUpStop} = usePhone();

    return(
        <>
        <PopUpStart 
        visible={phoneState === STARTING}
        onAccept={clickAcceptPopUpStart}
        onRefuse={clickRefusePopUpStop}
        />
        <Canvas camera={{position: [-0.3, 0.3, 0.3]}}>
            <OrbitControls /> 
            <pointLight position={[0,2,3]} intensity={50} />
            <Suspense fallback={null}> <Phone
            phoneState={phoneState}
            clickPhone={clickPhone}
            /> </Suspense>
        </Canvas>
        </>
    );
}