import { colors } from "./index.js";

export class Circle {
  constructor(x, y, dx, dy, radius, colorNum, c, mouseCoordinates) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.colorNum = colorNum;
    this.c = c;
    this.mouseCoordinates = mouseCoordinates;
  }
  // create the circle
  draw() {
    // random color after each pixcel movement
    // circle creation
    this.c.beginPath();
    this.c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    this.c.fillStyle = colors[this.colorNum];
    this.c.fill();
  }

  // move the circle in bounded to canvas borders
  update() {
    let maxRadius = 40;
    let minRadius = 2;
    // mouse and circle interactions
    if (
      this.x - this.mouseCoordinates.x < 50 &&
      this.x - this.mouseCoordinates.x > -50 &&
      this.y - this.mouseCoordinates.y < 50 &&
      this.y - this.mouseCoordinates.y > -50
    ) {
      if (this.radius < maxRadius) {
        // if radius is less than max radius, keep on increasign it
        this.radius += 2;
      }
    } else if (this.radius > minRadius) {
      this.radius -= 2;
    }

    // bound the circle to canvas boundaries
    if (this.x + this.radius > window.innerWidth || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius > window.innerHeight || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }
    // move the circle to right
    this.x += this.dx;
    this.y += this.dy;
    this.draw();
  }
}
