'use strict';

const app = document.querySelector('#app');
const narrator = document.querySelector('#narrator');
const soundButton = document.querySelector('#sound');

let sound = true;
try {
    sound = localStorage.getItem('llc-sound') !== 'off';
} catch {}
let active;
let index = 0;
let replay;
let audioContext;
const tones = new Set();
let demoTimer;
let demoToken = 0;

function stopVoice() {
    narrator.pause();
    window.speechSynthesis?.cancel();
}

function speak(message, lang = 'en-US') {
    if (!sound) return;
    stopVoice();
    const fallback = () => {
        if (!window.speechSynthesis || !sound) return;
        const utterance = new SpeechSynthesisUtterance(message);
        utterance.lang = lang;
        utterance.rate = 0.82;
        const voices = speechSynthesis.getVoices();
        utterance.voice =
            voices.find(voice => voice.lang === lang) ??
            voices.find(voice => voice.lang.startsWith(lang.slice(0, 2))) ??
            null;
        speechSynthesis.speak(utterance);
    };
    const id = window.teacherAudio?.[message];
    if (!id) {
        fallback();
        return;
    }
    narrator.src = 'audio/' + id + '.mp3';
    narrator.play().catch(error => {
        if (error.name === 'NotSupportedError') fallback();
    });
}

function stopDemo() {
    demoToken++;
    clearTimeout(demoTimer);
    for (const tone of tones) {
        try {
            tone.stop();
        } catch {}
    }
    tones.clear();
}

function updateSound() {
    soundButton.setAttribute('aria-pressed', String(sound));
    soundButton.innerHTML = sound
        ? '🔊 <span>Voice on</span>'
        : '🔇 <span>Voice off</span>';
}

soundButton.addEventListener('click', () => {
    sound = !sound;
    try {
        localStorage.setItem('llc-sound', sound ? 'on' : 'off');
    } catch {}
    updateSound();
    if (sound) replay?.();
    else stopVoice();
});

function mount(html) {
    stopVoice();
    stopDemo();
    app.innerHTML = html;
    app.querySelector('#screen-title')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
}

function showHome() {
    active = undefined;
    replay = () => speak(voiceLines.greeting);
    mount(`
    <section class="hero">
      <div class="hero-copy">
        <h1 id="screen-title" tabindex="-1">Hi, <span>Luna!</span></h1>
        <p>What do you want to play today?</p>
        <button class="listen hero-listen" type="button">🔊 Listen</button>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="decor-star decor-star-one">✦</div><div class="decor-star decor-star-two">✷</div>
        <div class="rainbow"></div><div class="cloud cloud-one"></div><div class="cloud cloud-two"></div>
        <div class="sun"><i></i><i></i><b></b></div>
      </div>
    </section>
    <nav class="grid menu" aria-label="Games">
      ${activities
          .map(
              game => `<button class="card ${game.theme}" type="button">
        <span class="icon" aria-hidden="true">${game.icon}</span>
        <span class="card-subject">${game.subject}</span>
        <strong>${game.title}</strong><span class="card-detail">${game.detail}</span>
      </button>`,
          )
          .join('')}
    </nav>`);
    app.querySelector('.listen').addEventListener('click', listen);
    app.querySelectorAll('.card').forEach((button, i) =>
        button.addEventListener('click', () => {
            active = activities[i];
            index = 0;
            showRound();
        }),
    );
}

function listen() {
    if (!sound) {
        soundButton.click();
        return;
    }
    replay?.();
}

