import { session } from '../context/session.js';
import { speak } from '../services/speech.js';
import { app, mount } from '../utils/dom.js';
import { openPage } from '../utils/router.js';
import { decoration } from './picture.js';
import { listen } from './soundButton.js';

function progressMarkup(roundCount) {
    if (!roundCount) {
        return '';
    }
    const { roundIndex } = session;
    const dots = Array.from(
        { length: roundCount },
        (_, i) =>
            `<i aria-hidden="true" class="${i <= roundIndex ? 'filled' : ''}"></i>`,
    );
    return `<div class="steps" role="img"
        aria-label="Round ${roundIndex + 1} of ${roundCount}">${dots.join('')}</div>`;
}

/** Draw the frame shared by every game. */
export function drawPlayScreen(prompt, body, roundCount) {
    const { activity } = session;
    session.replay = () => speak(prompt);
    mount(`
        <div class="game-nav">
            <button class="back" type="button">All games</button>
            ${progressMarkup(roundCount)}
        </div>
        <section class="play ${activity.theme}">
            <h1 class="section-title" id="screen-title" tabindex="-1">${activity.title}</h1>
            <p class="prompt">${prompt}</p>
            <button class="listen" type="button">${decoration('speaker')} Hear it again</button>
            ${body}
            <div class="game-bottom">
                <p class="feedback" role="status"></p>
                <button class="next" type="button" hidden>Next</button>
            </div>
        </section>`);
    app.querySelector('.back').addEventListener('click', () => {
        openPage('home');
    });
    app.querySelector('.listen').addEventListener('click', listen);
}

export function giveFeedback(message, shouldSpeak = true) {
    app.querySelector('.feedback').textContent = message;
    if (shouldSpeak) {
        speak(message);
    }
}

export function openNextRound(roundCount) {
    if (session.roundIndex === roundCount - 1) {
        openPage('finish');
        return;
    }
    session.roundIndex++;
    openPage(session.activity.id);
}

export function enableNext(roundCount) {
    const button = app.querySelector('.next');
    const isLastRound = session.roundIndex === roundCount - 1;
    button.textContent = isLastRound ? 'Finish' : 'Next';
    button.hidden = false;
    button.onclick = () => openNextRound(roundCount);
}
