const STEP_LENGTH = 4;

/** Add evenly spaced points between the corners of a letter stroke. */
export function pathPoints(corners) {
    const points = [corners[0]];
    for (let i = 1; i < corners.length; i++) {
        const [startX, startY] = corners[i - 1];
        const [endX, endY] = corners[i];
        const distance = Math.hypot(endX - startX, endY - startY);
        const segments = Math.ceil(distance / STEP_LENGTH);
        for (let step = 1; step <= segments; step++) {
            const progress = step / segments;
            points.push([
                startX + (endX - startX) * progress,
                startY + (endY - startY) * progress,
            ]);
        }
    }
    return points;
}
