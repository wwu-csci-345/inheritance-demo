/**
 * MECHANISM 3 — "INHERITANCE" FROM AN INTERFACE.
 *
 * An interface is a pure CONTRACT. It lists what an object must be able to do,
 * but carries NO state and NO implementation. Two consequences:
 *
 *   1. Every implementing class must provide ALL the members itself. There's
 *      nothing to inherit, so shared helpers like describe() are DUPLICATED in
 *      each class (notice the copy-paste below — that's the real trade-off).
 *
 *   2. A class can implement MANY interfaces at once. That's how TypeScript does
 *      "multiple inheritance" of *contracts* — see `Rectangle implements
 *      Measurable, Drawable, Serializable`. A class can only `extends` one class,
 *      but `implements` as many interfaces as it likes.
 *
 * Interfaces are also TYPE-ONLY: they vanish completely from the compiled
 * JavaScript. There is no `Drawable` object to inspect at runtime.
 */
import type { ShapeView } from "./types";

/** Capability: can compute its size. */
export interface Measurable {
  area(): number;
  perimeter(): number;
}

/** Capability: can render itself and describe itself. */
export interface Drawable {
  readonly name: string;
  readonly color: string;
  describe(): string;
  draw(ctx: CanvasRenderingContext2D): void;
}

/** Capability: can serialize to a plain object (an extra, interface-only power). */
export interface Serializable {
  toJSON(): Record<string, number | string>;
}

export class Circle implements Measurable, Drawable {
  readonly name = "Circle";
  constructor(
    public x: number,
    public y: number,
    public color: string,
    public radius: number,
  ) {}

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }

  // Duplicated: no base class to inherit this from.
  describe(): string {
    return `${this.name}: area ${this.area().toFixed(1)}, perimeter ${this.perimeter().toFixed(1)}`;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Rectangle shows a class implementing THREE interfaces at once — the thing
// you cannot do with class/abstract inheritance.
export class Rectangle implements Measurable, Drawable, Serializable {
  readonly name = "Rectangle";
  constructor(
    public x: number,
    public y: number,
    public color: string,
    public width: number,
    public height: number,
  ) {}

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }

  describe(): string {
    return `${this.name}: area ${this.area().toFixed(1)}, perimeter ${this.perimeter().toFixed(1)}`;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }

  toJSON(): Record<string, number | string> {
    return { name: this.name, width: this.width, height: this.height };
  }
}

export class Triangle implements Measurable, Drawable {
  readonly name = "Triangle";
  constructor(
    public x: number,
    public y: number,
    public color: string,
    public base: number,
    public height: number,
  ) {}

  area(): number {
    return (this.base * this.height) / 2;
  }

  perimeter(): number {
    return this.base + this.height + Math.hypot(this.base, this.height);
  }

  describe(): string {
    return `${this.name}: area ${this.area().toFixed(1)}, perimeter ${this.perimeter().toFixed(1)}`;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + this.base, this.y);
    ctx.lineTo(this.x, this.y - this.height);
    ctx.closePath();
    ctx.fill();
  }
}

/** The demo set — identical numbers to the other two mechanisms. */
export function createShapes(): ShapeView[] {
  return [
    new Circle(110, 110, "#2563eb", 60),
    new Rectangle(220, 60, "#16a34a", 130, 90),
    new Triangle(120, 320, "#dc2626", 140, 120),
  ];
}
