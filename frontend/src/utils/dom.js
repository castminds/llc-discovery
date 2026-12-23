import { stopDemo } from '../services/music.js';
import { stopVoice } from '../services/speech.js';

export const app = document.querySelector('#app');

/** Replace the page, silence the last one, and focus the new heading. */
export function mount(html) {
    stopVoice();
    stopDemo();
    app.innerHTML = html;
    app.querySelector('#screen-title')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
}
