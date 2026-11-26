// Imports
import { collisions } from "../assets/public/collisions.ts";
import { Sprite } from "./entities/Sprites.ts";
import { buildBoundaries, handleInput } from "./physics/Collider.ts";
// DOM & Context init

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
canvas.width = 1024;
canvas.height = 576;

const context = canvas.getContext("2d") as CanvasRenderingContext2D;
context.imageSmoothingEnabled = false;
const offset: { x: number; y: number } = {
  x: -120,
  y: -80,
};

const MAP_WIDTH = 70;
const boundaries = buildBoundaries(collisions, MAP_WIDTH, offset);

// Classes
// Keystroke Event Controller

class InputController {
  keys: Record<string, boolean>;
  constructor() {
    // Object holding the keys
    this.keys = {};

    // Keydown listener
    window.addEventListener("keydown", (e) => {
      if (" " === e.key) {
        e.preventDefault();
        // Keep space for the game inputs
      }
      this.keys[e.key.toLowerCase()] = true;
    });

    // Keyup listener
    window.addEventListener("keyup", (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });
  }

  isPressed(key: string) {
    return !!this.keys[key.toLowerCase()];
  }
}
 // (Sprite moved to src/entities/Sprites.ts)
// Map Class
class map {
  private xpos: number;
  private ypos: number;
  image_src: string;
  image: HTMLImageElement;

  public constructor(xpos: number, ypos: number, image_src: string) {
    this.xpos = xpos;
    this.ypos = ypos;
    this.image_src = image_src;
    this.image = new Image();
    this.image.src = image_src;
  }
  draw(context: CanvasRenderingContext2D) {
    context.drawImage(this.image, this.xpos, this.ypos);
  }
  moveMap() {
    // increment the map pos based on dx and dy
  }
}

// Loading player
const playerSprite = new Sprite(
  0,
  0,
  "../assets/public/blue_haired_woman.png",
  0,
  0,
  0,
);
playerSprite.sprite.onload = () => {
  playerSprite.height = playerSprite.sprite.height / 8;
  playerSprite.width = playerSprite.sprite.width / 4;
  playerSprite.xpos = canvas.width / 2 - playerSprite.width / 2;
  playerSprite.ypos = canvas.height / 2 - playerSprite.height / 2;
  playerSprite.frames =
    (playerSprite.sprite.height * playerSprite.sprite.width) /
    (playerSprite.height * playerSprite.width);
  playerSprite.right = playerSprite.xpos + playerSprite.width;
  playerSprite.bottom = playerSprite.ypos + playerSprite.height;
  playerSprite.hitbox = {
    top: playerSprite.ypos,
    bottom: playerSprite.bottom,
    left: playerSprite.xpos,
    right: playerSprite.right,
  };
};

// Loading map
// Initialise window event listener
const input = new InputController();
const mapImage = new map(offset.x, offset.y, "../assets/public/untitled.png");

// Animation loop
const animate = () => {
  window.requestAnimationFrame(animate);

  context.clearRect(0, 0, canvas.width, canvas.height);

  mapImage.draw(context);
  // boundaries.forEach((boundary) => boundary.draw(context));

  context.drawImage(
    playerSprite.sprite,
    0,
    0,
    playerSprite.width,
    playerSprite.height,
    playerSprite.xpos,
    playerSprite.ypos,
    playerSprite.width * 1.5,
    playerSprite.height * 1.5,
  );
  handleInput(playerSprite, boundaries, (k) => input.isPressed(k));
};
mapImage.image.onload = () => animate();
