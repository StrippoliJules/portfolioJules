import { progress } from "./progress";

export function pickUp(begining, t, duration) {
    const avanc = progress(begining, t, duration);
    const lift = 0.2 * avanc;
    const tilt = - 1.5 * avanc;
    const test = 1.5 * avanc

    return {lift, tilt, test}
}

export function hangUp(beginning, t, duration) {
    const avanc = progress(beginning, t, duration);
    const lift = 0.2 * (1 - avanc);
    const tilt = - 1.5 * (1 - avanc);
    const test = 1.5 * (1 - avanc);

    return {lift, tilt, test}
}