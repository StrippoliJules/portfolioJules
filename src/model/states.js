export const IDLE = "idle";
export const RINGING = "ringing";
export const ANSWERED = "answered"

const PHONE = {
    idle: { ring: RINGING },
    ringing: { accept: ANSWERED, decline: IDLE },
    answered: { hangUp: IDLE } 
}

export function nextState(state, action) {
    if(action in PHONE[state]) {
        return PHONE[state][action]
    } else {
        return state
    }
}