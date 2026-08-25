import { describe, expect, it } from "vitest";
import { generateCoelsaId } from "./generate-coelsa-id.js";

describe("generateCoelsaId", () => {
  it("genera un id de 22 caracteres alfanuméricos en mayúscula", () => {
    const id = generateCoelsaId();

    expect(id).toHaveLength(22);
    expect(id).toMatch(/^[A-Z0-9]{22}$/);
  });

  it("usa el generador de aleatoriedad inyectado, no Math.random directo", () => {
    const id = generateCoelsaId(() => 0); // siempre elige el primer caracter del charset

    expect(id).toBe("A".repeat(22));
  });

  it("genera ids distintos en corridas normales (sanity check, no determinista)", () => {
    const a = generateCoelsaId();
    const b = generateCoelsaId();

    expect(a).not.toBe(b);
  });
});
