import { session } from '../context/session.js';
import { narration } from '../data/narration.js';

const narrator = document.querySelector('#narrator');

export function stopVoice() {
    narrator.pause();
    window.speechSynthesis?.cancel();
}

function speakWithBrowserVoice(message, language) {
    if (!window.speechSynthesis || !session.isSoundOn) {
        return;
    }
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = language;
    utterance.rate = 0.82;
    const voices = speechSynthesis.getVoices();
    utterance.voice =
        voices.find(voice => voice.lang === language) ??
        voices.find(voice => voice.lang.startsWith(language.slice(0, 2))) ??
        null;
    speechSynthesis.speak(utterance);
}

/** Play the recording for a message, or use the browser voice. */
export function speak(message, language = 'en-US') {
    if (!session.isSoundOn) {
        return;
    }
    stopVoice();
    const clip = narration[message];
    if (!clip) {
        speakWithBrowserVoice(message, language);
        return;
    }
    narrator.src = `src/assets/audio/${clip}.mp3`;
    narrator.play().catch(error => {
        if (error.name === 'NotSupportedError') {
            speakWithBrowserVoice(message, language);
        }
    });
}
