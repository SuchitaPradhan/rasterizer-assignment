// Global variables
const GRID_SIZE = 50;
const CELL_SIZE = 10;
const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;
const ENDPOINT_RADIUS = 8;

let endpoint1;
let endpoint2;
let dragging = null;
let rasterizer;
let mode = 0; // 0: Bresenham, 1: DDA, 2: Midpoint Circle, 3: Wu
let rasterizerName = "Bresenham";

function setup() {
    createCanvas(CANVAS_SIZE, CANVAS_SIZE);

    // Initialize endpoints
    endpoint1 = new Point(10, 10);
    endpoint2 = new Point(40, 35);

    // Create rasterizer instance
    updateRasterizer();
}

function updateRasterizer() {
    switch (mode) {
        case 0:
            rasterizer = new BresenhamRasterizer();
            rasterizerName = "Bresenham";
            break;
        case 1:
            rasterizer = new DDARasterizer();
            rasterizerName = "DDA";
            break;
        case 2:
            rasterizer = new MidpointCircleRasterizer();
            rasterizerName = "Midpoint Circle";
            break;
        case 3:
            rasterizer = new WuRasterizer();
            rasterizerName = "Wu (Anti-aliased)";
            break;
    }
    console.log("Switched to: " + rasterizerName);
}

function draw() {
    background(255);

    // Draw grid
    stroke(220);
    strokeWeight(1);
    for (let i = 0; i <= GRID_SIZE; i++) {
        line(i * CELL_SIZE, 0, i * CELL_SIZE, CANVAS_SIZE);
        line(0, i * CELL_SIZE, CANVAS_SIZE, i * CELL_SIZE);
    }

    // Get rasterized pixels
    const rasterizedPixels = rasterizer.rasterize(endpoint1, endpoint2);

    // Draw rasterized pixels as filled cells
    noStroke();
    for (let p of rasterizedPixels) {
        // Use p.intensity if available (default to 1.0)
        let alpha = (p.intensity !== undefined ? p.intensity : 1.0) * 255;
        fill(100, 100, 255, alpha);
        rect(p.x * CELL_SIZE, p.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    }

    // Draw reference line (1px thin line)
    stroke(255, 0, 0);
    strokeWeight(1);
    line(endpoint1.x * CELL_SIZE + CELL_SIZE / 2,
        endpoint1.y * CELL_SIZE + CELL_SIZE / 2,
        endpoint2.x * CELL_SIZE + CELL_SIZE / 2,
        endpoint2.y * CELL_SIZE + CELL_SIZE / 2);

    // Draw endpoints
    fill(255, 100, 100);
    stroke(200, 50, 50);
    strokeWeight(2);
    ellipse(endpoint1.x * CELL_SIZE + CELL_SIZE / 2,
        endpoint1.y * CELL_SIZE + CELL_SIZE / 2,
        ENDPOINT_RADIUS * 2, ENDPOINT_RADIUS * 2);
    ellipse(endpoint2.x * CELL_SIZE + CELL_SIZE / 2,
        endpoint2.y * CELL_SIZE + CELL_SIZE / 2,
        ENDPOINT_RADIUS * 2, ENDPOINT_RADIUS * 2);

    // UI Text
    fill(0);
    textSize(16);
    textAlign(LEFT, TOP);
    text("Mode: " + rasterizerName + " (Press 'M' to switch)", 10, 10);
}

function mousePressed() {
    // Check if clicking on endpoint1
    const d1 = dist(mouseX, mouseY,
        endpoint1.x * CELL_SIZE + CELL_SIZE / 2,
        endpoint1.y * CELL_SIZE + CELL_SIZE / 2);
    if (d1 < ENDPOINT_RADIUS) {
        dragging = endpoint1;
        return;
    }

    // Check if clicking on endpoint2
    const d2 = dist(mouseX, mouseY,
        endpoint2.x * CELL_SIZE + CELL_SIZE / 2,
        endpoint2.y * CELL_SIZE + CELL_SIZE / 2);
    if (d2 < ENDPOINT_RADIUS) {
        dragging = endpoint2;
        return;
    }
}

function mouseDragged() {
    if (dragging !== null) {
        // Convert mouse position to grid coordinates
        const gridX = constrain(Math.floor(mouseX / CELL_SIZE), 0, GRID_SIZE - 1);
        const gridY = constrain(Math.floor(mouseY / CELL_SIZE), 0, GRID_SIZE - 1);

        dragging.x = gridX;
        dragging.y = gridY;
    }
}

function mouseReleased() {
    dragging = null;
}

function keyPressed() {
    if (key === 'm' || key === 'M') {
        mode = (mode + 1) % 4;
        updateRasterizer();
    }
}
