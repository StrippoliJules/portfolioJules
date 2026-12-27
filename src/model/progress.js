export function progress(begining, know, duration) {
    return Math.min(1, Math.max(0, (know - begining) / duration));
}