function playScreen(prompt, body, count) {
    replay = () => speak(prompt);
    mount(`
    <div class="game-nav">
      <button class="back" type="button">⌂ All games</button>
      ${
          count
              ? `<div class="steps" aria-label="Round ${index + 1} of ${count}">
        ${Array.from({ length: count }, (_, i) => `<i aria-hidden="true" class="${i <= index ? 'filled' : ''}"></i>`).join('')}
      </div>`
              : ''
      }
    </div>
    <section class="play ${active.theme}">
      <h1 class="section-title" id="screen-title" tabindex="-1">${active.title}</h1>
      <p class="prompt">${prompt}</p>
      <button class="listen" type="button">🔊 Hear it again</button>
      ${body}
      <div class="game-bottom"><p class="feedback" role="status"></p><button class="next" type="button" hidden>Next</button></div>
    </section>`);
    app.querySelector('.back').addEventListener('click', showHome);
    app.querySelector('.listen').addEventListener('click', listen);
}

function feedback(message, narrate = true) {
    app.querySelector('.feedback').textContent = message;
    if (narrate) speak(message);
}

function enableNext(count) {
    const button = app.querySelector('.next');
    const last = index === count - 1;
    button.textContent = last ? 'Finish' : 'Next';
    button.hidden = false;
    button.onclick = () => {
        if (last) {
            finish();
            return;
        }
        index++;
        showRound();
    };
}

function finish() {
    playScreen(
        voiceLines.done,
        `
    <div class="finish-star" aria-hidden="true">🌟</div>
    <div class="finish-actions"><button type="button" class="next again">Play again</button>
    <button type="button" class="utility home-again">All games</button></div>`,
    );
    app.querySelector('.again').addEventListener('click', () => {
        index = 0;
        showRound();
    });
    app.querySelector('.home-again').addEventListener('click', showHome);
    replay();
}

function choiceMarkup(options) {
    return `<div class="grid choices">${options
        .map(
            ([value, label]) =>
                `<button class="choice" type="button">${label ? `<span class="choice-icon" aria-hidden="true">${value}</span><span>${label}</span>` : value}</button>`,
        )
        .join('')}</div>`;
}

function bindChoices(round, count) {
    const buttons = [...app.querySelectorAll('.choice')];
    buttons.forEach((button, i) =>
        button.addEventListener('click', () => {
            if (i !== round.answer) {
                button.classList.add('tried');
                feedback(round.hint ?? voiceLines.retry);
                return;
            }
            buttons.forEach(item => {
                item.disabled = true;
            });
            button.classList.add('correct');
            feedback(voiceLines.correct);
            enableNext(count);
        }),
    );
}

function showQuiz() {
    const round = active.rounds[index];
    playScreen(
        round.prompt,
        `<div class="picture">${round.picture}</div>${choiceMarkup(round.options)}`,
        active.rounds.length,
    );
    bindChoices(round, active.rounds.length);
    replay();
}

function showSpanish() {
    const round = active.rounds[index];
    playScreen(
        voiceLines.spanishIntro,
        `
    <button class="word-card" type="button" aria-label="Say ${round.word} in Spanish">
      <span aria-hidden="true">${round.picture}</span>
      <strong lang="es">${round.word}</strong><small>${round.meaning}</small>
    </button>
    ${round.options ? `<p class="spanish-question">${voiceLines.spanishFind}</p>${choiceMarkup(round.options)}` : ''}
  `,
        active.rounds.length,
    );
    replay = () => speak(round.word, 'es-MX');
    app.querySelector('.word-card').addEventListener('click', listen);
    if (round.options) {
        bindChoices(round, active.rounds.length);
    } else {
        enableNext(active.rounds.length);
    }
    replay();
}

function pathPoints(points) {
    const result = [points[0]];
    for (let i = 1; i < points.length; i++) {
        const [x, y] = points[i - 1];
        const [endX, endY] = points[i];
        const segments = Math.ceil(Math.hypot(endX - x, endY - y) / 4);
        for (let step = 1; step <= segments; step++) {
            result.push([
                x + ((endX - x) * step) / segments,
                y + ((endY - y) * step) / segments,
            ]);
        }
    }
    return result;
}

