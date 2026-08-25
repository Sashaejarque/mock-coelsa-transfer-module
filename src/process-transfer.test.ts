import { describe, expect, it } from "vitest";
import { processTransfer } from "./process-transfer.js";

describe("processTransfer", () => {
  it("devuelve éxito con coelsaId cuando el random cae fuera de la tasa de fallas (15%)", () => {
    const result = processTransfer(() => 0.15); // exactamente en el borde: no es < 0.15, es éxito

    expect(result.success).toBe(true);
    expect(result.coelsaId).toHaveLength(22);
    expect(result.reason).toBeUndefined();
  });

  it("devuelve éxito con un random alto (ej. 0.99)", () => {
    const result = processTransfer(() => 0.99);

    expect(result.success).toBe(true);
    expect(result.coelsaId).toHaveLength(22);
  });

  it("devuelve fallo con motivo cuando el random cae dentro de la tasa de fallas", () => {
    const result = processTransfer(() => 0.1); // < 0.15

    expect(result.success).toBe(false);
    expect(result.reason).toBeDefined();
    expect(result.coelsaId).toBeUndefined();
  });

  it("devuelve fallo en el límite inferior (random = 0)", () => {
    const result = processTransfer(() => 0);

    expect(result.success).toBe(false);
  });
});
