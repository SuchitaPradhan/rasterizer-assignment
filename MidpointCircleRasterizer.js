class MidpointCircleRasterizer {
    rasterize(p1, p2) {
        // Calculate center and radius from diameter endpoints p1 and p2
        const centerX = (p1.x + p2.x) / 2.0;
        const centerY = (p1.y + p2.y) / 2.0;
        const radius = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 2.0;

        const cx = Math.round(centerX);
        const cy = Math.round(centerY);
        const r = Math.round(radius);

        const pointSet = new Set(); // Using Set to store unique point strings "x,y"
        let x = r;
        let y = 0;
        let err = 1 - r;

        while (x >= y) {
            this.addOctantPoints(pointSet, cx, cy, x, y);
            y++;
            if (err <= 0) {
                err += 2 * y + 1;
            } else {
                x--;
                err += 2 * (y - x) + 1;
            }
        }

        const points = [];
        for (const pointKey of pointSet) {
            const [px, py] = pointKey.split(',').map(Number);
            points.push(new Point(px, py));
        }
        return points;
    }

    addOctantPoints(points, cx, cy, x, y) {
        points.add(`${cx + x},${cy + y}`);
        points.add(`${cx + y},${cy + x}`);
        points.add(`${cx - y},${cy + x}`);
        points.add(`${cx - x},${cy + y}`);
        points.add(`${cx - x},${cy - y}`);
        points.add(`${cx - y},${cy - x}`);
        points.add(`${cx + y},${cy - x}`);
        points.add(`${cx + x},${cy - y}`);
    }
}
