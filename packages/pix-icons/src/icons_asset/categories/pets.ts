import { createPet, type PetPose } from "../petSprite";

// Linear in-betweens between hand-set joint positions, rounded to whole pixels.
function key(frame: number, ...poses: number[]) {
  for (let i = 2; i < poses.length; i += 2) {
    if (frame <= poses[i]) {
      const t = (frame - poses[i - 2]) / (poses[i] - poses[i - 2]);
      return Math.round(poses[i - 1] + t * (poses[i + 1] - poses[i - 1]));
    }
  }
  return poses[poses.length - 1];
}

function feet(p: PetPose, x: number, y: number, fill: string, spread = 6) {
  for (const side of [-1, 1]) p.oval(x + side * spread, y, 3.5, 2.1, fill);
}

function muzzle(p: PetPose, x: number, y: number) {
  p.spot(x, y, 1.6, 1.1, "k");
  p.line([x, y, x, y + 2], 0.75);
  p.line([x - 3, y + 2, x - 2, y + 3, x, y + 2, x + 2, y + 3, x + 3, y + 2], 0.75);
}

const cat = createPet({
  id: "avatar-pet-cat", label: "Waving calico cat", ms: 2700,
  colors: { a: "#ff9944", s: "#cc623a", d: "#54415b" }, ink: "dr",
}, (p, f) => {
  const lift = key(f, 0, 0, 4, 0, 8, 5, 21, 5, 25, 0);
  const wave = key(f, 0, 0, 7, 0, 10, 4, 13, 0, 16, 4, 19, 0, 22, 3, 25, 0);
  const flick = key(f, 0, 0, 8, 3, 18, -1, 27, 2, 32, 0);
  const y = 18 - Math.round(lift / 4);
  p.limb([15, 39, 9, 39, 7, 36, 6 + flick, 30], 2.5, "a");
  p.spot(6 + flick, 30, 2.5, 2.5, "d");
  p.oval(23, 34, 10, 9, "w", "c");
  p.spot(16, 34, 3, 4, "a");
  feet(p, 23, 43, "w");
  p.limb([15, 31, 17, 36], 2.6, "w");
  p.limb([16, 29, 23, 30, 30, 29], 1.8, "r");
  p.oval(23, 32, 2.4, 2.4, "y");
  p.spot(23, 33, 0.9, 0.9, "k");
  for (const side of [-1, 1]) {
    const x = 23 + side * 12;
    p.patch([x - side * 10, y - 7, x, y - 14, x + side, y - 2], side < 0 ? "a" : "d", true);
    p.patch([x - side * 6, y - 6, x - side, y - 11, x, y - 4], "p");
  }
  p.oval(23, y, 14, 10, "w", "c");
  p.patch([10, y - 2, 13, y - 7, 18, y - 9, 22, y - 9, 20, y - 3, 15, y + 1, 10, y + 1], "a");
  p.patch([26, y - 9, 31, y - 8, 36, y - 4, 36, y, 30, y - 1], "d");
  p.eyes(23, y + 1, 6, f === 28 || f === 29);
  if (lift === 5) {
    p.spot(29, y + 1, 2.6, 2.6, "w");
    p.eye(29, y + 1, true);
  }
  muzzle(p, 23, y + 2);
  for (const side of [-1, 1]) {
    p.line([23 + side * 11, y + 2, 23 + side * 16, y + 1], 0.75);
    p.line([23 + side * 11, y + 4, 23 + side * 15, y + 5], 0.75);
  }
  const x = 36 + wave;
  p.limb([31, 34, 34, 34, x, 30 - lift], 3, "w");
  p.oval(x, 29 - lift, 3.6, 4, "w");
  p.spot(x, 30 - lift, 1.6, 1.4, "r");
  for (const toe of [-2, 0, 2]) p.spot(x + toe, 27 - lift, 0.8, 0.8, "p");
  if (wave > 1) p.sparkle(42, 14);
});

