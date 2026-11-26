// Imports
import { collisions } from "../assets/public/collisions.ts";
import {
  PlayerSprite,
  WorldSprite,
  WorldMovingSprite,
} from "./entities/Sprites.ts";
import { buildBoundaries, handleInput } from "./physics/Collider.ts";
// DOM & Context init

const canvas = document.querySelector("canvas") as HTMLCanvasElement;
canvas.width = 1024;
canvas.height = 576;

const context = canvas.getContext("2d") as CanvasRenderingContext2D;
context.imageSmoothingEnabled = false;
const ZOOM = 3.5;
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
class MapSprite {
  xpos: number;
  ypos: number;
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
const playerSprite = new PlayerSprite(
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
const mapImage = new MapSprite(offset.x, offset.y, "../assets/public/untitled.png");

// Layer lists (expand later)
const worldSprites: WorldSprite[] = [];
const worldMovingSprites: WorldMovingSprite[] = [];

// Animation loop
const animate = () => {
  window.requestAnimationFrame(animate);

  context.clearRect(0, 0, canvas.width, canvas.height);

  // Camera follows player center (world coords), clamped to map bounds
  let cameraX = playerSprite.xpos + playerSprite.width / 2;
  let cameraY = playerSprite.ypos + playerSprite.height / 2;
  if (mapImage.image.complete && mapImage.image.naturalWidth > 0) {
    const mapLeft = mapImage.xpos;
    const mapTop = mapImage.ypos;
    const mapRight = mapImage.xpos + mapImage.image.naturalWidth;
    const mapBottom = mapImage.ypos + mapImage.image.naturalHeight;
    const viewWorldW = canvas.width / ZOOM;
    const viewWorldH = canvas.height / ZOOM;
    const minX = mapLeft + viewWorldW / 2;
    const maxX = mapRight - viewWorldW / 2;
    const minY = mapTop + viewWorldH / 2;
    const maxY = mapBottom - viewWorldH / 2;
    if (minX <= maxX) cameraX = Math.max(minX, Math.min(maxX, cameraX));
    else cameraX = (mapLeft + mapRight) / 2;
    if (minY <= maxY) cameraY = Math.max(minY, Math.min(maxY, cameraY));
    else cameraY = (mapTop + mapBottom) / 2;
  }

  context.save();
  context.setTransform(
    ZOOM,
    0,
    0,
    ZOOM,
    canvas.width / 2 - cameraX * ZOOM,
    canvas.height / 2 - cameraY * ZOOM,
  );

  // World draw order: map -> Layer A -> player (B) -> Layer C (above)
  mapImage.draw(context);
  // boundaries.forEach((boundary) => boundary.draw(context));
  for (const ws of worldSprites) {
    context.drawImage(
      ws.sprite,
      0,
      0,
      ws.width,
      ws.height,
      ws.xpos,
      ws.ypos,
      ws.width,
      ws.height,
    );
  }
  context.drawImage(
    playerSprite.sprite,
    0,
    0,
    playerSprite.width,
    playerSprite.height,
    playerSprite.xpos,
    playerSprite.ypos,
    playerSprite.width,
    playerSprite.height,
  );
  for (const ms of worldMovingSprites) {
    ms.update();
    context.drawImage(
      ms.sprite,
      0,
      0,
      ms.width,
      ms.height,
      ms.xpos,
      ms.ypos,
      ms.width,
      ms.height,
    );
  }

  context.restore();

  handleInput(playerSprite, boundaries, (k) => input.isPressed(k));
};
mapImage.image.onload = () => animate();
