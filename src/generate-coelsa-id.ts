const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const COELSA_ID_LENGTH = 22;

export function generateCoelsaId(randomInt: (max: number) => number = (max) => Math.floor(Math.random() * max)): string {
  let id = "";
  for (let i = 0; i < COELSA_ID_LENGTH; i++) {
    id += CHARSET[randomInt(CHARSET.length)];
  }
  return id;
}
