const isValidInstrLength = (barcode: string, length: number) => {
  if (length > barcode.length) return false;

  const instructions = Array.from({ length }).fill("?");

  for (let i = 0; i < barcode.length; i++) {
    const color = barcode[i];
    if (color === "?") continue;

    const position = i % length;
    if (instructions[position] === "?") instructions[position] = color;
    if (instructions[position] !== color) return false;
  }

  return true;
};

const minInstructions = (barcode: string) => {
  let instrLength = 1;
  while (!isValidInstrLength(barcode, instrLength)) instrLength++;
  return instrLength;
};

export const partOne = (input: string) =>
  input
    .trim()
    .split("\n")
    .reduce((sum, line) => sum + minInstructions(line), 0);

export const partTwo = (input: string) => minInstructions(input.trim().replaceAll("\n", ""));
