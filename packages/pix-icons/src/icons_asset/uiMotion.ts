import type { IconName } from "../iconTypes";
import type { IconDefinition } from "../types";

// Coordinates and travel distances use the original 24-unit UI grid.
type Part = (x: number, y: number, width: number, height: number) => number;
type Track = { poses: string[]; origin: string; delay: number; continuous?: boolean };
type Motion = { ms: number; tracks: Track[]; part?: Part | "layer" };

const center = "12px 12px";
const floor = "12px 21px";
const settle = "cubic-bezier(.37,0,.63,1)";

function track(poses: string | string[], origin = center, delay = 0): Track {
  return { poses: [poses].flat(), origin, delay };
}

function gesture(ms: number, poses: string | string[], origin = center): Motion {
  return { ms, tracks: [track(poses, origin)] };
}

function parts(ms: number, part: Part, ...tracks: Track[]): Motion {
  return { ms, part, tracks };
}

function stagger(part: Part, pose: string, count: number, origin = center): Motion {
  return parts(480, part, ...Array.from({ length: count }, (_, i) =>
    track(pose, origin, i * 7)));
}

const move = (x: number, y: number) => `translate(${x}px,${y}px)`;
const turn = (deg: number) => `rotate(${deg}deg)`;
const nudge = (x: number, y: number) => gesture(340, move(x, y));
const lift = gesture(400, [move(0, -1.5), move(0, .25)]);
const press = gesture(300, "scale(.89)");
const pop = gesture(360, ["scale(1.09)", "scale(.98)"]);
const stand = gesture(420, ["scale(1.03,.91)", "scale(.99,1.03)"], floor);
const swing = gesture(480, [turn(9), turn(-5), turn(2)], "12px 4px");
const shake = gesture(450, [move(-1.25, 0), move(1, 0), move(-.5, 0)]);
const sway = gesture(480, [turn(5), turn(-3)], floor);
const write = gesture(440, [move(-1, 1), move(1.5, -.5), move(1, 0)]);
const toss = gesture(460, ["translateY(-2px) rotate(-7deg)", "rotate(3deg)"]);
const slide = gesture(430, [move(1, 0), move(-1, 0)]);
const grow = gesture(370, "scale(1.09)", floor);
const shine = gesture(440, ["scale(.92)", "scale(1.08) rotate(5deg)"]);
const open = gesture(400, "scaleY(.78) skewX(-5deg)", floor);
const dial = gesture(480, [turn(28), turn(-6)]);
const roll = gesture(460, ["translate(1px,-.5px)", move(1.5, 0)]);
const send = gesture(440, "translate(1px,-1px) rotate(3deg)");
const halves = (x: number) => x < 12 ? 0 : 1;
const spread = parts(380, halves, track(move(-1, 0)), track(move(1, 0)));
const squeeze = parts(380, halves, track(move(1, 0)), track(move(-1, 0)));
const lines = (part: Part, origin = "2px 12px") =>
  stagger(part, "scaleX(.64)", 4, origin);
const row = (_: number, y: number) => Math.floor(y / 6);
const dots = (part: Part) => stagger(part, move(0, -2), 3);

const column: Part = x => Math.floor(x / 8);
const sort = (reverse: boolean) => lines((x, y) =>
  x !== 1 ? -1 : reverse ? 2 - row(x, y) : row(x, y), "1px 12px");

