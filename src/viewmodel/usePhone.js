import { useState } from "react";
import { IDLE, RINGING, ANSWERED, nextState } from "../model/states"

export function usePhone() {
    const [phoneState, setPhone] = useState(IDLE);

    function send(action) {
        setPhone(nextState(phoneState, action))
    }

    return { phoneState, send }
}