function showTrace(narrate = true) {
    const letter = letters[index];
    playScreen(
        'Let’s trace the letter ' + letter.name + '. Start at the colored dot.',
        `
    <div class="trace-layout">
      <svg class="trace-board" viewBox="0 0 170 185" role="img" aria-label="Dotted capital ${letter.name} to trace with a finger">
        <path class="guide" d="M22 45H148 M22 145H148"></path>
        ${letter.strokes.map(points => `<polyline class="stroke-guide" points="${points.map(point => point.join(',')).join(' ')}"></polyline>`).join('')}
        <g class="trace-ink"></g><circle class="trace-dot" r="7"></circle>
      </svg>
      <div class="trace-controls"><button class="utility clear" type="button">Start over</button>
      <button class="utility skip" type="button">Skip letter</button></div>
    </div>`,
        letters.length,
    );
    const svg = app.querySelector('.trace-board');
    const ink = svg.querySelector('.trace-ink');
    const dot = svg.querySelector('.trace-dot');
    const strokes = letter.strokes.map(pathPoints);
    let stroke = 0;
    let position = 0;
    let pointer = null;
    let line;
    let lineLength = 0;

    function updateDot() {
        const point = strokes[stroke]?.[position];
        dot.style.display = point ? '' : 'none';
        if (point) {
            dot.setAttribute('cx', point[0]);
            dot.setAttribute('cy', point[1]);
        }
    }
    function screenPoint(event) {
        return new DOMPoint(event.clientX, event.clientY).matrixTransform(
            svg.getScreenCTM().inverse(),
        );
    }
    function advance(event) {
        if (event.pointerId !== pointer) return;
        const point = screenPoint(event);
        const points = strokes[stroke];
        const limit = Math.min(points.length - 1, position + 14);
        let closest = position;
        let distance = Infinity;
        for (let i = position; i <= limit; i++) {
            const gap = Math.hypot(
                point.x - points[i][0],
                point.y - points[i][1],
            );
            if (gap < distance) {
                distance = gap;
                closest = i;
            }
        }
        if (distance > 19 || closest === position) return;
        position = closest;
        line.setAttribute(
            'points',
            points
                .slice(0, position + 1)
                .map(pair => pair.join(','))
                .join(' '),
        );
        lineLength = position;
        if (position === points.length - 1) {
            stroke++;
            position = 0;
            pointer = null;
            lineLength = 0;
            line = null;
            if (!strokes[stroke]) {
                feedback(voiceLines.traceCorrect);
                enableNext(letters.length);
            }
        }
        updateDot();
    }
    svg.addEventListener('pointerdown', event => {
        if (pointer !== null || !strokes[stroke]) return;
        const point = screenPoint(event);
        const [x, y] = strokes[stroke][position];
        if (Math.hypot(point.x - x, point.y - y) > 23) {
            feedback(voiceLines.traceHint);
            return;
        }
        pointer = event.pointerId;
        svg.setPointerCapture(pointer);
        if (!lineLength && !line) {
            line = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'polyline',
            );
            ink.append(line);
            line.setAttribute('points', x + ',' + y);
        }
        app.querySelector('.feedback').textContent = '';
    });
    svg.addEventListener('pointermove', event => {
        if (event.pointerId !== pointer) return;
        const moves = event.getCoalescedEvents?.();
        (moves?.length ? moves : [event]).forEach(advance);
    });
    for (const eventName of [
        'pointerup',
        'pointercancel',
        'lostpointercapture',
    ]) {
        svg.addEventListener(eventName, event => {
            if (eventName === 'pointerup') advance(event);
            if (event.pointerId === pointer) pointer = null;
        });
    }
    app.querySelector('.clear').onclick = () => showTrace(false);
    app.querySelector('.skip').onclick = () => {
        if (index === letters.length - 1) finish();
        else {
            index++;
            showRound();
        }
    };
    updateDot();
    if (narrate) replay();
}

