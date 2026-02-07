class WuRasterizer {
    rasterize(p1, p2) {
        const points = [];
        let x0 = p1.x;
        let y0 = p1.y;
        let x1 = p2.x;
        let y1 = p2.y;

        const steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);

        if (steep) {
            [x0, y0] = [y0, x0];
            [x1, y1] = [y1, x1];
        }
        if (x0 > x1) {
            [x0, x1] = [x1, x0];
            [y0, y1] = [y1, y0];
        }

        const dx = x1 - x0;
        const dy = y1 - y0;
        const gradient = (dx === 0) ? 1.0 : dy / dx;

        // Handle first endpoint
        let xend = x0;
        let yend = y0 + gradient * (xend - x0);
        let xgap = this.rfpart(x0 + 0.5);
        let xpxl1 = xend; // this will be x0
        let ypxl1 = Math.floor(yend);

        if (steep) {
            this.plot(points, ypxl1, xpxl1, this.rfpart(yend) * xgap);
            this.plot(points, ypxl1 + 1, xpxl1, this.fpart(yend) * xgap);
        } else {
            this.plot(points, xpxl1, ypxl1, this.rfpart(yend) * xgap);
            this.plot(points, xpxl1, ypxl1 + 1, this.fpart(yend) * xgap);
        }

        let intery = yend + gradient;

        // Handle second endpoint
        xend = x1;
        yend = y1 + gradient * (xend - x1);
        xgap = this.fpart(x1 + 0.5);
        let xpxl2 = xend; // this will be x1
        let ypxl2 = Math.floor(yend);

        if (steep) {
            this.plot(points, ypxl2, xpxl2, this.rfpart(yend) * xgap);
            this.plot(points, ypxl2 + 1, xpxl2, this.fpart(yend) * xgap);
        } else {
            this.plot(points, xpxl2, ypxl2, this.rfpart(yend) * xgap);
            this.plot(points, xpxl2, ypxl2 + 1, this.fpart(yend) * xgap);
        }

        // Main loop
        if (steep) {
            for (let x = xpxl1 + 1; x < xpxl2; x++) {
                this.plot(points, Math.floor(intery), x, this.rfpart(intery));
                this.plot(points, Math.floor(intery) + 1, x, this.fpart(intery));
                intery += gradient;
            }
        } else {
            for (let x = xpxl1 + 1; x < xpxl2; x++) {
                this.plot(points, x, Math.floor(intery), this.rfpart(intery));
                this.plot(points, x, Math.floor(intery) + 1, this.fpart(intery));
                intery += gradient;
            }
        }

        return points;
    }

    plot(points, x, y, c) {
        points.push(new Point(x, y, c));
    }

    fpart(x) {
        return x - Math.floor(x);
    }

    rfpart(x) {
        return 1 - this.fpart(x);
    }
}
