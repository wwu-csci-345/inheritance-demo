import { describe, it, expect } from "vitest";
import type { ShapeView } from "./types";
import * as classShapes from "./classShapes";
import * as abstractShapes from "./abstractShapes";
import * as interfaceShapes from "./interfaceShapes";

// The demo set is { Circle r=60, Rectangle 130x90, Triangle base=140 height=120 }.
// Known-good answers, computed by hand:
const EXPECTED = {
  Circle: { area: Math.PI * 60 ** 2, perimeter: 2 * Math.PI * 60 },
  Rectangle: { area: 130 * 90, perimeter: 2 * (130 + 90) },
  Triangle: {
    area: (140 * 120) / 2,
    perimeter: 140 + 120 + Math.hypot(140, 120),
  },
};

const modules = {
  "concrete class": classShapes,
  "abstract class": abstractShapes,
  interface: interfaceShapes,
};

// Every mechanism must compute the SAME geometry. The contract (ShapeView) is
// what makes these interchangeable in the first place.
describe.each(Object.entries(modules))("%s implementation", (_name, mod) => {
  const shapes = mod.createShapes();

  it("produces three shapes", () => {
    expect(shapes).toHaveLength(3);
  });

  it.each(shapes)("$name has the correct area and perimeter", (shape) => {
    const expected = EXPECTED[shape.name as keyof typeof EXPECTED];
    expect(shape.area()).toBeCloseTo(expected.area, 6);
    expect(shape.perimeter()).toBeCloseTo(expected.perimeter, 6);
  });
});

describe("behavioral equivalence across mechanisms", () => {
  it("all three mechanisms agree on every shape's area", () => {
    const a = classShapes.createShapes().map((s) => s.area());
    const b = abstractShapes.createShapes().map((s) => s.area());
    const c = interfaceShapes.createShapes().map((s) => s.area());
    expect(b).toEqual(a);
    expect(c).toEqual(a);
  });
});

describe("polymorphism over a ShapeView[]", () => {
  // The caller treats every shape uniformly through the ShapeView contract,
  // regardless of which mechanism built it.
  const totalArea = (shapes: ShapeView[]) =>
    shapes.reduce((sum, s) => sum + s.area(), 0);

  it("sums areas uniformly no matter the underlying mechanism", () => {
    const expectedTotal =
      EXPECTED.Circle.area + EXPECTED.Rectangle.area + EXPECTED.Triangle.area;
    expect(totalArea(classShapes.createShapes())).toBeCloseTo(expectedTotal, 6);
    expect(totalArea(abstractShapes.createShapes())).toBeCloseTo(expectedTotal, 6);
    expect(totalArea(interfaceShapes.createShapes())).toBeCloseTo(expectedTotal, 6);
  });

  it("describe() works through the contract for every shape", () => {
    for (const shape of abstractShapes.createShapes()) {
      expect(shape.describe()).toContain(shape.name);
    }
  });
});

// NOTE: There is no test for `new abstractShapes.Shape(...)` because it is a
// COMPILE-TIME error ("Cannot create an instance of an abstract class"), not a
// runtime one. That guarantee is exactly what the abstract mechanism buys you —
// try uncommenting such a line in abstractShapes.ts and run `npm run build`.