const dog = createPet({
  id: "avatar-pet-corgi", label: "Corgi dog bouncing a tennis ball", ms: 2400,
  colors: { a: "#f99832", s: "#c45d35", h: "#ffd37a" }, ink: "ut",
}, (p, f) => {
  const bounce = key(f, 0, 0, 3, 2, 6, -2, 11, 0, 15, 2, 18, -1, 24, 1, 29, 0);
  const y = 22 + bounce;
  const ball = key(f, 0, 12, 3, 14, 6, 7, 9, 6, 11, 7, 15, 14, 18, 9, 20, 8, 24, 13, 29, 12);
  const tail = Math.round(3 * Math.sin(f * Math.PI / 4));
  p.limb([33, 39, 38, 37, 40, 33 + tail], 2.5, "a");
  p.spot(40, 33 + tail, 2.4, 2.4, "w");
  p.oval(23, 35, 10, 8, "a", "s");
  p.spot(23, 37, 6, 5, "w");
  feet(p, 23, 43, "w");
  for (const side of [-1, 1]) {
    p.limb([23 + side * 8, 33, 23 + side * 9, 38], 2.3, "a");
    p.spot(23 + side * 9, 38, 2.3, 2.3, "w");
    const x = 23 + side * 13;
    p.patch([x - side * 8, y - 6, x, y - 16, x + side * 3, y - 14, x + side * 2, y - 3, x - side, y + 1], "a", true);
    p.patch([x - side * 5, y - 6, x + side, y - 13, x + side, y - 3], "p");
  }
  p.patch([14, 30, 32, 30, 23, 38], "u", true);
  p.line([19, 33, 23, 36, 27, 33], 0.85, "b");
  p.oval(23, y, 14, 9, "a", "s");
  p.patch([21, y - 8, 25, y - 8, 29, y + 4, 17, y + 4], "w");
  p.spot(23, y + 3, 11, 5.4, "w");
  p.eyes(23, y - 1, 6, bounce === 2);
  p.spot(23, y - 2, 2.5, 1.9, "k");
  p.spot(23, y + 3, 3.5, 2.8, "k");
  p.spot(23, y + 5, 2.2, ball < 11 ? 2.8 : 1.7, "r");
  p.oval(23, ball, 3.9, 3.9, "g", "t");
  p.line([20, ball, 22, ball, 24, ball + 2, 24, ball + 3], 0.8, "w");
  if (ball < 8) for (const x of [16, 30]) p.line([x, 8, x, 10], 0.85, "o");
});

const rabbit = createPet({
  id: "avatar-pet-rabbit", label: "Rabbit nibbling a carrot", ms: 3100,
  colors: { a: "#fcf2ff", s: "#d6c0ec", h: "#ffb7cd" }, ink: "ugr",
}, (p, f) => {
  const bite = key(f, 0, 0, 4, 0, 7, 4, 9, 3, 12, 4, 14, 3, 17, 4, 20, 0);
  const y = 21 + (bite === 4 ? 1 : 0);
  const ear = key(f, 0, 0, 7, 0, 10, 4, 14, 1, 18, 3, 21, 0, 26, 4, 30, 0);
  p.oval(34, 38, 3.5, 3.5, "a", "s");
  p.oval(23, 35, 9, 8, "u", "v");
  p.spot(23, 36, 7, 5, "b");
  feet(p, 23, 43, "a");
  for (const side of [-1, 1]) {
    const x = 23 + side * 6;
    const tip = x + side * (side < 0 ? 2 + ear : 1);
    p.limb([x, 15, tip, 6 + (side < 0 ? Math.round(ear / 2) : 0)], 3.5, "a");
    p.line([x, 14, tip, 7 + (side < 0 ? Math.round(ear / 2) : 0)], 1.6, "h");
    p.spot(x, 34, 1.2, 1.2, "y");
  }
  p.oval(23, y, 13, 9.6, "a", "s");
  p.eyes(23, y, 6, bite === 4 || f === 27);
  p.spot(23, y + 2, 1.7, 1.1, "r");
  if (bite >= 3) p.spot(23, y + 5, 1.8, 1.6, "k");
  else p.smile(23, y + 4);
  const top = 30 - bite + (f >= 13 && f < 23 ? 1 : 0);
  const x = 26;
  p.limb([x + 1, top + 7, x, top + 11], 1.1, "g");
  p.limb([x + 1, top + 7, x + 5, top + 10], 1.1, "t");
  p.patch([21, top, x + 4, top + 4, x + 2, top + 9, x - 3, top + 8], "o", true);
  p.line([x - 3, top + 4, x - 1, top + 3], 0.8, "y");
  p.limb([15, 33, 19, 36 - bite], 2.3, "a");
  p.limb([32, 33, 31, 37 - bite], 2.2, "a");
  if (bite >= 3) p.spot(19 - f % 3, 28 + f % 4, 1, 1, "o");
});

