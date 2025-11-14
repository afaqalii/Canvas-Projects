import { Circle } from "./Circle.js";

let canvas = document.querySelector("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/**
 * Variables
 */
let c = canvas.getContext("2d");

export let colors = ["#506266", "#506266", "#818274", "#A3AB78", "#BDE038"];

let circleArray = [];
let mouseCoordinates = {
  x: undefined,
  y: undefined,
};

/**
 * event listeners
 */
// resize canvas widht & height to the browser after browser resize
window.addEventListener("resize", () => {
  c.width = innerWidth;
  c.height = innerHeight;

  // create circles again after reszie
  init();
});

// storing our mouse coordinates
window.addEventListener("mousemove", (event) => {
  mouseCoordinates.x = event.x;
  mouseCoordinates.y = event.y;
});

/**
 * circle creations
 */
const createCircles = () => {
  for (let i = 0; i < 1200; i++) {
    let radius = Math.random() * 100 + 50;
    let x = Math.random() * (innerWidth - radius * 2) + radius;
    let y = Math.random() * (innerHeight - radius * 2) + radius;
    let dx = Math.random() - 0.5 * 4;
    let dy = Math.random() - 0.5 * 4;
    // random color number
    let randomColorNum = Math.floor(Math.random() * colors.length);
    circleArray.push(
      new Circle(x, y, dx, dy, radius, randomColorNum, c, mouseCoordinates)
    );
  }
};

/**
 * calling animate function
 */
const circleAnimation = () => {
  // start infinite loop
  requestAnimationFrame(circleAnimation);

  // clear the canvas
  c.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < circleArray.length; i++) {
    circleArray[i].update();
  }
};

/**
 * init function
 */
const init = () => {
  circleArray = [];
  createCircles();
};
createCircles();
circleAnimation();
