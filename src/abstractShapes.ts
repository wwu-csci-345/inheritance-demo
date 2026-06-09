/**
 * MECHANISM 2 — INHERITANCE FROM AN ABSTRACT CLASS.  (the idiomatic choice)
 *
 * `abstract class Shape` is the best of both worlds:
 *   - Like a regular class, it OWNS shared state (x, y, color) and shared code
 *     (describe, draw) that subclasses inherit for free.
 *   - Like an interface, it declares a CONTRACT — `abstract area()`,
 *     `abstract perimeter()`, `abstract path()` — that every subclass MUST
 *     implement, or the code won't compile.
 *
 * And you cannot create one directly:
 *
 *     const s = new Shape(0, 0, "gray", "Nope");
 *     //        ^ Compile error: Cannot create an instance of an abstract class.
 *
 * So there are no meaningless "empty" shapes. Limitation: a class can extend
 * only ONE class (single inheritance) — see interfaceShapes.ts for the way
 * around that.
 */
import type { ShapeView } from "./types";

export abstract class Shape implements ShapeView {
  constructor(
    public x: number,
    public y: number,
    public color: string,
    public name: string,
  ) {}

  // Contract: every concrete shape must supply these. No defaults on purpose.
  abstract area(): number;
  abstract perimeter(): number;
  /** Trace the shape's outline; the shared draw() fills it. */
  abstract path(ctx: CanvasRenderingContext2D): void;

  // Shared implementation, inherited by every subclass.
  describe(): string {
    return `${this.name}: area ${this.area().toFixed(1)}, perimeter ${this.perimeter().toFixed(1)}`;
  }

  // Template method: shared drawing logic that defers the outline to path().
  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    this.path(ctx);
    ctx.fill();
  }
}

export class Circle extends Shape {
  constructor(x: number, y: number, color: string, public radius: number) {
    super(x, y, color, "Circle");
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }

  path(ctx: CanvasRenderingContext2D): void {
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
  }
}

export class Rectangle extends Shape {
  constructor(
    x: number,
    y: number,
    color: string,
    public width: number,
    public height: number,
  ) {
    super(x, y, color, "Rectangle");
  }

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }

  path(ctx: CanvasRenderingContext2D): void {
    ctx.rect(this.x, this.y, this.width, this.height);
  }
}

export class Triangle extends Shape {
  constructor(
    x: number,
    y: number,
    color: string,
    public base: number,
    public height: number,
  ) {
    super(x, y, color, "Triangle");
  }

  area(): number {
    return (this.base * this.height) / 2;
  }

  perimeter(): number {
    return this.base + this.height + Math.hypot(this.base, this.height);
  }

  path(ctx: CanvasRenderingContext2D): void {
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + this.base, this.y);
    ctx.lineTo(this.x, this.y - this.height);
    ctx.closePath();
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