const hamster = createPet({
  id: "avatar-pet-hamster", label: "Hamster stuffing sunflower seeds into its cheeks", ms: 3400,
  colors: { a: "#edac68", s: "#bc6745", d: "#624043" }, ink: "dr",
}, (p, f) => {
  const puff = key(f, 0, 0, 6, 0, 8, 2, 15, 2, 17, 4, 23, 4, 26, 1, 31, 0);
  const lift = key(f, 0, 0, 3, 0, 6, 7, 8, 7, 11, 0, 12, 0, 15, 7, 17, 7, 21, 0);
  const y = 19 + (lift >= 6 ? 1 : 0);
  feet(p, 23, 43, "p", 7);
  p.oval(23, 33, 12, 9.5, "a", "s");
  p.spot(23, 35, 9, 7, "w");
  for (const side of [-1, 1]) {
    p.oval(23 + side * 10, y - 9, 4.4, 4.5, "a", "s");
    p.spot(23 + side * 10, y - 9, 2.7, 2.8, "p");
  }
  p.oval(23, y, 14, 12, "a", "s");
  p.spot(23, y - 4, 3.3, 7, "w");
  for (const side of [-1, 1]) {
    const full = side < 0 ? Math.min(puff, 2) : Math.max(puff - 2, 0);
    p.oval(23 + side * (9 + full), y + 5, 5.6 + full, 6 + full, "w", "c");
  }
  p.spot(23, y + 2, 13, 7, "w");
  p.spot(23, y + 6, 8, 5.6, "w");
  p.eyes(23, y, 7, puff === 4 || f === 30);
  p.spot(23, y + 2, 1.8, 1.3, "r");
  p.smile(23, y + 4);
  if (f < 7 || (f >= 11 && f < 16) || f >= 28) {
    p.oval(23, 34 - lift, 2.8, 4, "d");
    p.line([22, 31 - lift, 22, 36 - lift], 0.8, "c");
  }
  const spread = f >= 18 && f <= 25 ? 9 : 4;
  for (const side of [-1, 1]) p.oval(23 + side * spread, 35 - lift, 2.6, 2.2, "p");
  if (puff === 4) p.sparkle(42, 11);
});

