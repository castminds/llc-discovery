import { decoration } from '../components/picture.js';
import { drawPlayScreen } from '../components/playScreen.js';
import { session } from '../context/session.js';
import { voiceLines } from '../data/messages.js';
import { app } from '../utils/dom.js';
import { openPage } from '../utils/router.js';

export function showFinish() {
    drawPlayScreen(
        voiceLines.done,
        `<div class="finish-star">${decoration('bright-star')}</div>
        <div class="finish-actions">
            <button type="button" class="next again">Play again</button>
            <button type="button" class="utility home-again">All games</button>
        </div>`,
    );
    app.querySelector('.again').addEventListener('click', () => {
        session.roundIndex = 0;
        openPage(session.activity.id);
    });
    app.querySelector('.home-again').addEventListener('click', () => {
        openPage('home');
    });
    session.replay();
}
