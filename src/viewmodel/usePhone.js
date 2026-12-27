import { useState, useEffect } from "react";
import { ANSWERED, HANGING_UP, IDLE, RINGING, nextState } from "../model/states"
import { HANG_UP_DURATION } from "../model/constants";

export function usePhone() {
    const [phoneState, setPhone] = useState(IDLE);

    useEffect(() => {
        const timer = setTimeout(() => {
            send("ring");
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if(phoneState === HANGING_UP) {
        const timer = setTimeout(() => {
                    send("done");
                }, HANG_UP_DURATION);
        return () => clearTimeout(timer);
        }
    }, [phoneState]);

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