const bird = createPet({
  id: "avatar-pet-cockatiel", label: "Whistling cockatiel bird", ms: 2800,
  colors: { a: "#8782ab", s: "#544f76", h: "#fff197" }, ink: "suv",
}, (p, f) => {
  const song = (f >= 4 && f <= 9) || (f >= 12 && f <= 15) || (f >= 17 && f <= 22);
  const y = 19 - (song ? 2 : 0);
  const crest = key(f, 0, 0, 5, 4, 11, 0, 16, 3, 21, 1, 26, 0);
  p.patch([20, 35, 6, 44, 22, 42, 27, 35], "s", true);
  feet(p, 21, 43, "o", 5);
  p.oval(21, 32, 10, 10, "a", "s");
  p.spot(24, 33, 6, 7, "w");
  const flap = song ? 3 : 0;
  p.limb([16, 29, 12 - flap, 36 - flap], 3.7, "a");
  p.line([15, 31, 12 - flap, 35 - flap], 1.4, "i");
  p.limb([20, 11, 17, 7, 10 + crest, 7 - crest], 1.3, "y");
  p.limb([23, 12, 22, 7, 19 + crest, 4], 1.6, "h");
  p.oval(21, y, 11.6, 10, "y", "o");
  p.spot(21, y - 1, 11, 8, "h");
  p.spot(14, y + 3, 3, 3, "o");
  p.spot(30, y + 3, 2, 2.6, "o");
  p.eye(18, y - 1, song);
  p.eye(29, y - 1, song);
  if (song) p.oval(25, y + 5, 2, 2, "r");
  p.patch([22, y + 2, 25, y + 1, 28, y + 3, 24, y + 5], "o", true);
  for (const start of [3, 14]) {
    const t = f - start;
    if (t < 0 || t > 12) continue;
    const nx = 36 + Math.round(t * 0.4), ny = 22 - t;
    const note = start === 3 ? "u" : "v";
    p.spot(nx, ny, 2.3, 1.7, note);
    p.line([nx + 1, ny, nx + 1, ny - 6, nx + 4, ny - 5], 1, note);
  }
});

const turtle = createPet({
  id: "avatar-pet-turtle", label: "Garden turtle growing a flower", ms: 4100,
  colors: { a: "#a9df58", s: "#55ab56", d: "#277654", h: "#edff91" }, ink: "dt",
}, (p, f) => {
  const growth = key(f, 0, 2, 3, 1, 10, 8, 14, 8, 22, 8, 27, 2, 32, 2);
  const lean = key(f, 0, 0, 10, 1, 14, -2, 19, 2, 23, -1, 28, 0);
  const y = 24 - (growth > 5 ? 2 : 0);
  p.patch([34, 34, 45, 35, 36, 39], "s", true);
  feet(p, 27, 42, "a", 9);
  p.oval(29, 30, 13, 10.5, "d");
  p.oval(30, 28, 11, 10, "t", "d");
  p.patch([27, 22, 32, 20, 36, 24, 34, 29, 28, 29, 26, 25], "g", true);
  p.patch([36, 32, 38, 27, 41, 30, 39, 34], "s");
  p.limb([25, 37, 34, 37, 41, 34], 1.6, "y");
  p.oval(20, 34, 8, 7.6, "y", "o");
  p.line([16, 35, 23, 35], 0.9, "o");
  p.limb([26, 32, 29, 39], 2.6, "a");
  p.oval(15, y, 11.5, 9.5, "a", "s");
  p.spot(14, y + 4, 8.5, 3.6, "h");
  p.spot(16, y - 6, 2.4, 1.4, "s");
  p.spot(21, y - 5, 1.6, 1.5, "s");
  p.eyes(14, y, 5, f === 5 || (f >= 14 && f <= 20));
  p.smile(14, y + 3);
  const x = 32 + lean, top = 17 - growth;
  p.limb([31, 20, x, top], 1, "s");
  p.limb([31, 17, 26, 14], 1.5, "g");
  p.limb([32, 17, 37, 14], 1.5, "a");
  if (growth > 4) {
    const span = Math.min(4, growth - 3);
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * Math.PI / 5;
      p.oval(x + Math.round(span * Math.sin(a)), top - Math.round(span * Math.cos(a)), 2.5, 2.5, "p");
    }
    p.oval(x, top, 2.2, 2.2, "y");
    if (f > 12 && f < 20) p.sparkle(43, 8);
  } else p.oval(x, top - 2, 2.7, 3, "r");
});

