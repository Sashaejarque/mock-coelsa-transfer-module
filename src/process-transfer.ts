import { generateCoelsaId } from "./generate-coelsa-id.js";

const FAILURE_RATE = 0.15;

export interface CoelsaResult {
  success: boolean;
  coelsaId?: string;
  reason?: string;
}

export function processTransfer(random: () => number = Math.random): CoelsaResult {
  if (random() < FAILURE_RATE) {
    return { success: false, reason: "COELSA rechazó la operación (simulado)" };
  }
  return { success: true, coelsaId: generateCoelsaId() };
}
