// Plans are drawn on a 600 mm building grid, with rooms set to typical Australian sizes.
export const cellMm = () => 600;
export const toMm = (cells, cell) => cells * cell;
export const roomDims = (home, w, h) => `${toMm(w, cellMm(home))} × ${toMm(h, cellMm(home))} mm`;
