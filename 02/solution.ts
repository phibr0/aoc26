const COLORS = "roygbv";
const N = COLORS.length;

const findDistance = (program: string) => {
  let position = 0;
  let waypoint = 0;
  while (waypoint < program.length) {
    while (COLORS[++position % N] != program[waypoint]) {}
    waypoint++;
  }
  return position;
};
export const partOne = (input: string) => findDistance(input.trim());

export const partTwo = (input: string) => {
  const weight = "rvbgyo";
  const program = input
    .trim()
    .split("")
    .sort((a, b) => weight.indexOf(a) - weight.indexOf(b))
    .join("");
  return findDistance(program);
};
