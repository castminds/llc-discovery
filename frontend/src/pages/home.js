import { decoration, renderPictures } from '../components/picture.js';
import { listen } from '../components/soundButton.js';
import { session } from '../context/session.js';
import { activities } from '../data/activities.js';
import { voiceLines } from '../data/messages.js';
import { speak } from '../services/speech.js';
import { app, mount } from '../utils/dom.js';
import { openPage } from '../utils/router.js';

function activityCard({ theme, icon, subject, title, detail }) {
    return `<button class="card ${theme}" type="button">
        <span class="icon" aria-hidden="true">${renderPictures(icon)}</span>
        <span class="card-subject">${subject}</span>
        <strong>${title}</strong>
        <span class="card-detail">${detail}</span>
    </button>`;
}

export function showHome() {
    session.activity = undefined;
    session.replay = () => speak(voiceLines.greeting);
    mount(`
        <section class="hero">
            <div class="hero-copy">
                <h1 id="screen-title" tabindex="-1">Hi, <span>Luna!</span></h1>
                <p>What do you want to play today?</p>
                <button class="listen" type="button">${decoration('speaker')} Listen</button>
            </div>
            <div class="garden" aria-hidden="true">
                ${decoration('butterfly')}${decoration('sunflower')}${decoration('tulip')}${decoration('ladybug')}
            </div>
        </section>
        <nav class="menu" aria-label="Games">
            ${activities.map(activityCard).join('')}
        </nav>`);
    app.querySelector('.listen').addEventListener('click', listen);
    app.querySelectorAll('.card').forEach((button, index) => {
        button.addEventListener('click', () => {
            session.activity = activities[index];
            session.roundIndex = 0;
            openPage(session.activity.id);
        });
    });
}
