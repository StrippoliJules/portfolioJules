import { useState, useEffect } from "react";
import { ANSWERED, IDLE, RINGING, nextState } from "../model/states"

export function usePhone() {
    const [phoneState, setPhone] = useState(IDLE);

    useEffect(() => {
        const timer = setTimeout(() => {
            send("ring");
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    function send(action) {
        setPhone(nextState(phoneState, action))
    }

    function clickPhone() {
        if(phoneState === RINGING) {
            send("accept")
        } else if(phoneState === ANSWERED) {
            send("hangUp")
        }
    }

    return { phoneState, clickPhone, send }
}