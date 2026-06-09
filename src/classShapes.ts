/**
 * MECHANISM 1 — INHERITANCE FROM A CONCRETE (regular) CLASS.
 *
 * `Shape` is an ordinary class: it can be instantiated on its own and it ships
 * *default* implementations of every method. Subclasses use `extends` to inherit
 * BOTH the state (x, y, color) AND the behavior (describe, draw), then override
 * the bits that differ.
 *
 * The catch: nothing forces a subclass to override anything, and nothing stops
 * you from creating a meaningless base object:
 *
 *     const blob = new Shape(0, 0, "gray", "Nothing");
 *     blob.area(); // 0  -> a "shape" with no shape
 *
 * That's legal here. Compare with abstractShapes.ts, where `new Shape(...)` is a
 * compile error and `area()` is REQUIRED.
 */
import type { ShapeView } from "./types";

export class Shape implements ShapeView {
  constructor(
    public x: number,
    public y: number,
    public color: string,
    public name: string,
  ) {}

  // Default implementations. Subclasses are *expected* to override these,
  // but the compiler never checks that they do.
  area(): number {
    return 0;
  }

  perimeter(): number {
    return 0;
  }

  // Shared behavior, inherited as-is by every subclass.
  describe(): string {
    return `${this.name}: area ${this.area().toFixed(1)}, perimeter ${this.perimeter().toFixed(1)}`;
  }

  // A generic fallback renderer. Subclasses override with their real shape.
  draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x - 5, this.y - 5, 10, 10);
  }
}

export class Circle extends Shape {
  constructor(x: number, y: number, color: string, public radius: number) {
    super(x, y, color, "Circle"); // call the base constructor
  }

  override area(): number {
    return Math.PI * this.radius ** 2;
  }

  override perimeter(): number {
    return 2 * Math.PI * this.radius;
  }

  override draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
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

  override area(): number {
    return this.width * this.height;
  }

  override perimeter(): number {
    return 2 * (this.width + this.height);
  }

  override draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}

export class Triangle extends Shape {
  // A right triangle described by its two legs (base and height).
  constructor(
    x: number,
    y: number,
    color: string,
    public base: number,
    public height: number,
  ) {
    super(x, y, color, "Triangle");
  }

  override area(): number {
    return (this.base * this.height) / 2;
  }

  override perimeter(): number {
    const hypotenuse = Math.hypot(this.base, this.height);
    return this.base + this.height + hypotenuse;
  }

  override draw(ctx: CanvasRenderingContext2D): void {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x + this.base, this.y);
    ctx.lineTo(this.x, this.y - this.height);
    ctx.closePath();
    ctx.fill();
  }
}

/** The demo set, shared by all three mechanisms via identical numbers. */
export function createShapes(): ShapeView[] {
  return [
    new Circle(110, 110, "#2563eb", 60),
    new Rectangle(220, 60, "#16a34a", 130, 90),
    new Triangle(120, 320, "#dc2626", 140, 120),
  ];
}
