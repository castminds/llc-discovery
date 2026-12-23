import { bindChoices, choiceMarkup } from '../components/choices.js';
import { renderPictures } from '../components/picture.js';
import { drawPlayScreen } from '../components/playScreen.js';
import { session } from '../context/session.js';

export function showQuiz() {
    const { rounds } = session.activity;
    const round = rounds[session.roundIndex];
    drawPlayScreen(
        round.prompt,
        `<div class="picture">${renderPictures(round.picture)}</div>
        ${choiceMarkup(round.options)}`,
        rounds.length,
    );
    bindChoices(round, rounds.length);
    session.replay();
}
