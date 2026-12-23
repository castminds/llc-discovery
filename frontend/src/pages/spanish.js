import { bindChoices, choiceMarkup } from '../components/choices.js';
import { renderPictures } from '../components/picture.js';
import { drawPlayScreen, enableNext } from '../components/playScreen.js';
import { listen } from '../components/soundButton.js';
import { session } from '../context/session.js';
import { voiceLines } from '../data/messages.js';
import { speak } from '../services/speech.js';
import { app } from '../utils/dom.js';

function questionMarkup(options) {
    return `<p class="spanish-question">${voiceLines.spanishFind}</p>
        ${choiceMarkup(options)}`;
}

export function showSpanish() {
    const { rounds } = session.activity;
    const round = rounds[session.roundIndex];
    drawPlayScreen(
        voiceLines.spanishIntro,
        `<button class="word-card" type="button" aria-label="Say ${round.word} in Spanish">
            <span aria-hidden="true">${renderPictures(round.picture)}</span>
            <strong lang="es">${round.word}</strong>
            <small>${round.meaning}</small>
        </button>
        ${round.options ? questionMarkup(round.options) : ''}`,
        rounds.length,
    );
    session.replay = () => speak(round.word, 'es-MX');
    app.querySelector('.word-card').addEventListener('click', listen);
    if (round.options) {
        bindChoices(round, rounds.length);
    } else {
        enableNext(rounds.length);
    }
    session.replay();
}
