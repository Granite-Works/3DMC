export type ScenicColumn = {
  groundY: number;
  approximateObstacle?: boolean;
};

export type ScenicView = {
  state: "clear" | "obstructed";
  obstacle: "none" | "approximate";
};

/** Sight line between the first and last column. Intermediate ground above that line obstructs it. */
export function scenicView(columns: readonly ScenicColumn[]): ScenicView {
  if (columns.length < 2) {
    throw new Error("A scenic check needs two ends.");
  }
  const start = columns[0].groundY + 1;
  const end = columns[columns.length - 1].groundY + 1;
  const span = columns.length - 1;
  let obstructed = false;
  for (let index = 1; index < columns.length - 1; index += 1) {
    const sight = start + ((end - start) * index) / span;
    if (columns[index].groundY + 1 > sight) obstructed = true;
  }
  const approximate = columns.some((column) => column.approximateObstacle === true);
  return { state: obstructed ? "obstructed" : "clear", obstacle: approximate ? "approximate" : "none" };
}

export const clearScenicColumns: readonly ScenicColumn[] = [
  { groundY: 4 },
  { groundY: 4 },
  { groundY: 4 },
];

export const obstructedScenicColumns: readonly ScenicColumn[] = [
  { groundY: 4 },
  { groundY: 9 },
  { groundY: 4 },
];

export const approximateScenicColumns: readonly ScenicColumn[] = [
  { groundY: 4 },
  { groundY: 4, approximateObstacle: true },
  { groundY: 4 },
];
