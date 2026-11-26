export type Hitbox = {
  top: number;
  bottom: number;
  left: number;
  right: number;
};

export class Sprite {
  height: number;
  width: number;
  image_src: string;
  sprite: HTMLImageElement;
  xpos: number;
  ypos: number;
  speed: number;
  right: number;
  bottom: number;
  frames: number;
  hitbox: Hitbox;

  public constructor(
    height: number,
    width: number,
    image_src: string,
    xpos: number,
    ypos: number,
    frames: number,
  ) {
    this.height = height;
    this.width = width;
    this.image_src = image_src;
    this.sprite = new Image();
    this.sprite.src = image_src;
    this.xpos = xpos;
    this.ypos = ypos;
    this.speed = 3;
    this.right = this.xpos + this.width;
    this.bottom = this.ypos + this.height;
    this.frames = frames;
    this.hitbox = { top: 0, bottom: 0, left: 0, right: 0 };
    this.sprite.onload = () => {
      this.hitbox = {
        top: this.ypos,
        bottom: this.bottom,
        left: this.xpos,
        right: this.right,
      };
    };
  }

  move(dx: number, dy: number) {
    this.xpos = this.xpos + dx;
    this.ypos = this.ypos + dy;
    this.right = this.xpos + this.width;
    this.bottom = this.ypos + this.height;
    this.hitbox = {
      top: this.ypos,
      bottom: this.bottom,
      left: this.xpos,
      right: this.right,
    };
  }
}