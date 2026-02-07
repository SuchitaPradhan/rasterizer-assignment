import java.util.ArrayList;
import java.util.List;

class WuRasterizer implements LineRasterizer {

    @Override
    public Point[] rasterize(Point p1, Point p2) {
        List<Point> points = new ArrayList<>();
        int x0 = p1.x;
        int y0 = p1.y;
        int x1 = p2.x;
        int y1 = p2.y;

        boolean steep = Math.abs(y1 - y0) > Math.abs(x1 - x0);

        if (steep) {
            // swap x, y
            int temp = x0;
            x0 = y0;
            y0 = temp;
            temp = x1;
            x1 = y1;
            y1 = temp;
        }

        if (x0 > x1) {
            // swap endpoints
            int temp = x0;
            x0 = x1;
            x1 = temp;
            temp = y0;
            y0 = y1;
            y1 = temp;
        }

        int dx = x1 - x0;
        int dy = y1 - y0;
        float gradient = (dx == 0) ? 1.0f : (float) dy / dx;

        // Handle first endpoint
        int xend = x0;
        float yend = y0 + gradient * (xend - x0);
        float xgap = rfpart(x0 + 0.5f);
        int xpxl1 = xend; // this will be x0
        int ypxl1 = (int) yend; // floor(y) since y is positive

        if (steep) {
            plot(points, ypxl1, xpxl1, rfpart(yend) * xgap);
            plot(points, ypxl1 + 1, xpxl1, fpart(yend) * xgap);
        } else {
            plot(points, xpxl1, ypxl1, rfpart(yend) * xgap);
            plot(points, xpxl1, ypxl1 + 1, fpart(yend) * xgap);
        }

        float intery = yend + gradient;

        // Handle second endpoint
        xend = x1;
        yend = y1 + gradient * (xend - x1);
        xgap = fpart(x1 + 0.5f);
        int xpxl2 = xend; // this will be x1
        int ypxl2 = (int) yend;

        if (steep) {
            plot(points, ypxl2, xpxl2, rfpart(yend) * xgap);
            plot(points, ypxl2 + 1, xpxl2, fpart(yend) * xgap);
        } else {
            plot(points, xpxl2, ypxl2, rfpart(yend) * xgap);
            plot(points, xpxl2, ypxl2 + 1, fpart(yend) * xgap);
        }

        // Main loop
        if (steep) {
            for (int x = xpxl1 + 1; x < xpxl2; x++) {
                plot(points, (int) intery, x, rfpart(intery));
                plot(points, (int) intery + 1, x, fpart(intery));
                intery += gradient;
            }
        } else {
            for (int x = xpxl1 + 1; x < xpxl2; x++) {
                plot(points, x, (int) intery, rfpart(intery));
                plot(points, x, (int) intery + 1, fpart(intery));
                intery += gradient;
            }
        }

        return points.toArray(new Point[0]);
    }

    private void plot(List<Point> points, int x, int y, float c) {
        points.add(new Point(x, y, c));
    }

    private float fpart(float x) {
        return x - (int) x;
    }

    private float rfpart(float x) {
        return 1 - fpart(x);
    }
}