const otter = createPet({
  id: "avatar-pet-otter", label: "Otter polishing a pearl", ms: 3200,
  colors: { a: "#b86746", s: "#824035", h: "#ffd194", d: "#743644" }, ink: "du",
}, (p, f) => {
  const rub = key(f, 0, 0, 3, 0, 6, 4, 9, -2, 12, 4, 15, -2, 18, 4, 22, 0);
  const lift = key(f, 0, 0, 4, 1, 17, 1, 22, 4, 27, 4, 31, 0);
  const x = 21 - Math.round(rub / 3);
  const y = 17 - Math.round(lift / 2);
  p.limb([29, 36, 35, 39, 40, 38, 42, 35 + Math.round(rub / 2)], 2.6, "s");
  p.oval(22, 34, 10, 10, "a", "s");
  p.spot(21, 35, 7, 7, "h");
  feet(p, 22, 43, "s");
  for (const side of [-1, 1]) p.oval(x + side * 11, y - 6, 3, 3.5, "a", "s");
  p.oval(x, y, 13.6, 10.2, "a", "s");
  p.spot(x, y + 4, 10.5, 5.2, "h");
  p.spot(x + 1, y - 6, 4, 1.5, "s");
  p.eyes(x, y, 6, f === 12 || (lift === 4 && f < 25));
  p.spot(x, y + 2, 2.4, 1.6, "k");
  p.smile(x, y + 5);
  for (const side of [-1, 1]) {
    p.line([x + side * 9, y + 3, x + side * 15, y + 2], 0.8);
    p.line([x + side * 9, y + 5, x + side * 14, y + 6], 0.8);
  }
  const py = 34 - lift;
  p.oval(22, py, 5.3, 5.3, "b", "u");
  p.spot(21, py - 1, 3.8, 3.8, "w");
  p.spot(22, py, 2.5, 2.5, "i");
  p.limb([14, 32, 16, py + 2], 2.5, "s");
  p.limb([30, 32, 27 - rub, py - 1], 2.4, "s");
  if (lift >= 3) {
    p.sparkle(28, py - 5, "y");
    if (f > 23) p.sparkle(17, py, "b");
  }
});

const panda = createPet({
  id: "avatar-pet-red-panda", label: "Sleepy red panda curling its striped tail", ms: 4300,
  colors: { a: "#e36431", s: "#b23737", d: "#583349", h: "#ffbb67" }, ink: "dsu",
}, (p, f) => {
  const nod = key(f, 0, 0, 5, 0, 10, 4, 15, 3, 20, 4, 26, 4, 29, 0);
  const y = 17 + nod;
  p.oval(23, 34, 11, 9, "d");
  p.spot(23, 32, 8, 6, "a");
  feet(p, 23, 43, "d", 7);
  p.limb([15, 30, 18, 37], 2.6, "d");
  p.limb([31, 30, 28, 37], 2.6, "d");
  for (const side of [-1, 1]) {
    p.oval(23 + side * 11, y - 7, 4.6, 5, "w");
    p.spot(23 + side * 11, y - 7, 3, 3.5, "d");
  }
  p.oval(23, y + 1, 14.6, 10.6, "a", "s");
  for (const side of [-1, 1]) {
    const x = 23 + side * 7;
    p.spot(x, y - 3, 2.5, 1.3, "w");
    p.patch([x + side * 6, y, x + side * 2, y + 3, x - side, y + 9, x + side * 4, y + 7], "w");
    p.eye(x, y + 1, nod >= 2);
  }
  p.spot(23, y + 5, 5.3, 3.6, "w");
  muzzle(p, 23, y + 3);
  const curl = key(f, 0, 0, 5, 0, 12, 10, 26, 10, 31, 0);
  const tip = 24 - curl, ty = 37 - Math.round(curl / 2);
  p.limb([34, 35, 31, 38, 25, 38, tip, ty], 4.9, "a");
  for (let i = 0; i < 3; i++) {
    const x = tip + 4 + i * 6;
    if (x < 35) p.line([x + 1, Math.min(38, ty + i * 3) - 3, x - 1, Math.min(38, ty + i * 3) + 3], 1.5, "s");
  }
  p.spot(tip, ty, 4.4, 4.5, "h");
  if (nod > 1) {
    const z = 14 - (f - 7) % 10;
    p.line([40, z, 45, z, 40, z + 5, 45, z + 5], 1, "u");
  }
});

