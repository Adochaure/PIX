import { createIcon } from "../iconFactory";

// Each cell is two SVG units, leaving room for both digits of 10.
const digits = [
  ["Zero",  ".###.", "#...#", "#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  ["One",   "..#..", ".##..", "#.#..", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"],
  ["Two",   ".###.", "#...#", "....#", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
  ["Three", "####.", "....#", "....#", "....#", ".###.", "....#", "....#", "....#", "####."],
  ["Four",  "...#.", "..##.", ".#.#.", ".#.#.", "#..#.", "#..#.", "#####", "...#.", "...#."],
  ["Five",  "#####", "#....", "#....", "#....", "####.", "....#", "....#", "....#", "####."],
  ["Six",   ".###.", "#....", "#....", "#....", "####.", "#...#", "#...#", "#...#", ".###."],
  ["Seven", "#####", "....#", "....#", "...#.", "...#.", "..#..", "..#..", ".#...", ".#..."],
  ["Eight", ".###.", "#...#", "#...#", "#...#", ".###.", "#...#", "#...#", "#...#", ".###."],
  ["Nine",  ".###.", "#...#", "#...#", "#...#", ".####", "....#", "....#", "....#", ".###."],
];

function digitPath(rows: string[], left: number) {
  return rows.map((row, y) => {
    let path = "";
    for (const run of row.matchAll(/#+/g)) {
      const width = run[0].length * 2;
      path += `M${left + run.index * 2} ${3 + y * 2}h${width}v2h-${width}Z`;
    }
    return path;
  }).join("");
}

const paths = digits.map(([label, ...rows]) => ({ label, path: digitPath(rows, 7) }));
paths.push({
  label: "Ten",
  path: digitPath(digits[1].slice(1), 1) + digitPath(digits[0].slice(1), 13),
});

export const numberIcons = paths.map(({ label, path }, value) => createIcon({
  id: `number-${value}`,
  label: `Number ${label}`,
  category: "Numbers",
  grid: 24,
  paths: [["currentColor", path]],
}));
