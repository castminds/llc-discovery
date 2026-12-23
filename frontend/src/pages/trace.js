import {
    drawPlayScreen,
    enableNext,
    giveFeedback,
    openNextRound,
} from '../components/playScreen.js';
import { session } from '../context/session.js';
import { letters } from '../data/letters.js';
import { voiceLines } from '../data/messages.js';
import { app } from '../utils/dom.js';
import { pathPoints } from '../utils/geometry.js';

export function showTrace(shouldSpeak = true) {
    const letter = letters[session.roundIndex];
    drawPlayScreen(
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
                giveFeedback(voiceLines.traceCorrect);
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
            giveFeedback(voiceLines.traceHint);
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
    app.querySelector('.skip').onclick = () => openNextRound(letters.length);
    updateDot();
    if (shouldSpeak) session.replay();
}
