import "./style.css";
import type { Mechanism, ShapeView } from "./types";
import * as classShapes from "./classShapes";
import * as abstractShapes from "./abstractShapes";
import * as interfaceShapes from "./interfaceShapes";

// Each mechanism exposes the SAME createShapes() : ShapeView[] factory. The UI
// below never references Circle/Rectangle/Triangle directly — it only knows the
// ShapeView contract. That's what lets us hot-swap the inheritance mechanism.
const FACTORIES: Record<Mechanism, () => ShapeView[]> = {
  class: classShapes.createShapes,
  abstract: abstractShapes.createShapes,
  interface: interfaceShapes.createShapes,
};

const MECHANISMS: { id: Mechanism; label: string }[] = [
  { id: "class", label: "Concrete class" },
  { id: "abstract", label: "Abstract class" },
  { id: "interface", label: "Interface" },
];

const NOTES: Record<Mechanism, string> = {
  class:
    "<code>class Shape</code> can be instantiated and ships default methods. Subclasses <code>extends</code> it to inherit state <em>and</em> code — but nothing forces them to override, and <code>new Shape()</code> is allowed (a shape with area 0).",
  abstract:
    "<code>abstract class Shape</code> shares state and code like a class, but <code>area()</code>/<code>perimeter()</code> are <strong>required</strong> and <code>new Shape()</code> is a <strong>compile error</strong>. One catch: single inheritance only.",
  interface:
    "<code>interface</code>s are pure contracts: no state, no code (so <code>describe()</code> is duplicated in each class), but one class can <code>implements</code> <strong>many</strong> of them. They vanish at runtime.",
};

const COMPARISON: { feature: string; cls: string; abs: string; iface: string }[] = [
  { feature: "Can be instantiated directly", cls: "yes", abs: "no", iface: "no" },
  { feature: "Holds shared state (fields)", cls: "yes", abs: "yes", iface: "no" },
  { feature: "Provides shared implementation", cls: "yes", abs: "yes", iface: "no" },
  { feature: "Forces subclasses to implement", cls: "no", abs: "yes", iface: "yes" },
  { feature: 'Multiple "parents" allowed', cls: "no", abs: "no", iface: "yes" },
  { feature: "Exists at runtime (in JS)", cls: "yes", abs: "yes", iface: "no" },
];

const USE_WHEN: Record<"cls" | "abs" | "iface", string> = {
  cls: "A complete, usable base type that subclasses tweak.",
  abs: "A partial base: share code but force the gaps to be filled.",
  iface: "Describe a capability many unrelated types can have.",
};

function cell(value: string): string {
  if (value === "yes") return '<span class="yes">✓</span>';
  if (value === "no") return '<span class="no">✗</span>';
  return value;
}

const app = document.querySelector<HTMLDivElement>("#app")!;

app.innerHTML = `
  <header>
    <h1>Inheritance, demonstrated</h1>
    <p>
      The same three shapes — a circle, a rectangle, a triangle — built three
      different ways. Flip the mechanism: the picture and the numbers never
      change, but the code behind them does. That gap is the whole lesson.
    </p>
  </header>

  <div class="toggle" role="group" aria-label="Inheritance mechanism">
    ${MECHANISMS.map(
      (m) => `<button data-mech="${m.id}" aria-pressed="false">${m.label}</button>`,
    ).join("")}
  </div>

  <section class="stage">
    <div class="panel">
      <canvas id="canvas" width="380" height="420"></canvas>
    </div>
    <div>
      <div class="panel results">
        <h2>Computed polymorphically via <code>ShapeView</code></h2>
        <ul id="results"></ul>
      </div>
      <div class="panel note">
        <h2>What this mechanism means</h2>
        <p id="note"></p>
      </div>
    </div>
  </section>

  <section class="compare">
    <h2>Class vs. abstract class vs. interface</h2>
    <table>
      <thead>
        <tr>
          <th>Feature</th>
          <th>Concrete class</th>
          <th>Abstract class</th>
          <th>Interface</th>
        </tr>
      </thead>
      <tbody>
        ${COMPARISON.map(
          (row) => `
          <tr>
            <td>${row.feature}</td>
            <td>${cell(row.cls)}</td>
            <td>${cell(row.abs)}</td>
            <td>${cell(row.iface)}</td>
          </tr>`,
        ).join("")}
        <tr>
          <td>Reach for it when…</td>
          <td>${USE_WHEN.cls}</td>
          <td>${USE_WHEN.abs}</td>
          <td>${USE_WHEN.iface}</td>
        </tr>
      </tbody>
    </table>
  </section>

  <footer>
    Source: <code>src/classShapes.ts</code>, <code>src/abstractShapes.ts</code>,
    <code>src/interfaceShapes.ts</code>. Run <code>npm test</code> to prove all
    three agree on the math.
  </footer>
`;

const canvas = document.querySelector<HTMLCanvasElement>("#canvas")!;
const ctx = canvas.getContext("2d")!;
const resultsEl = document.querySelector<HTMLUListElement>("#results")!;
const noteEl = document.querySelector<HTMLParagraphElement>("#note")!;
const buttons = Array.from(
  document.querySelectorAll<HTMLButtonElement>("button[data-mech]"),
);

function render(mechanism: Mechanism): void {
  const shapes = FACTORIES[mechanism]();

  // Draw — the canvas calls .draw() without knowing the concrete type.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const shape of shapes) shape.draw(ctx);

  // List — area()/perimeter()/describe() called uniformly via the contract.
  resultsEl.innerHTML = shapes
    .map(
      (s) => `
      <li>
        <span class="swatch" style="background:${s.color}"></span>
        <span class="label">${s.name}</span>
        <span class="nums">area ${s.area().toFixed(1)} · perimeter ${s.perimeter().toFixed(1)}</span>
      </li>`,
    )
    .join("");

  noteEl.innerHTML = NOTES[mechanism];

  for (const btn of buttons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.mech === mechanism));
  }
}

// Event delegation on the toggle group.
document.querySelector(".toggle")!.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-mech]");
  if (btn) render(btn.dataset.mech as Mechanism);
});

// Default: the abstract-class version — the idiomatic one.
render("abstract");
