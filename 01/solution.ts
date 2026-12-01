const parse = (input: string) => {
  const map = new Map<number, number>();
  input
    .trim()
    .split("\n")
    .forEach((str) => {
      const id = parseInt(str);
      const current = map.get(id) ?? 0;
      map.set(id, current + 1);
    });
  return map;
};

export const partOne = (input: string) => {
  return Array.from(parse(input).entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((acc, [id]) => acc * id, 1);
};

export const partTwo = (input: string) => {
  return Array.from(parse(input).entries())
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((acc, [id]) => acc * id, 1);
};
