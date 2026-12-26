export function shake(t) {
    const x = Math.sin(t * 20) * 0.1
    const z = Math.sin(t * 20) * 0.1
    return {x, z}
}