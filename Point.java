public class Point {
    public int x, y;
    public float intensity = 1.0f; // Default for non-antialiased points

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public Point(int x, int y, float intensity) {
        this.x = x;
        this.y = y;
        this.intensity = intensity;
    }
}