const hedgehog = createPet({
  id: "avatar-pet-hedgehog", label: "Hedgehog sniffing a butterfly", ms: 3600,
  colors: { a: "#a75c49", s: "#693552", h: "#ffb169", d: "#844040" }, ink: "sdu",
}, (p, f) => {
  const reach = key(f, 0, 0, 6, 1, 11, 3, 13, 2, 16, 3, 18, 2, 22, 3, 27, 0);
  const x = 23 + reach, y = 24 - reach;
  feet(p, 21, 42, "c", 7);
  p.patch([9, 40, 4, 39, 7, 34, 2, 32, 5, 27, 2, 24, 7, 20, 4, 16, 10, 15,
    9, 10, 15, 12, 17, 6, 21, 10, 26, 7, 27, 13, 32, 12, 31, 19, 32, 34, 26, 41], "s", true);
  p.patch([8, 34, 11, 29, 6, 25, 11, 22, 9, 18, 15, 17, 15, 13, 20, 15, 23, 11, 29, 20, 24, 34], "a");
  for (const [sx, sy] of [[9, 24], [14, 18], [18, 12], [10, 32], [7, 19]]) {
    p.line([sx, sy, sx + 2, sy + 2], 0.8, "h");
  }
  p.oval(23, 34, 9, 8, "w", "c");
  p.oval(x - 6, y - 6, 3.5, 3.8, "c");
  p.spot(x - 6, y - 6, 2, 2, "p");
  p.oval(x, y, 9.5, 8, "w", "c");
  p.patch([x + 4, y - 4, x + 12, y, x + 5, y + 6], "w", true);
  p.spot(x + 5, y + 1, 4.5, 4.9, "w");
  p.eye(x + 1, y - 1, f === 13 || f === 17 || f === 28);
  p.spot(x - 2, y + 2, 2.4, 1.4, "p");
  p.spot(x + 12, y, 2.5, 2, "k");
  p.spot(x + 12, y - 1, 0.55, 0.55, "i");
  p.limb([18, 33, 22, 35], 2.3, "c");
  p.limb([31, 35, 32, 32 - reach], 2, "c");
  const bx = key(f, 0, 36, 6, 41, 11, 38, 22, 38, 26, 32, 32, 36);
  const by = key(f, 0, 9, 6, 11, 11, 16, 22, 16, 26, 11, 29, 7, 32, 9);
  const span = f % 4 === 2 ? 1 : 2;
  for (const side of [-1, 1]) {
    p.oval(bx + side * span, by - 1, span, 2.3, "v");
    p.spot(bx + side * span, by + 1, span, 1.5, "b");
  }
  p.line([bx, by - 1, bx, by + 2], 0.8);
});

const frog = createPet({
  id: "avatar-pet-frog", label: "Tree frog catching a fly", ms: 2500,
  colors: { a: "#64db75", s: "#15a884", h: "#e3ff91" }, ink: "str",
}, (p, f) => {
  const gulp = key(f, 0, 0, 15, 0, 18, 3, 22, 0);
  const y = 24 - (f >= 10 && f < 15 ? 2 : 0);
  p.oval(22, 42, 18, 2.5, "t");
  for (const side of [-1, 1]) p.oval(21 + side * 11, 36, 5.6, 5.4, "a", "s");
  p.oval(21, 34, 10 + gulp, 8.1, "a", "s");
  p.spot(21, 35, 7 + gulp, 6, "h");
  for (const side of [-1, 1]) {
    p.limb([21 + side * 8, 33, 21 + side * 6, 40], 2.3, "a");
    p.limb([21 + side * 4, 41, 21 + side * 9, 41], 1.3, "g");
  }
  p.oval(21, y, 14.8, 8.4, "a", "s");
  p.spot(21, y + 4, 10.5, 3.4, "h");
  for (const side of [-1, 1]) {
    const x = 21 + side * 9;
    p.oval(x, y - 7, 5.7, 5.8, "a");
    p.spot(x, y - 5, 5.6, 5.8, "a");
    p.spot(x, y - 7, 4.2, 4.2, "i");
    p.eye(x + (f < 16 ? 2 : 0), y - 8, gulp > 0);
    p.spot(x + side, y + 1, 2.3, 1.2, "p");
    p.spot(21 + side * 2, y - 2, 0.8, 0.8, "t");
  }
  const reach = key(f, 0, 0, 10, 0, 12, 16, 13, 16, 16, 0);
  const tx = 24 + reach, ty = y + 3 - reach;
  if (reach) {
    p.oval(23, y + 3, 3.3, 1.7, "r");
    p.limb([24, y + 3, tx, ty], 1.4, "r");
    p.spot(tx, ty, 2.3, 2.3, "p");
  } else p.line([16, y + 2, 19, y + 4, 24, y + 4, 27, y + 2], 0.85);
  if (f <= 15 || f >= 26) {
    const fx = f >= 12 && f <= 15 ? tx : key(f, 0, 35, 4, 30, 8, 38, 12, 40, 26, 42, 32, 35);
    const fy = f >= 12 && f <= 15 ? ty : key(f, 0, 8, 4, 5, 8, 7, 12, 9, 26, 5, 32, 8);
    for (const side of [-1, 1]) p.oval(fx + side * 2, fy - (f % 2 ? 2 : 1), 1.3, 1.2, "b");
    p.spot(fx, fy, 1.9, 2, "k");
  }
});

