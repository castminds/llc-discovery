import { setUpSoundButton } from './components/soundButton.js';
import { showFinish } from './pages/finish.js';
import { showHome } from './pages/home.js';
import { showMusic } from './pages/music.js';
import { showQuiz } from './pages/quiz.js';
import { showSpanish } from './pages/spanish.js';
import { showTrace } from './pages/trace.js';
import { openPage, registerPages } from './utils/router.js';

// Activity pages are registered under the ids in data/activities.js.
registerPages({
    home: showHome,
    finish: showFinish,
    sounds: showQuiz,
    math: showQuiz,
    world: showQuiz,
    spanish: showSpanish,
    trace: showTrace,
    music: showMusic,
});
setUpSoundButton();
document.querySelector('#home').addEventListener('click', () => {
    openPage('home');
});
openPage('home');
