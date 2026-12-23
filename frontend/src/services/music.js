const tones = new Set();
let audioContext;
let demoTimer;
let demoToken = 0;

/** Stop scheduled notes and return a token for the next demonstration. */
export function stopDemo() {
    demoToken++;
    clearTimeout(demoTimer);
    for (const tone of tones) {
        try {
            tone.stop();
        } catch {
            // The tone already ended.
        }
    }
    tones.clear();
    return demoToken;
}

export function getDemoToken() {
    return demoToken;
}

export function scheduleDemoEnd(callback, delay) {
    demoTimer = setTimeout(callback, delay);
}

export async function prepareMusic() {
    const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContextClass) {
        return false;
    }
    try {
        audioContext ??= new AudioContextClass();
        if (audioContext.state !== 'running') {
            await audioContext.resume();
        }
        return audioContext.state === 'running';
    } catch {
        return false;
    }
}

export function playTone(frequency, delay, isDrum = false) {
    if (!audioContext) {
        return;
    }
    const start = audioContext.currentTime + delay;
    const length = isDrum ? 0.19 : 0.38;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = isDrum ? 'sine' : 'triangle';
    oscillator.frequency.setValueAtTime(frequency, start);
    if (isDrum) {
        oscillator.frequency.exponentialRampToValueAtTime(48, start + 0.12);
    }
    envelope.gain.setValueAtTime(0.001, start);
    envelope.gain.exponentialRampToValueAtTime(0.27, start + 0.017);
    envelope.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(envelope).connect(audioContext.destination);
    tones.add(oscillator);
    oscillator.onended = () => {
        tones.delete(oscillator);
        oscillator.disconnect();
        envelope.disconnect();
    };
    oscillator.start(start);
    oscillator.stop(start + length + 0.02);
}