const axolotl = createPet({
  id: "avatar-pet-axolotl", label: "Axolotl blowing bubbles", ms: 3200,
  colors: { a: "#ffb5ce", s: "#f085bb", h: "#ffe4ef", d: "#d53980" }, ink: "du",
}, (p, f) => {
  const float = Math.round(1.5 * Math.sin(f * Math.PI / 8));
  const y = 22 + float;
  const tail = Math.round(4 * Math.cos(f * Math.PI / 8));
  p.limb([26, y + 13, 33, 39, 38, 39, 42, 35 + tail], 2.7, "s");
  p.line([28, y + 13, 35, 39, 41, 36 + tail], 1.2, "h");
  p.oval(22, y + 12, 8, 7, "a", "s");
  p.spot(22, y + 12, 5, 5, "h");
  for (const side of [-1, 1]) {
    const flutter = side * Math.round(1.4 * Math.sin(f * Math.PI / 4));
    p.limb([22 + side * 5, y + 16, 22 + side * 7, y + 19 + flutter], 2, "a");
    p.limb([22 + side * 7, y + 9, 22 + side * 12, y + 11 - flutter], 1.8, "a");
    for (const i of [-1, 0, 1]) {
      const x = 22 + side * (18 - Math.abs(i) * 3);
      const end = y + i * (9 + flutter) - 2;
      p.limb([22 + side * 10, y + i * 4, x, end], 2.2, "d");
      p.spot(x, end, 1.5, 1.5, "p");
    }
  }
  p.oval(22, y, 13.6, 9, "a", "s");
  p.spot(22, y + 3, 11.2, 4.7, "h");
  p.spot(20, y - 5, 2, 1, "s");
  p.spot(25, y - 4, 1, 1, "s");
  p.eyes(22, y, 7, f === 6 || f === 21);
  if ((f + 7) % 16 < 5) p.oval(23, y + 2, 1.1, 1.1, "d");
  else p.smile(22, y + 2);
  for (const start of [9, 25]) {
    const age = (f - start + 32) % 32;
    if (age > 18) continue;
    const x = 24 + Math.round(age * 0.64);
    const by = Math.round(y + 1 - age * 1.1);
    if (age > 15) p.sparkle(x, Math.max(3, by), "b");
    else {
      const r = 1 + Math.floor(age / 5);
      p.spot(x, by, r + 1, r + 1, "u");
      p.spot(x, by, r, r, "b");
      p.spot(x - 1, by - 1, 0.8, 0.8, "i");
    }
  }
});

