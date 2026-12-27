import { useState, useEffect, useRef } from "react";
import { ANSWERED, HANGING_UP, IDLE, RINGING, nextState } from "../model/states"
import { HANG_UP_DURATION } from "../model/constants";
import { createAudio } from "../model/music";

export function usePhone() {
    const [phoneState, setPhone] = useState(IDLE);
    const audioRef = useRef(createAudio("/sounds/love_on_the_line.mp3"));
    const ringToneRef = useRef(createAudio("/sounds/ringtone.wav"));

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
                }, HANG_UP_DURATION * 1000);
        return () => clearTimeout(timer);
        }
    }, [phoneState]);

    useEffect(() => {
        if(phoneState === ANSWERED) {
           audioRef.current.audioPlay();
           ringToneRef.current.audioPause();
        } else if(phoneState === RINGING) {
            ringToneRef.current.audioPlay();
        } else {
            audioRef.current.audioPause();
        }

    }, [phoneState]);
    
    function send(action) {
        setPhone(nextState(phoneState, action))
    }

    function clickPhone() {
        if(phoneState === RINGING) {
            send("accept");
            
        } else if(phoneState === ANSWERED) {
            send("hangUp")
        } 
    }

    return { phoneState, clickPhone, send }
}