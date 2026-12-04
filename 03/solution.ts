const parse = (input: string) =>
  input
    .trim()
    .split("\n")
    .map((line) => line.split(""));

const isSquare = (x: number, y: number, size: number, grid: string[][], shift = 0) => {
  const a = grid[y + size - shift]?.[x] === "#";
  const b = grid[y]?.[x + shift] === "#";
  const c = grid[y + size]?.[x + size - shift] === "#";
  const d = grid[y + shift]?.[x + size] === "#";
  return a && b && c && d;
};

export const partOne = (input: string) => {
  const grid = parse(input);

  let squares = 0;

  for (let x = 0; x < grid[0].length; x++) {
    for (let y = 0; y < grid.length; y++) {
      const isTree = grid[y][x] === "#";
      if (!isTree) continue;

      for (let size = 1; size < Math.min(grid.length, grid[0].length); size++) {
        const isAlsoTree = grid[y + size]?.[x + size] === "#";
        if (!isAlsoTree) continue;

        if (isSquare(x, y, size, grid)) {
          squares += 1;
        }
      }
    }
  }

  return squares;
};

export const partTwo = (input: string) => {
  let grid = parse(input);
  const trees = grid.flatMap((row, y) =>
    row.map((c, x) => (c === "#" ? [x, y] : null)).filter((v): v is [number, number] => v !== null),
  );
  const set = new Set(trees.map(([x, y]) => `${x};${y}`));

  let squares = new Set<string>();

  for (const [x1, y1] of trees)
    for (const [x2, y2] of trees) {
      const isSameTree = x1 === x2 && y1 === y2;
      if (isSameTree) continue;

      const dx = x2 - x1;
      const dy = y2 - y1;

      if (set.has(`${x2 - dy};${y2 + dx}`) && set.has(`${x1 - dy};${y1 + dx}`)) {
        squares.add(
          [`${x1};${y1}`, `${x2};${y2}`, `${x2 - dy};${y2 + dx}`, `${x1 - dy};${y1 + dx}`]
            .sort()
            .join(";"),
        );
      }
    }

  return squares.size;
};
