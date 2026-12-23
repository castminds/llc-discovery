import { saveSoundPreference, session } from '../context/session.js';
import { stopVoice } from '../services/speech.js';
import { decoration } from './picture.js';

const soundButton = document.querySelector('#sound');

function updateSoundButton() {
    const { isSoundOn } = session;
    soundButton.setAttribute('aria-pressed', String(isSoundOn));
    soundButton.innerHTML = isSoundOn
        ? `${decoration('speaker')} Voice on`
        : `${decoration('speaker-off')} Voice off`;
}

function toggleSound() {
    session.isSoundOn = !session.isSoundOn;
    saveSoundPreference();
    updateSoundButton();
    if (session.isSoundOn) {
        session.replay?.();
    } else {
        stopVoice();
    }
}

/** Repeat the current prompt, turning the voice on first if needed. */
export function listen() {
    if (session.isSoundOn) {
        session.replay?.();
    } else {
        toggleSound();
    }
}

export function setUpSoundButton() {
    soundButton.addEventListener('click', toggleSound);
    updateSoundButton();
}
