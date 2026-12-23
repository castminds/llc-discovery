import { voiceLines } from '../data/messages.js';
import { app } from '../utils/dom.js';
import { renderPictures } from './picture.js';
import { enableNext, giveFeedback } from './playScreen.js';

function choiceContent([value, label]) {
    if (!label) {
        return `<span class="choice-text">${value}</span>`;
    }
    return `<span class="choice-icon" aria-hidden="true">${renderPictures(value)}</span>
        <span>${label}</span>`;
}

export function choiceMarkup(options) {
    const choices = options.map(
        option =>
            `<button class="choice" type="button">${choiceContent(option)}</button>`,
    );
    return `<div class="choices">${choices.join('')}</div>`;
}

export function bindChoices(round, roundCount) {
    const buttons = [...app.querySelectorAll('.choice')];
    buttons.forEach((button, index) => {
        button.addEventListener('click', () => {
            if (index !== round.answer) {
                button.classList.add('tried');
                giveFeedback(round.hint ?? voiceLines.retry);
                return;
            }
            buttons.forEach(item => {
                item.disabled = true;
            });
            button.classList.add('correct');
            giveFeedback(voiceLines.correct);
            enableNext(roundCount);
        });
    });
}