// Part indices select tracks. A negative index leaves the surrounding pixels fixed.
const motions: Partial<Record<IconName, Motion>> = {
  // Accessibility
  "accessibility": gesture(420, ["scaleX(1.1)", "scaleX(0.98)"], floor),
  "wheelchair": roll,
  "ear": gesture(410, "rotate(-9deg) scale(1.05)", floor),
  "hearing-off": shake,
  "captions-off": shake,
  "contrast": gesture(500, turn(180)),
  "zoom-in": gesture(360, "scale(1.12)", "9px 9px"),
  "zoom-out": gesture(360, "scale(0.83)", "9px 9px"),
  "text-size": grow,
  "languages": slide,

  // Accounts and security
  "log-in": parts(370, (_, y) => y >= 6 && y < 19 ? 0 : -1, track(move(2, 0))),
  "log-out": parts(370, (_, y) => y >= 6 && y < 19 ? 0 : -1, track(move(1, 0))),
  "eye-off": gesture(340, "scaleY(0.78)"),
  "unlock": gesture(420, ["translateY(-1px) rotate(-6deg)", turn(2)], floor),
  "key": gesture(420, [turn(18), turn(-3)], "7px 8px"),
  "shield": stand,
  "shield-check": pop,
  "fingerprint": gesture(410, ["scale(0.93)", "scale(1.04)"]),
  "user-plus": lift,
  "users": lift,

  // AI interfaces
  "sparkles": parts(490, (x, y) => x >= 16 && y < 9 ? 1 : 0, track("scale(0.8) rotate(-9deg)", "10px 13px"), track("scale(1.32) rotate(18deg)", "19px 5px", 13)),
  "bot": parts(390, (x, y) => x === 8 || x === 14 ? (y === 11 ? 0 : 1) : -1,
    track("scaleY(.15)", "12px 13px"), track("scaleY(2.8)", "12px 17px")),
  "brain": gesture(460, ["scaleX(1.07)", "scaleY(1.06)"]),
  "circuit-board": gesture(420, ["scale(0.96)", turn(6)]),
  "wand": gesture(460, [turn(-12), turn(7), turn(-2)], "5px 19px"),
  "prompt": nudge(1.5, 0),
  "tokens": gesture(470, "scaleX(0.56)"),
  "workflow": slide,

  // Analytics
  "chart-bar": stagger((x, _, w) => w === 2 && x > 2 ? (x-7)/5 : -1, "scaleY(0.44)", 3, "12px 17px"),
  "chart-line": parts(440, (x, y) => x > 2 && y < 20 ? 0 : -1, track("scaleY(0.68)", "4px 20px")),
  "chart-area": parts(440, (x, y) => x > 2 && y < 20 ? 0 : -1, track("scaleY(0.68)", "4px 20px")),
  "chart-pie": dial,
  "trending-up": nudge(1, -1.5),
  "trending-down": nudge(1, 1.5),
  "gauge": parts(490, (x, y) => x >= 11 && x <= 16 && y >= 8 && y <= 13 ? 0 : -1, track([turn(-42), turn(12)], "12px 14px")),
  "percent": gesture(370, turn(-10)),
  "target": gesture(380, ["scale(0.8)", "scale(1.02)"]),

  // Audio and video
  "volume-off": parts(340, x => x >= 15 ? 0 : -1, track("scale(0.7)", "19px 12px")),
  "mic": gesture(430, ["scaleY(0.88)", "scaleY(1.05)"], floor),
  "mic-off": shake,
  "video-off": shake,
  "video": nudge(1, 0),
  "headphones": gesture(460, ["scaleX(1.08)", "scaleX(0.94)"], "12px 4px"),
  "music": toss,
  "stop": press,

  // Connectivity
  "bluetooth": gesture(440, ["scaleX(0.7)", "scaleX(1.04)"]),
  "globe": gesture(480, "scaleX(0.78)"),
  "router": stagger((x, y) => y === 17 ? (x===5 ? 0 : 1) : -1, "scaleY(0.2)", 2, "12px 18px"),
  "airplane-mode": shake,
  "hotspot": pop,
  "usb": nudge(0, -1.5),
  "plug": nudge(0, -1.5),
  "power": press,

  // Core
  "home": stand,
  "menu": lines(row),
  "grid": stagger((x, y) => Number(x >= 12) + Number(y >= 12) * 2, "scale(0.82)", 4),
  "list": lines((x, y) => x === 8 ? Math.floor(y/6) : -1, "8px 12px"),
  "more": dots(column),
  "arrow-left": nudge(-2, 0),
  "arrow-right": nudge(2, 0),
  "arrow-up": nudge(0, -2),
  "arrow-down": nudge(0, 2),
  "plus": gesture(380, turn(90)),
  "minus": gesture(320, "scaleX(0.64)"),
  "close": gesture(340, "rotate(-15deg) scale(0.88)"),
  "edit": write,
  "user": lift,
  "avatar": lift,
  "mail": gesture(440, ["translateY(-1.5px) rotate(-5deg)", turn(2)]),
  "info": lift,
  "help": gesture(420, [turn(-10), turn(4)], floor),
  "folder": open,
  "file": gesture(420, turn(-8), "4px 21px"),
  "image": gesture(410, ["scale(0.92) rotate(-4deg)", "scale(1.03)"]),
  "calendar": gesture(410, "scaleY(0.82)", "12px 4px"),
  "pause": squeeze,
  "cart": roll,
  "wallet": open,
  "sun": parts(500, (x, y) => x < 7 || x > 15 || y < 7 || y > 15 ? 0 : -1, track(turn(45))),
  "moon": gesture(470, [turn(-14), turn(4)]),
  "bolt": gesture(340, ["translate(-1px, 1px) scale(0.88)", "translate(1px, -1px) scale(1.06)"]),
  "code": parts(390, x => x < 9 ? 0 : x > 15 ? 1 : -1, track(move(-1, 0)), track(move(1, 0))),

  // Design tools
  "palette": dial,
  "brush": write,
  "pen-tool": write,
  "layers": gesture(450, ["scaleY(0.76)", "scaleY(1.04)"]),
  "crop": gesture(360, "scale(0.8)"),
  "frame": gesture(360, "scale(0.8)"),
  "eraser": slide,
  "eyedropper": nudge(-1.5, 1.5),
  "shapes": dial,
  "ruler": gesture(390, "scaleX(0.78)", "2px 12px"),

  // Developer tools
  "git-branch": gesture(450, "scaleX(0.78)", "6px 12px"),
  "git-commit": parts(400, x => x >= 6 && x < 18 ? 0 : -1, track("scale(0.72)")),
  "git-merge": gesture(390, "scaleX(0.75)", "6px 12px"),
  "git-pull-request": gesture(390, "scaleX(0.75)", "6px 12px"),
  "bug": gesture(410, ["translateY(-1px) rotate(8deg)", turn(-6), turn(2)]),
  "database": gesture(420, ["scaleY(0.78)", "scaleY(1.03)"], floor),
  "server": parts(430, (_, y) => y < 12 ? 0 : 1, track(move(0, 1)), track(move(0, -1))),
  "api": slide,
  "braces": spread,
  "package": stand,

  // Devices
  "monitor": gesture(400, "scaleY(0.84)", floor),
  "laptop": open,
  "smartphone": shake,
  "tablet": gesture(440, [turn(9), turn(-2)]),
  "keyboard": stagger((x, y) => y === 8 ? (x-5)/5 : y === 14 ? 3 : -1, move(0, 1.5), 4),
  "mouse": parts(360, (x, y) => x === 11 && y === 3 ? 0 : -1, track("scaleY(0.58)", "12px 11px")),
  "printer": parts(480, (x, y) => y >= 15 && x >= 5 && x <= 17 ? 0 : -1, track("scaleY(0.45)", "12px 15px")),
  "cpu": pop,
  "hard-drive": stagger((x, y) => y === 16 ? Number(x > 10) : -1, "scaleY(0.15)", 2, "12px 17px"),

  // Everyday actions
  "save": gesture(340, [move(0, 1.5), move(0, -0.3)]),
  "undo": gesture(420, "translateX(-1px) rotate(-12deg)"),
  "redo": gesture(420, "translateX(1px) rotate(12deg)"),
  "link": gesture(370, "rotate(-8deg) scale(0.88)"),
  "unlink": gesture(370, "rotate(8deg) scale(1.06)"),
  "clipboard": lift,
  "cut": parts(430, (x, y, w, h) => Number((x+w/2 < 12) !== (y+h/2 < 12)), track(turn(-17)), track(turn(17))),
  "paste": nudge(0, 1.5),
  "print-preview": gesture(410, "scale(0.89)"),

  // Storage
  "folder-open": {
    ms: 460,
    part: "layer",
    tracks: [track("scaleY(.72)", floor), track("scaleY(2.54)", "12px 8px")],
  },
  "folder-plus": pop,
  "file-plus": pop,
  "file-text": lines((x, y) => x === 7 ? Number(y > 11) : -1, "7px 12px"),
  "file-code": parts(390, (x, y) => y >= 11 && y < 21 ? halves(x) : -1, track(move(-1, 0)), track(move(1, 0))),
  "file-pdf": lift,
  "archive": gesture(410, "scaleY(0.83)", floor),
  "cloud": gesture(500, "translate(1px, -1px)"),

  // Forms
  "filter": gesture(400, "scaleX(0.76)", floor),
  "sort-ascending": sort(false),
  "sort-descending": sort(true),
  "checkbox": press,
  "radio": press,
  "radio-selected": parts(350, (x, y) => x >= 7 && x <= 16 && y >= 7 && y <= 10 ? 0 : -1, track(["scale(0.35)", "scale(1.08)"])),
  "clear-input": nudge(-1, 0),

  // Layout
  "dashboard": stagger((x, y) => Number(x > 12) + Number(y >= (x > 12 ? 12 : 16))*2, "scale(0.86)", 4),
  "sidebar-left": parts(370, x => x === 7 ? 0 : -1, track(move(3, 0))),
  "sidebar-right": parts(370, x => x === 15 ? 0 : -1, track(move(-3, 0))),
  "panel-bottom": parts(370, (_, y) => y === 13 ? 0 : -1, track(move(0, -3))),
  "columns": parts(400, x => x === 8 ? 0 : x === 14 ? 1 : -1, track(move(-2, 0)), track(move(2, 0))),
  "rows": parts(400, (_, y) => y === 8 ? 0 : y === 14 ? 1 : -1, track(move(0, -2)), track(move(0, 2))),
  "split-screen": spread,
  "fullscreen": gesture(360, "scale(1.1)"),
  "expand": gesture(360, "scale(1.1)"),
  "exit-fullscreen": gesture(360, "scale(0.78)"),
  "collapse": gesture(360, "scale(0.78)"),
  "window": gesture(400, "scale(0.86)", "2px 3px"),

  // Location
  "map": gesture(450, "scaleX(0.76) skewY(4deg)"),
  "compass": gesture(500, [turn(-19), turn(9), turn(-3)]),
  "navigation": send,
  "route": gesture(470, [move(1, 0), move(1, -1)]),
  "car": roll,
  "bike": {
    ms: 840,
    part: "layer",
    tracks: [
      { ...track(turn(360), "5px 16px"), continuous: true },
      { ...track(turn(360), "19px 16px"), continuous: true },
    ],
  },
  "bus": roll,
  "train": gesture(450, "scale(1.06)", "12px 4px"),
  "plane": nudge(0, -1),
  "building": gesture(430, "scaleY(0.81)", floor),

  // Messaging
  "paperclip": swing,
  "inbox": nudge(0, 1.5),
  "message-plus": pop,
  "messages": gesture(430, [move(-1, 0), move(1, -1)]),
  "smile": gesture(450, ["translateY(-1px) rotate(-7deg)", turn(3)]),

  // Navigation
  "chevron-left": nudge(-2, 0),
  "chevron-right": nudge(2, 0),
  "chevron-up": nudge(0, -2),
  "chevron-down": nudge(0, 2),
  "corner-down-left": gesture(460, [move(0, 1.5), move(-1.5, 1.5)]),
  "move": gesture(470, [move(1, 0), move(1, -1), move(0, -1)]),
  "more-vertical": dots((_, y) => Math.floor(y / 8)),

  // Playback
  "repeat": gesture(500, turn(360)),
  "shuffle": gesture(450, ["scaleY(0.65)", "scaleY(1.04)"]),
  "captions": lift,
  "picture-in-picture": gesture(420, "scale(0.68)", "21px 20px"),
  "playlist": lines((x, y) => x === 2 ? Math.floor(y/5) : -1),
  "cast": gesture(400, "scale(0.82)", "2px 21px"),

  // Community
  "flame": gesture(450, ["scale(0.93, 1.04) skewX(4deg)", "scale(1.04, 0.94) skewX(-3deg)"], floor),
  "trophy": lift,
  "award": swing,
  "crown": toss,
  "handshake": gesture(440, [move(0, -1.4), move(0, 1), move(0, -0.6)]),

  // Shopping
  "shopping-bag": swing,
  "credit-card": gesture(420, "translateX(1px) rotate(-5deg)"),
  "receipt": lines((x, y) => x === 8 && y < 18 ? (y-6)/4 : -1, "8px 12px"),
  "barcode": stagger(x => Math.floor(x/4), "scaleY(0.68)", 6, "12px 3px"),
  "qr-code": gesture(390, ["scale(0.86)", "scale(1.03)"]),
  "gift": gesture(480, [turn(-6), turn(5), move(0, -1)], floor),
  "tag": gesture(460, [turn(8), turn(-4)], "6px 6px"),
  "ticket": nudge(1.5, 0),
  "currency-rupee": gesture(480, "scaleX(0.32)"),
  "currency-dollar": gesture(480, "scaleX(0.32)"),

  // Status
  "bluetick": {
    ms: 440,
    part: "layer",
    tracks: [
      track(["scale(.92)", "scale(1.03)"]),
      track(["scale(.7)", "scale(1.08)"], center, 8),
    ],
  },
  "circle-x": shake,
  "alert-triangle": shake,
  "alert-circle": shake,
  "ban": shake,
  "empty-state": gesture(470, move(0, -1)),
  "wifi-off": shake,
  "bell-off": gesture(380, [turn(5), turn(-2)], "12px 4px"),

  // Text editing
  "bold": gesture(360, "scaleX(1.18)", "5px 12px"),
  "italic": gesture(360, "skewX(-12deg)"),
  "underline": parts(400, (_, y) => y === 21 ? 0 : -1, track("scaleX(0.2)", "3px 21px")),
  "strikethrough": parts(380, (_, y) => y === 11 ? 0 : -1, track("scaleX(0.55)", "7px 12px")),
  "heading": grow,
  "quote": parts(430, halves, track(move(0, -1.5)), track(move(0, -1.5), center, 13)),
  "list-ordered": lines((x, y) => x >= 9 ? Math.floor(y/6) : -1, "9px 12px"),
  "list-checks": lines((x, y) => x >= 9 ? Math.floor(y/6) : -1, "9px 12px"),
  "align-left": lines(row),
  "align-center": lines(row, center),

  // Time
  "timer": gesture(500, turn(180)),
  "stopwatch": parts(490, (x, y) => x === 11 && y === 8 ? 0 : -1, track(turn(65), "12px 14px")),
  "history": gesture(460, turn(-36)),
  "calendar-plus": parts(390, (_, y) => y >= 12 && y < 21 ? 0 : -1, track(turn(90), "12px 16px")),
  "calendar-check": pop,
  "clipboard-check": pop,
  "flag": gesture(460, ["skewY(6deg)", "skewY(-3deg)"], "4px 12px"),
  "pin": gesture(370, [move(0, -1), move(0, 0.7)]),
  "kanban": stagger((x, y) => y === 6 ? (x-7)/4 : -1, "scaleY(0.5)", 3, "12px 6px"),

  // Weather
  "cloud-sun": parts(480, (_, y) => y < 9 ? 0 : -1, track(move(1, -0.8))),
  "rain": stagger((x, y) => y >= 16 ? Math.floor((x-4)/6) : -1, move(-0.8, 1.6), 3),
  "snow": gesture(490, "translateY(1px) rotate(18deg)"),
  "wind": stagger((x, y) => y >= 15 ? 2 : y >= 10 || x >= 19 ? 1 : 0, move(1.1, 0), 3),
  "thermometer": parts(460, (x, y) => x === 11 && y === 9 ? 0 : -1, track("scaleY(1.42)", "12px 19px")),
  "umbrella": gesture(430, ["scaleX(0.72)", "scaleX(1.02)"]),
  "leaf": gesture(500, [turn(9), turn(-4)], "5px 19px"),
  "tree": sway,
  "mountain": grow,
  "droplet": gesture(450, ["translateY(1px) scale(1.04, 0.9)", "scale(0.98, 1.03)"], floor),

  // Work and learning
  "briefcase": lift,
  "graduation-cap": toss,
  "book-open": gesture(450, "scaleX(0.73)", floor),
  "library": sway,
  "calculator": press,
  "presentation": gesture(430, "scaleY(0.65)", "12px 3px"),
  "lightbulb": shine,
  "puzzle": gesture(420, [turn(-9), "translate(1px, 1px)"]),
  "notebook": gesture(400, "scaleX(0.82)", "3px 12px"),
  "school": stand,
};

