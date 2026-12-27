import { hangUp } from "./pickUp";

export const IDLE = "idle";
export const RINGING = "ringing";
export const ANSWERED = "answered"
export const HANGING_UP = "hangingUp"

const PHONE = {
    idle: { ring: RINGING },
    ringing: { accept: ANSWERED, decline: IDLE },
    answered: { hangUp: HANGING_UP },
    hangingUp: { done: IDLE }
}

export function nextState(state, action) {
    if(action in PHONE[state]) {
        return PHONE[state][action]
    } else {
        return state
    }
}