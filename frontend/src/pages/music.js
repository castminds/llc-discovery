import { decoration } from '../components/picture.js';
import {
    drawPlayScreen,
    enableNext,
    giveFeedback,
} from '../components/playScreen.js';
import { session } from '../context/session.js';
import { musicPrompts, voiceLines } from '../data/messages.js';
import {
    getDemoToken,
    playTone,
    prepareMusic,
    scheduleDemoEnd,
    stopDemo,
} from '../services/music.js';
import { stopVoice } from '../services/speech.js';
import { app } from '../utils/dom.js';

export function showMusic() {
    const { roundIndex } = session;
    const drumCount = roundIndex === 0 ? 3 : roundIndex === 3 ? 4 : 0;
    const notes = roundIndex === 1 ? [523.25, 261.63] : [659.25, 392];
    const answer = roundIndex === 1 ? 0 : 1;
    let taps = 0;
    let solved = false;
    drawPlayScreen(
        musicPrompts[roundIndex],
        `
    <div class="music-controls"><button class="utility demo" type="button">${drumCount ? 'Play the beats' : 'Play both notes'}</button></div>
    ${
        drumCount
            ? `<div class="beats" aria-label="Beats tapped">
      ${Array.from({ length: drumCount }, () => '<i aria-hidden="true"></i>').join('')}
      </div><button class="choice drum" type="button"><span aria-hidden="true">${decoration('drum')}</span>Tap the drum</button>`
            : `<div class="note-grid">${notes
                  .map(
                      (_, i) => `<div class="note-pair">
      <button class="utility note-sample" type="button" data-note="${i}">Play note ${i + 1}</button>
      <button class="choice note-pick" type="button" data-note="${i}">Choose ${i + 1}</button>
      </div>`,
                  )
                  .join('')}</div>`
    }
  `,
        musicPrompts.length,
    );
    const demo = app.querySelector('.demo');
    const drumButton = app.querySelector('.drum');
    const marks = [...app.querySelectorAll('.beats i')];

    demo.onclick = async () => {
        stopVoice();
        const run = stopDemo();
        const available = await prepareMusic();
        if (run !== getDemoToken()) return;
        if (!available) {
            giveFeedback(
                'Sound is unavailable. Try turning up your device volume.',
                false,
            );
            return;
        }
        const sounds = drumCount ? Array(drumCount).fill(145) : notes;
        if (drumButton) {
            drumButton.disabled = true;
            if (!solved) {
                taps = 0;
                marks.forEach(mark => mark.classList.remove('filled'));
            }
        }
        const gap = drumCount ? 0.55 : 0.7;
        sounds.forEach((frequency, i) =>
            playTone(frequency, i * gap, Boolean(drumCount)),
        );
        scheduleDemoEnd(
            () => {
                if (drumButton) drumButton.disabled = solved;
                if (drumCount && !solved) giveFeedback('Your turn!', false);
            },
            sounds.length * gap * 1000,
        );
    };

    if (drumButton) {
        drumButton.onclick = () => {
            if (solved || drumButton.disabled) return;
            stopVoice();
            const run = getDemoToken();
            prepareMusic().then(available => {
                if (available && run === getDemoToken()) playTone(145, 0, true);
            });
            marks[taps].classList.add('filled');
            taps++;
            if (taps === drumCount) {
                solved = true;
                drumButton.disabled = true;
                giveFeedback(voiceLines.tapDone, false);
                enableNext(musicPrompts.length);
            }
        };
    } else {
        app.querySelectorAll('.note-sample').forEach(button => {
            button.onclick = async () => {
                stopVoice();
                const run = stopDemo();
                const available = await prepareMusic();
                if (run === getDemoToken() && available)
                    playTone(notes[Number(button.dataset.note)], 0);
            };
        });
        const picks = [...app.querySelectorAll('.note-pick')];
        picks.forEach((button, i) => {
            button.onclick = () => {
                stopDemo();
                if (i !== answer) {
                    giveFeedback(voiceLines.retry);
                    return;
                }
                picks.forEach(item => {
                    item.disabled = true;
                });
                button.classList.add('correct');
                giveFeedback(
                    roundIndex === 1 ? voiceLines.high : voiceLines.low,
                );
                enableNext(musicPrompts.length);
            };
        });
    }
    session.replay();
}