// Each closed subpath in the pixel assets is one rectangle. Keep stationary
// rectangles together and only split the path for icons with moving parts.
function split(layers: IconDefinition["paths"], part: Motion["part"]) {
  const groups = new Map<number, [string, string][]>();
  for (const [layer, [fill, path]] of layers.entries()) {
    if (part === "layer") {
      groups.set(layer, [[fill, path]]);
      continue;
    }
    const chunks = new Map<number, string>();
    if (part) {
      for (const segment of path.match(/M[^Z]*Z/g) ?? []) {
        const [x, y, w, h] = segment.slice(1).split(/[ hv]/, 4).map(Number);
        const index = part(x, y, w, h);
        chunks.set(index, (chunks.get(index) ?? "") + segment);
      }
    } else {
      chunks.set(0, path);
    }
    for (const [index, d] of chunks) {
      const group = groups.get(index) ?? [];
      group.push([fill, d]);
      groups.set(index, group);
    }
  }
  return groups;
}

// Finish at the original pose and leave a short rest before the next loop.
// Delays live inside the keyframes so every track ends on the same beat.
function keyframes(name: string, { poses, delay, origin, continuous }: Track, ms: number) {
  if (continuous) {
    return `@keyframes ${name}{from{transform:rotate(0deg)}to{transform:${poses[0]}}}
      .${name}{transform-origin:${origin};animation:${name} ${ms}ms linear infinite}`;
  }
  // A full revolution already finishes at rest. Avoid rewinding it.
  if (poses[0] === turn(360)) {
    return `@keyframes ${name}{0%{transform:rotate(0deg)} 92%,100%{transform:rotate(360deg)}}
      .${name}{transform-origin:${origin};animation:${name} ${ms}ms ${settle} infinite}`;
  }
  // Give each leg, including the return to rest, an equal share of the gesture.
  const span = Math.min(92, 98 - delay);
  const frames = poses.map((pose, i) => {
    const at = delay + (i + 1) * span / (poses.length + 1);
    return `${at}%{transform:${pose}}`;
  });
  return `@keyframes ${name}{
    0%,${delay}%{transform:none}
    ${frames.join("")}
    ${delay + span}%,100%{transform:none}
  }
  .${name}{transform-origin:${origin};animation:${name} ${ms}ms ${settle} infinite}`;
}

const byId = new Map<string, Motion>(Object.entries(motions));

export function hasUiMotion(id: string) {
  return byId.has(id);
}

export function uiMotion(id: string, layers: IconDefinition["paths"]) {
  const motion = byId.get(id);
  if (!motion) return;
  const groups = split(layers, motion.part);
  const styles: string[] = [];
  const parts = Array.from(groups, ([index, paths]) => {
    const track = motion.tracks[index];
    if (!track) return { className: undefined, paths };
    const className = `pix-${id}-part-${index}`;
    const duration = track.continuous ? motion.ms : Math.round(motion.ms * 1.2);
    styles.push(keyframes(className, track, duration));
    return { className, paths, duration };
  });
  return { css: `@media (prefers-reduced-motion:no-preference){${styles.join("")}}`, parts };
}
