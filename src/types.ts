/**
 * The single shape "view" type the UI talks to.
 *
 * All three inheritance mechanisms (concrete class, abstract class, interface)
 * produce objects that satisfy this shape. That's the whole point of the demo:
 * `main.ts` never knows *which* mechanism built the shapes — it just calls
 * `.draw()`, `.area()` and `.perimeter()` on each one. Same behavior, three
 * very different ways of sharing code behind it.
 */
export interface ShapeView {
  /** Human-readable label, e.g. "Circle". */
  readonly name: string;
  /** Fill color used when drawing. */
  readonly color: string;
  /** Area in square units. */
  area(): number;
  /** Perimeter in linear units. */
  perimeter(): number;
  /** One-line summary including the computed area. */
  describe(): string;
  /** Render this shape onto a 2D canvas context. */
  draw(ctx: CanvasRenderingContext2D): void;
}

/** Which inheritance mechanism is currently powering the visual. */
export type Mechanism = "class" | "abstract" | "interface";
