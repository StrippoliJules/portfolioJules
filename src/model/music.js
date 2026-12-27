export function createAudio(audioPath) {
    const audioFinal = new Audio(audioPath);

    const audioPlay = () => {
        audioFinal.loop = true;
        audioFinal.play();
    }

    const audioPause = () => {
        audioFinal.pause();
    }

    return { audioPlay, audioPause }
}