function tone(frequency, delay, drum = false) {
    if (!audioContext) return;
    const start = audioContext.currentTime + delay;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = drum ? 'sine' : 'triangle';
    oscillator.frequency.setValueAtTime(frequency, start);
    if (drum)
        oscillator.frequency.exponentialRampToValueAtTime(48, start + 0.12);
    const length = drum ? 0.19 : 0.38;
    envelope.gain.setValueAtTime(0.001, start);
    envelope.gain.exponentialRampToValueAtTime(0.27, start + 0.017);
    envelope.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(envelope).connect(audioContext.destination);
    tones.add(oscillator);
    oscillator.onended = () => {
        tones.delete(oscillator);
        oscillator.disconnect();
        envelope.disconnect();
    };
    oscillator.start(start);
    oscillator.stop(start + length + 0.02);
}

async function prepareMusic() {
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    if (!Audio) return false;
    try {
        audioContext ??= new Audio();
        if (audioContext.state !== 'running') await audioContext.resume();
        return audioContext.state === 'running';
    } catch {
        return false;
    }
}

function showMusic() {
    const drumCount = index === 0 ? 3 : index === 3 ? 4 : 0;
    const notes = index === 1 ? [523.25, 261.63] : [659.25, 392];
    const answer = index === 1 ? 0 : 1;
    let taps = 0;
    let solved = false;
    playScreen(
        musicPrompts[index],
        `
    <div class="music-controls"><button class="utility demo" type="button">♫ ${drumCount ? 'Play the beats' : 'Play both notes'}</button></div>
    ${
        drumCount
            ? `<div class="beats" aria-label="Beats tapped">
      ${Array.from({ length: drumCount }, () => '<i aria-hidden="true"></i>').join('')}
      </div><button class="choice drum" type="button"><span aria-hidden="true">🥁</span>Tap the drum</button>`
            : `<div class="note-grid">${notes
                  .map(
                      (_, i) => `<div class="note-pair">
      <button class="utility note-sample" type="button" data-note="${i}">♫ Play note ${i + 1}</button>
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
        stopDemo();
        const run = demoToken;
        const available = await prepareMusic();
        if (run !== demoToken) return;
        if (!available) {
            feedback(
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
            tone(frequency, i * gap, Boolean(drumCount)),
        );
        demoTimer = setTimeout(
            () => {
                if (drumButton) drumButton.disabled = solved;
                if (drumCount && !solved) feedback('Your turn!', false);
            },
            sounds.length * gap * 1000,
        );
    };

    if (drumButton) {
        drumButton.onclick = () => {
            if (solved || drumButton.disabled) return;
            stopVoice();
            const run = demoToken;
            prepareMusic().then(available => {
                if (available && run === demoToken) tone(145, 0, true);
            });
            marks[taps].classList.add('filled');
            taps++;
            if (taps === drumCount) {
                solved = true;
                drumButton.disabled = true;
                feedback(voiceLines.tapDone, false);
                enableNext(musicPrompts.length);
            }
        };
    } else {
        app.querySelectorAll('.note-sample').forEach(button => {
            button.onclick = async () => {
                stopVoice();
                stopDemo();
                const run = demoToken;
                const available = await prepareMusic();
                if (run === demoToken && available)
                    tone(notes[Number(button.dataset.note)], 0);
            };
        });
        const picks = [...app.querySelectorAll('.note-pick')];
        picks.forEach((button, i) => {
            button.onclick = () => {
                stopDemo();
                if (i !== answer) {
                    feedback(voiceLines.retry);
                    return;
                }
                picks.forEach(item => {
                    item.disabled = true;
                });
                button.classList.add('correct');
                feedback(index === 1 ? voiceLines.high : voiceLines.low);
                enableNext(musicPrompts.length);
            };
        });
    }
    replay();
}

function showRound() {
    if (active.id === 'trace') showTrace();
    else if (active.id === 'spanish') showSpanish();
    else if (active.id === 'music') showMusic();
    else showQuiz();
}

document.querySelector('#home').addEventListener('click', showHome);
updateSound();
showHome();
