import { useState, useEffect, useRef } from "react";
import { ANSWERED, HANGING_UP, IDLE, RINGING, STARTING, nextState } from "../model/states"
import { HANG_UP_DURATION } from "../model/constants";
import { createAudio } from "../model/music";

export function usePhone() {
    const [phoneState, setPhone] = useState(STARTING);
    const [soundOn, setSoundOn] = useState(false);
    const audioRef = useRef(createAudio("/sounds/love_on_the_line.mp3"));
    const ringToneRef = useRef(createAudio("/sounds/ringtone.wav"));

    useEffect(() => {
        if(phoneState === IDLE) {
            const timer = setTimeout(() => {
                send("ring");
            }, 500);
        return () => clearTimeout(timer);
        }
    }, [phoneState]);

    useEffect(() => {
        if(phoneState === HANGING_UP) {
        const timer = setTimeout(() => {
                    send("done");
                }, HANG_UP_DURATION * 1000);
        return () => clearTimeout(timer);
        }
    }, [phoneState]);

    useEffect(() => {
        if(soundOn === true) {
             if(phoneState === ANSWERED) {
           audioRef.current.audioPlay();
           ringToneRef.current.audioPause();
        } else if(phoneState === RINGING) {
            ringToneRef.current.audioPlay();
        } else {
            audioRef.current.audioPause();
        }
    }
       

    }, [phoneState, soundOn]);
    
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

    function clickAcceptPopUpStart() {
            send("start")
            setSoundOn(true);
    }

    function clickRefusePopUpStop() {
            send("start")
            setSoundOn(false);
    }

    return { phoneState, clickPhone, clickAcceptPopUpStart, clickRefusePopUpStop, send }
}