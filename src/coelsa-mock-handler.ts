import { processTransfer } from "./process-transfer.js";
import type { CoelsaResult } from "./process-transfer.js";

const LATENCY_MS = 1_500;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface CoelsaInvokeEvent {
  transferId: string;
}

export const handler = async (event: CoelsaInvokeEvent): Promise<CoelsaResult> => {
  await sleep(LATENCY_MS);
  console.log(`[MockCoelsaHandler] processing transferId=${event.transferId}`);
  return processTransfer();
};
