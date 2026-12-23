// Keep pointer coordinates in the board's coordinate system at any size.
export function bindTrace(root, exercise, navigate, hint) {
    const board = root.querySelector('.trace-board');
    const dot = board.querySelector('.trace-dot');
    const ink = board.querySelector('.trace-ink');
    const strokes = exercise.strokes;
    let strokeIndex = 0;
    let pointIndex = 0;
    let activePointer = null;
    let inkLine = null;

    root.querySelector('.clear').onclick = () => {
        navigate(exercise.reset, false);
    };
    function updateDot() {
        const point = strokes[strokeIndex]?.[pointIndex];
        dot.toggleAttribute('hidden', !point);
        if (point) {
            dot.setAttribute('cx', point[0]);
            dot.setAttribute('cy', point[1]);
        }
    }
    function boardPoint(event) {
        const cursor = new DOMPoint(event.clientX, event.clientY);
        return cursor.matrixTransform(board.getScreenCTM().inverse());
    }

    function advance(event) {
        if (event.pointerId !== activePointer) return;
        const points = strokes[strokeIndex];
        const cursor = boardPoint(event);
        let closest = pointIndex;
        let distance = Infinity;
        // Permit fast motion while preserving stroke order.
        const forwardLimit = Math.min(points.length, pointIndex + 15);
        for (let i = pointIndex; i < forwardLimit; i++) {
            const gap = Math.hypot(
                cursor.x - points[i][0], cursor.y - points[i][1]
            );
            if (gap < distance) {
                closest = i;
                distance = gap;
            }
        }
        if (closest === pointIndex || distance > 19) return;
        pointIndex = closest;
        const tracedPoints = points.slice(0, pointIndex + 1)
            .map(pair => pair.join(','))
            .join(' ');
        inkLine.setAttribute('points', tracedPoints);
        if (pointIndex === points.length - 1) {
            strokeIndex++;
            pointIndex = 0;
            activePointer = null;
            inkLine = null;
            if (strokeIndex === strokes.length) navigate(exercise.finish);
        }
        updateDot();
    }

    board.addEventListener('pointerdown', event => {
        if (activePointer !== null || !strokes[strokeIndex]) return;
        const point = boardPoint(event);
        const [x, y] = strokes[strokeIndex][pointIndex];
        if (Math.hypot(point.x - x, point.y - y) > 23) {
            hint(exercise.hint);
            return;
        }
        activePointer = event.pointerId;
        board.setPointerCapture(activePointer);
        if (!inkLine) {
            inkLine = document.createElementNS(
                'http://www.w3.org/2000/svg', 'polyline'
            );
            inkLine.setAttribute('points', [x, y].join(','));
            ink.append(inkLine);
        }
        root.querySelector('.feedback').textContent = '';
    });
    board.addEventListener('pointermove', event => {
        const moves = event.getCoalescedEvents?.();
        (moves?.length ? moves : [event]).forEach(advance);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        board.addEventListener(type, event => {
            if (type === 'pointerup') advance(event);
            if (event.pointerId === activePointer) activePointer = null;
        });
    }
    updateDot();
}
