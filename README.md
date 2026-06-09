# Inheritance, demonstrated

**Inheritance** lets one type reuse the structure and behavior of another. TypeScript
gives you three ways to do it, and this demo builds the *same* three shapes — a
circle, a rectangle, a triangle — with each one, so you can compare them directly:

| Mechanism          | Keyword             | File                  |
| ------------------ | ------------------- | --------------------- |
| **Concrete class** | `class` / `extends` | `src/classShapes.ts`     |
| **Abstract class** | `abstract` / `extends` | `src/abstractShapes.ts`  |
| **Interface**      | `interface` / `implements` | `src/interfaceShapes.ts` |

The browser UI lets you flip between them. The drawing and the numbers stay
identical — only the code behind them differs. That gap is the lesson.

## The comparison at a glance

| Feature                          | Concrete class | Abstract class | Interface |
| -------------------------------- | :------------: | :------------: | :-------: |
| Can be instantiated directly     |       ✅       |       ❌       |    ❌     |
| Holds shared state (fields)      |       ✅       |       ✅       |    ❌     |
| Provides shared implementation   |       ✅       |       ✅       |    ❌     |
| Forces subclasses to implement   |       ❌       |       ✅       |    ✅     |
| Multiple "parents" allowed       |       ❌       |       ❌       |    ✅     |
| Exists at runtime (in JS)        |       ✅       |       ✅       |    ❌     |
| **Reach for it when…** | a complete base others tweak | a partial base that forces the gaps to be filled | a capability many unrelated types can have |

## Three takeaways

1. **Concrete class** (`src/classShapes.ts`) — `class Shape` ships *default*
   `area()`/`perimeter()` and can be created on its own. Subclasses `extends` it and
   inherit both state and code. The downside: nothing forces an override, so
   `new Shape(...)` gives you a meaningless shape whose `area()` is `0`.

2. **Abstract class** (`src/abstractShapes.ts`) — `abstract class Shape` shares
   state and helper code *and* declares a contract (`abstract area()`, …) that
   subclasses **must** satisfy. `new Shape(...)` is a **compile error**. The price:
   a class can only `extends` one parent.

3. **Interface** (`src/interfaceShapes.ts`) — interfaces are pure contracts: no
   state, no code, so shared helpers like `describe()` get **duplicated** in each
   class. In exchange a single class can `implements` **many** interfaces (see
   `Rectangle implements Measurable, Drawable, Serializable`), and the interface
   disappears entirely from the compiled JavaScript.

All three produce objects matching the `ShapeView` contract in `src/types.ts`, which
is why `src/main.ts` can swap them without changing a line of the drawing code —
that's **polymorphism**.

## Run it

```bash
npm install
npm run dev      # interactive demo at http://localhost:5173
npm test         # proves all three mechanisms agree on the math
npm run build    # strict typecheck (tsc) + production build
```

## Try this

- Flip the **Powered by** toggle and confirm the visual + numbers are identical.
- In `src/abstractShapes.ts`, add `const s = new Shape(0, 0, "gray", "X");` and run
  `npm run build` — it won't compile. Do the same in `src/classShapes.ts` and it
  *will*. That single difference is the heart of "abstract."
- Give `Triangle` a second interface in `src/interfaceShapes.ts` (e.g. add
  `Serializable` and a `toJSON()`), then try to make a class `extends` two parents —
  you can't. Interfaces are how you compose many contracts.
