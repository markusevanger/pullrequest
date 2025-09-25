// Drawing cursor that creates trails wherever the mouse moves
class DrawingCursor {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.isDrawing = false;
    this.lastX = 0;
    this.lastY = 0;
    this.lineWidth = 8; // Fixed hard line width

    this.init();
    this.bindEvents();
  }

  init() {
    // Create canvas element
    this.canvas = document.createElement("canvas");
    this.canvas.id = "drawing-canvas";
    this.canvas.style.position = "fixed";
    this.canvas.style.top = "0";
    this.canvas.style.left = "0";
    this.canvas.style.pointerEvents = "none";
    this.canvas.style.zIndex = "9999";
    this.canvas.style.mixBlendMode = "overlay";

    // Set canvas size to full viewport
    this.resizeCanvas();

    // Get 2D context
    this.ctx = this.canvas.getContext("2d");
    this.ctx.lineJoin = "miter"; // Sharp corners for pixelated look
    this.ctx.lineCap = "square"; // Square line caps for pixelated look
    this.ctx.globalCompositeOperation = "overlay";
    this.ctx.imageSmoothingEnabled = false; // Disable anti-aliasing for pixelated effect

    // Add canvas to body
    document.body.appendChild(this.canvas);

    // Handle window resize
    window.addEventListener("resize", () => this.resizeCanvas());
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    // Start drawing on mouse down
    document.addEventListener("mousedown", (e) => {
      this.isDrawing = true;
      [this.lastX, this.lastY] = [e.clientX, e.clientY];
    });

    // Draw on mouse move
    document.addEventListener("mousemove", (e) => {
      if (!this.isDrawing) return;
      this.draw(e);
    });

    // Stop drawing on mouse up
    document.addEventListener("mouseup", () => {
      this.isDrawing = false;
    });

    // Also stop drawing when mouse leaves the window
    document.addEventListener("mouseleave", () => {
      this.isDrawing = false;
    });

    // Optional: Clear canvas on double click
    document.addEventListener("dblclick", () => {
      this.clearCanvas();
    });

    // Optional: Toggle drawing mode with spacebar
    document.addEventListener("keydown", (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        this.toggleDrawingMode();
      }
    });
  }

  getCurrentDvdColor() {
    // Get the current color of the DVD logo
    const logoElement = document.querySelector(".marquee .logo");
    if (logoElement) {
      return logoElement.style.fill || "hsl(0, 100%, 50%)"; // Default red if no color set
    }
    return "hsl(0, 100%, 50%)"; // Default red
  }

  draw(e) {
    // Set stroke style to match current DVD logo color
    this.ctx.strokeStyle = this.getCurrentDvdColor();
    this.ctx.lineWidth = this.lineWidth; // Fixed line width

    // Snap coordinates to pixel grid for pixelated effect
    const pixelSize = 8;
    const pixelX = Math.floor(e.clientX / pixelSize) * pixelSize;
    const pixelY = Math.floor(e.clientY / pixelSize) * pixelSize;
    const lastPixelX = Math.floor(this.lastX / pixelSize) * pixelSize;
    const lastPixelY = Math.floor(this.lastY / pixelSize) * pixelSize;

    // Begin path
    this.ctx.beginPath();
    this.ctx.moveTo(lastPixelX, lastPixelY);
    this.ctx.lineTo(pixelX, pixelY);
    this.ctx.stroke();

    // Update last position
    [this.lastX, this.lastY] = [e.clientX, e.clientY];
  }

  clearCanvas() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  toggleDrawingMode() {
    // Toggle between different blend modes
    const modes = [
      "multiply",
      "screen",
      "overlay",
      "soft-light",
      "hard-light",
      "difference",
    ];
    const currentIndex = modes.indexOf(this.ctx.globalCompositeOperation);
    const nextIndex = (currentIndex + 1) % modes.length;
    this.ctx.globalCompositeOperation = modes[nextIndex];
    this.canvas.style.mixBlendMode = modes[nextIndex];
  }
}

// Initialize the drawing cursor when the page loads
document.addEventListener("DOMContentLoaded", () => {
  new DrawingCursor();
});

// Also initialize immediately if DOM is already loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    new DrawingCursor();
  });
} else {
  new DrawingCursor();
}