const startledCat = createPet({
  id: "avatar-pet-startled-cat", label: "Startled tabby cat holding its head", ms: 2900,
  colors: {
    a: "#f0be87", h: "#ffdfae", s: "#c68556", d: "#965b42",
    n: "#703b36", e: "#261a24", m: "#a95756", p: "#ffaca4",
  }, ink: "end",
}, (p, f) => {
  // A double take, then a small trembling squeeze with both paws.
  const gasp = key(f, 0, 0, 4, 1, 6, -2, 9, 0, 12, -1, 16, 0, 21, 1, 26, 0);
  const sway = key(f, 0, 0, 5, 0, 7, 1, 10, -1, 13, 1, 16, -1, 19, 0);
  const squeeze = key(f, 0, 0, 4, 1, 7, -1, 10, 1, 15, 0, 19, 1, 22, 0, 26, -1, 31, 0);
  const x = 23 + sway, y = 22 + gasp;
  const blink = f === 23;

  p.oval(25, 36, 12, 8.5, "a", "s");
  p.spot(24, 37, 7, 6, "h");
  feet(p, 25, 43, "h");
  for (const side of [-1, 1]) {
    const tip = x + side * 17;
    p.patch([tip - side, y - 4, tip, y - 17, tip - side * 12, y - 11], "a", true);
    p.patch([tip - side * 2, y - 7, tip - side, y - 15, tip - side * 8, y - 11], "p");
  }
  p.oval(x, y, 16.4, 13.8, "a", "s");
  p.spot(x - 1, y - 1, 12, 11, "h");
  p.patch([x - 3, y - 12, x + 2, y - 12, x - 1, y - 6], "s");
  p.spot(x - 1, y + 7, 8.6, 6, "w");

  for (const side of [-1, 1]) {
    const eyeX = x - 1 + side * 7, eyeY = y - 2 - side;
    p.spot(eyeX, eyeY, 5.1, 5.2, "w");
    if (blink) p.line([eyeX - 3, eyeY, eyeX, eyeY + 1, eyeX + 3, eyeY], 1);
    else {
      const wide = gasp < 0 ? 0.5 : 0;
      p.spot(eyeX, eyeY, 4.1 + wide, 4.4 + wide, "n");
      p.spot(eyeX, eyeY - 0.5, 3.9 + wide, 3.9 + wide, "e");
      p.spot(eyeX - 1, eyeY - 2, 1.2, 1.3, "i");
      p.spot(eyeX + 2, eyeY + 1, 0.7, 0.7, "w");
    }
    p.spot(x + side * 10, y + 4 - side, 2.4, 1.5, "p");
    p.line([x + side * 13, y + 5, x + side * 10, y + 7], 0.85, "s");
    p.line([x + side * 14, y + 1, x + side * 11, y + 2], 1, "s");
  }
  const mouth = key(f, 0, 3, 4, 2, 7, 4, 11, 3, 15, 4, 19, 3, 23, 1, 27, 3);
  p.spot(x, y + 8, 3.1, mouth, "e");
  p.spot(x, y + 8 + mouth - 1, 1.8, 0.9, "m");
  p.spot(x - 4, y + 4, 3.8, 2.4, "w");
  p.spot(x + 1, y + 3, 3.8, 2.4, "w");
  p.patch([x - 4, y + 3, x + 1, y + 3, x - 1, y + 6], "n");

  for (const side of [-1, 1]) {
    const wrist = x + side * 11, paw = x + side * (6 - squeeze);
    const top = y - 14 - side;
    const arm = [25 + side * 9, 36, x + side * 16, y + 5, x + side * 16, y - 3,
      wrist, top + 3, paw, top];
    p.limb(arm, 3.1, "s");
    p.line(arm, 2.3, "a");
    p.oval(paw, top, 4.4, 3.2, "w", "h");
    p.line([wrist, top + 3, paw + side * 2, top], 2.6, "h");
    for (const toe of [0, 2]) {
      p.line([paw + side * toe, top + 1, paw + side * (toe - 1), top + 3], 0.8, "s");
    }
  }
});

export const petIcons = [
  cat, dog, rabbit, hamster, bird, turtle, otter, panda, hedgehog, frog, axolotl, startledCat,
];
