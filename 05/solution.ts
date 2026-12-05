const BUTTON_OPS = {
  APPEND: (v: number) => (c: number) => c * 10 + v,
  MULTIPLY: (v: number) => (c: number) => c * v,
  DIVIDE: (v: number) => (c: number) => Math.floor(c / v),
  REPLACE_DIGIT: (from: number, to: number) => (c: number) =>
    parseInt(c.toString().replace(new RegExp(from + "", "g"), to + ""), 10),
  OCTAL: () => (c: number) => parseInt(c.toString(8), 10),
  BACKSPACE: () => (c: number) =>
    c.toString().length === 1 ? 0 : parseInt(c.toString().slice(0, -1), 10),
} as const;

const parseButton = (button: string): ReturnType<(typeof BUTTON_OPS)[keyof typeof BUTTON_OPS]> => {
  const b = button.trim().slice(1, -1);
  if (b === "oct") return BUTTON_OPS.OCTAL();
  if (b === "bksp") return BUTTON_OPS.BACKSPACE();
  if (/^\*\d+$/.test(b)) return BUTTON_OPS.MULTIPLY(parseInt(b.slice(1), 10));
  if (/^\/\d+$/.test(b)) return BUTTON_OPS.DIVIDE(parseInt(b.slice(1), 10));
  if (/^\d+->\d+$/.test(b)) {
    const [f, t] = b.split("->").map(Number);
    return BUTTON_OPS.REPLACE_DIGIT(f, t);
  }
  if (/^\d+$/.test(b)) return BUTTON_OPS.APPEND(parseInt(b, 10));
  throw new Error(`unknown: ${b}`);
};

export const partOne = (input: string) => {
  const buttons = input.split(" ").map(parseButton);
  const results = new Set<number>();
  results.add(0);

  for (const button1 of buttons) {
    const first = button1(0);
    results.add(first);
    for (const button2 of buttons) {
      const second = button2(first);
      results.add(second);
      for (const button3 of buttons) {
        const third = button3(second);
        results.add(third);
      }
    }
  }

  return results.values().reduce((a, b) => a + b, 0);
};

export const partTwo = (input: string) => {
  const buttons = input.split(" ").map(parseButton);
  const seen = new Set<number>();
  const queue: number[] = [0];
  seen.add(0);

  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const button of buttons) {
      let next = button(current);
      if (next > 9999) continue;
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }

  return seen.values().reduce((a, b) => a + b, 0);
};
