class DDARasterizer {
    rasterize(p1, p2) {
        const points = [];
        const x1 = p1.x;
        const y1 = p1.y;
        const x2 = p2.x;
        const y2 = p2.y;

        const dx = x2 - x1;
        const dy = y2 - y1;

        const steps = Math.max(Math.abs(dx), Math.abs(dy));

        if (steps === 0) {
            points.push(new Point(x1, y1));
            return points;
        }

        const xIncrement = dx / steps;
        const yIncrement = dy / steps;

        let x = x1;
        let y = y1;

        for (let i = 0; i <= steps; i++) {
            points.push(new Point(Math.round(x), Math.round(y)));
            x += xIncrement;
            y += yIncrement;
        }

        return points;
    }
}
