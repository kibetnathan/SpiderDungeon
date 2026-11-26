import type { Sprite } from "../entities/Sprites.ts";

export type Hitbox = {
  top: number;
  bottom: number;
  left: number;
  right: number;
};

export const rectangularCollision = ({
  hitbox1,
  hitbox2,
}: {
  hitbox1: Hitbox;
  hitbox2: Hitbox;
}): boolean => {
  return (
    hitbox1.right >= hitbox2.left &&
    hitbox1.left <= hitbox2.right &&
    hitbox1.bottom >= hitbox2.top &&
    hitbox1.top <= hitbox2.bottom
  );
};

export type Position = {
  x: number;
  y: number;
};

export class Boundary {
  position: Position;
  width: number;
  height: number;
  xpos: number;
  ypos: number;
  hitbox: Hitbox;

  constructor(position: Position) {
    this.position = position;
    this.width = 16 * 1.13;
    this.height = 16 * 1.13;
    this.xpos = this.position.x;
    this.ypos = this.position.y;

    this.hitbox = {
      top: this.ypos - this.height,
      bottom: this.ypos,
      left: this.xpos,
      right: this.xpos,
    };
  }

  draw(context: CanvasRenderingContext2D) {
    context.fillStyle = "red";
    context.fillRect(this.position.x, this.position.y, this.width, this.height);
  }
}

export function buildBoundaries(
  collisions: number[],
  mapWidth: number,
  offset: { x: number; y: number },
): Boundary[] {
  const collisionsMap: number[][] = [];
  for (let i = 0; i < collisions.length; i += mapWidth) {
    collisionsMap.push(collisions.slice(i, mapWidth + i));
  }

  const boundaries: Boundary[] = [];
  collisionsMap.forEach((row, ri) => {
    row.forEach((symb, ci) => {
      if (symb === 1025) {
        boundaries.push(
          new Boundary({
            x: ci * 16 * 1.13 + offset.x,
            y: ri * 16 * 1.13 + offset.y,
          }),
        );
      }
    });
  });
  return boundaries;
}

export function handleInput(
  playerSprite: Sprite,
  boundaries: Boundary[],
  isPressed: (key: string) => boolean,
) {
  if (isPressed("w")) {
    let colliding = false;
    for (let i = 0; i < boundaries.length; i++) {
      const player_hitbox = playerSprite.hitbox;
      const predicted_hitbox: Hitbox = {
        top: player_hitbox.top - playerSprite.speed,
        bottom: player_hitbox.bottom - playerSprite.speed,
        left: player_hitbox.left,
        right: player_hitbox.right,
      };
      if (
        rectangularCollision({
          hitbox1: predicted_hitbox,
          hitbox2: { ...boundaries[i].hitbox },
        })
      ) {
        colliding = true;
        break;
      }
    }
    if (!colliding) {
      playerSprite.move(0, -playerSprite.speed);
    }
  }
  if (isPressed("a")) {
    let colliding = false;
    for (let i = 0; i < boundaries.length; i++) {
      const player_hitbox = playerSprite.hitbox;
      const predicted_hitbox: Hitbox = {
        top: player_hitbox.top,
        bottom: player_hitbox.bottom,
        left: player_hitbox.left - playerSprite.speed,
        right: player_hitbox.right - playerSprite.speed,
      };
      if (
        rectangularCollision({
          hitbox1: predicted_hitbox,
          hitbox2: { ...boundaries[i].hitbox },
        })
      ) {
        colliding = true;
        break;
      }
    }
    if (!colliding) {
      playerSprite.move(-playerSprite.speed, 0);
    }
  }
  if (isPressed("s")) {
    let colliding = false;
    for (let i = 0; i < boundaries.length; i++) {
      const player_hitbox = playerSprite.hitbox;
      const predicted_hitbox: Hitbox = {
        top: player_hitbox.top + playerSprite.speed,
        bottom: player_hitbox.bottom + playerSprite.speed,
        left: player_hitbox.left,
        right: player_hitbox.right,
      };
      if (
        rectangularCollision({
          hitbox1: predicted_hitbox,
          hitbox2: { ...boundaries[i].hitbox },
        })
      ) {
        colliding = true;
        break;
      }
    }
    if (!colliding) {
      playerSprite.move(0, playerSprite.speed);
    }
  }
  if (isPressed("d")) {
    let colliding = false;
    for (let i = 0; i < boundaries.length; i++) {
      const player_hitbox = playerSprite.hitbox;
      const predicted_hitbox: Hitbox = {
        top: player_hitbox.top,
        bottom: player_hitbox.bottom,
        left: player_hitbox.left + playerSprite.speed,
        right: player_hitbox.right + playerSprite.speed,
      };
      if (
        rectangularCollision({
          hitbox1: predicted_hitbox,
          hitbox2: { ...boundaries[i].hitbox },
        })
      ) {
        colliding = true;
        break;
      }
    }
    if (!colliding) {
      playerSprite.move(playerSprite.speed, 0);
    }
  }
}