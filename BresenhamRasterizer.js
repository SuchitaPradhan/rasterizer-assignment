// Point class for grid coordinates
class Point {
    constructor(x, y, intensity = 1.0) {
        this.x = x;
        this.y = y;
        this.intensity = intensity;
    }
}

// Bresenham's line drawing algorithm implementation
class BresenhamRasterizer {
    rasterize(p1, p2) {
        const points = [];
        let x1 = p1.x;
        let y1 = p1.y;
        let x2 = p2.x;
        let y2 = p2.y;

        const dx = Math.abs(x2 - x1);
        const dy = Math.abs(y2 - y1);
        const sx = (x1 < x2) ? 1 : -1;
        const sy = (y1 < y2) ? 1 : -1;
        let err = dx - dy;

        while (true) {
            points.push(new Point(x1, y1));
            
            if (x1 === x2 && y1 === y2) break;
            
            const e2 = 2 * err;
            if (e2 > -dy) {
                err -= dy;
                x1 += sx;
            }
            if (e2 < dx) {
                err += dx;
                y1 += sy;
            }
        }
        
        return points;
    }
}
