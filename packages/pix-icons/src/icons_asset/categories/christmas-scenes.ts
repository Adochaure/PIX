import type { IconName } from "../../iconTypes";
import { createSpriteIcon, type DrawSprite } from "../spriteIcon";

const palette: Record<string, string> = {
  k: "#211a32", w: "#ffffff", i: "#dcf3ff", b: "#92b6da",
  h: "#ff8971", r: "#f53746", s: "#be1639", d: "#791636",
  l: "#fff49b", y: "#ffcf38", o: "#ed8526",
  m: "#71ec9c", g: "#16b578", f: "#05755c", e: "#064645",
  a: "#ffcc91", t: "#cc7139", u: "#884020",
  c: "#68e5ff", v: "#319cee", n: "#2550a0",
  p: "#15363d", q: "#26545c", j: "#38737b", z: "#ff971e",
};

function scene(id: IconName, label: string, grid: number, count: number, ms: number, draw: DrawSprite) {
  return createSpriteIcon({ id, label, grid, count, ms, palette, category: "Christmas", ink: "kdeunsfpz" }, draw);
}

const sparkle = [".o.", "olo", ".o."];
const hat = scene("avatar-christmas-hat", "Christmas hat", 32, 8, 1200, (stamp, frame) => {
  const swing = [0, 1, 1, 1, 0, -1, -1, -1][frame];
  stamp(2, 4, [
    "............kkkkkkkk",
    "..........kkhhhhrrrrkk",
    ".........khhrrrrrrrrsrk",
    "........khrrrhhrrrsssrrk",
    ".......khrrrhrrrrrrdsrrk",
    "......khrrrhrrrrrrsdkrsrk",
    ".....khrrrhrrrrrrrsdksssk",
    ".....krrrhrrrrrrrrsskdddk",
    "....khrrhrrrrrrrrrssskkk",
    "....krrhrrrrrrrrrssssk",
    "...khrrhrrrrrrrssrrssk",
    "...krrhrrrrrrssssrrsssk",
    "...krrrrrrrsssrrrsssssk",
    "..krrrssssrrrrrssssdddk",
    "..kssssrrrrssssddkkkkkk",
    "..krrrssddkkkkkkkwwwwwik",
    "..kddkkkkkwwwwwwwwwwwwik",
    ".kkkkwwwwwwwwwwwwwwwwiibk",
    "kwwwwwwwwwwwwwwwiiiwiiibk",
    "kwwwwwwwiiwwwiiiiibbbbbk",
    "kwiwwwiiiiiiibbbbbkkkkk",
    "kiiiiiiibbbbbkkkkk",
    ".kbbbbbkkkkkk",
    "..kkkkk",
  ]);
  stamp(22 + swing, 11 + Math.abs(swing), [
    "..kkkk", ".kwwwwk", "kwwwwwik", "kwwwwwik", "kwwwiiik", ".kiiibk", "..kkkk",
  ]);
  if (frame < 3) stamp(4, 6, frame === 1 ? sparkle : [".", ".o."]);
});

const tree = scene("avatar-christmas-tree", "Christmas tree", 33, 6, 1500, (stamp, frame) => {
  stamp(2, 6, [
    ".............kkk",
    "............kmgfk",
    "...........kmgggfk",
    "..........kmgggggfk",
    ".........kmgggggggfk",
    "........kmgggggggfffk",
    ".......kmggggggfffffek",
    ".......kkkgggfffffekkk",
    ".........kefffffeefk",
    "........kmggeeeggggfk",
    ".......kmgggggggggggfk",
    "......kmggggggggggfffek",
    ".....kmgggggggggffffffek",
    ".....kkkfggggffffffefkkk",
    ".......kefffefeeeeeefk",
    "......kmgggeeegggggggfk",
    ".....kmgggggggggggggggfk",
    "....kmgggggggggggggggfffk",
    "...kmggggggggggggggfffffek",
    "..kmggggggggggggfffffffffek",
    ".kmgffffgggggfffffffeeefffek",
    ".kkkeeeeffffffffeeeekkkkeekk",
    "....kkkkkeeeeeeekkkk....kk",
    ".........kkkttukkk",
    "...........kttuk",
    "...........kkkkk",
  ]);
  stamp(12, 1, [
    "....k", "...klk", "...kyk", "kkklyykkk", ".klyyyok", "..kyyok", "..kyyyk", ".kyokyok", ".kk...kk",
  ]);
  const bulbs = [[".d.", "dhs", ".s."], [".n.", "nic", ".n."], [".o.", "dly", ".d."]];
  for (const [i, [x, y]] of [[16, 10], [13, 12], [19, 13], [15, 17], [11, 18], [21, 18],
    [12, 23], [18, 23], [8, 25], [24, 25]].entries()) {
    stamp(x - 1, y - 1, (frame + i) % 3 === 0 ? [".o.", "owy", ".o."] : bulbs[i % 3]);
  }
  if (frame % 3 === 1) stamp(15, 4, ["..w", ".ww", ".w"]);
});

const gift = scene("avatar-christmas-gift", "Christmas gift", 32, 10, 1600, (stamp, frame) => {
  stamp(5, 16, [
    "kkkkkkkkkkkkkkkkkkkkkk",
    "kddddddddddddddddddddk",
    "ksrrrrrrdoyyydrrrrrssk",
    "krrrrrrrdlyyydrrrrrssk",
    "krhhrrrrdlyyydrrrrrssk",
    "krhhrrrrdlyyydrrrrrssk",
    "krrrrrrrdlyyydrrrrrssk",
    "krrrrrrrdlyyydrrrrrssk",
    "krrrrrrrdlyyydrrrrrssk",
    "krrrrrrrdlyyydrrrrrssk",
    "ksrrrrrrdyyyyddrrrrssk",
    "ksssssssdooooodssssssk",
    "kkkkkkkkkkkkkkkkkkkkkk",
  ]);
  const lift = [0, 0, 0, 1, 3, 4, 3, 1, 0, 0][frame];
  if (lift > 1) {
    stamp(7, 14, [".y....oy...l..oyy", "lwy.oyyl.oly.yyyyl"]);
    stamp(2, 5, sparkle);
    stamp(26, 3, sparkle);
  }
  stamp(3, 5 - lift, [
    ".....kkkkk......kkkkk",
    "....kllyyyk....klyyyok",
    "...klyoooyykkkklyoookyk",
    "...kyokkkkyyllyykkkkoyk",
    "...kyyk...kyyyyk...kyyk",
    "....kyykkkoyyyyokkkyyk",
    ".....koyyyooyyooyyyok",
    ".kkkkkkkkkkkkkkkkkkkkkkkk",
    "khhrrrrrrrdlyyydrrrrrrrrsk",
    "khrhhrrrrrdlyyydrrrrrrrssk",
    "krrrrrrrrrdyyyydrrrrrrrssk",
    "ksssssssssdoooodsssssssssk",
    ".kkkkkkkkkkkkkkkkkkkkkkkk",
  ]);
});

const snowflake = scene("avatar-snowflake", "Snowflake", 37, 8, 1600, (stamp, frame) => {
  // Reflect the top-left quarter to keep the crystal symmetric on the pixel grid.
  const quarter = [
    ".................c",
    ".................c",
    ".............c...c",
    "..............c..c",
    "...............c.c",
    ".......c........cc",
    ".......c.........c",
    "...c...c....c....c",
    "....cc.c.....c...c",
    "......cc..c...cc.c",
    ".......cc..c....cc",
    "....ccc..ccc.....c",
    "...........cc..cc.",
    ".........cc..cc...",
    ".......cc....c....",
    ".............c....",
    ".............c....",
  ];
  for (const outline of [true, false]) {
    quarter.forEach((row, dy) => {
      for (let dx = 0; dx < row.length; dx++) {
        if (row[dx] === ".") continue;
        for (const x of [dx + 1, 35 - dx]) {
          for (const y of [dy + 2, 34 - dy]) {
            if (outline) stamp(x - 1, y - 1, ["nnn", "nnn", "nnn"]);
            else stamp(x, y, [Math.abs(frame * 2 - dy) < 2 ? "w" : y > 18 ? "v" : "c"]);
          }
        }
      }
    });
  }
  stamp(16, 16, ["..n..", ".ncn.", "ncwcn", ".ncn.", "..n.."]);
  const [x, y] = [[25, 3], [28, 15], [7, 28], [3, 15]][frame >> 1];
  stamp(x, y, frame % 2 ? [".v.", "vcv", ".v."] : [".", ".v."]);
});

// Mirror the fur and ear markings, then layer the expressions and winter gear.
function mirror(rows: string[]) {
  return rows.map(row => row + [...row].reverse().join(""));
}

const frostlingHead = mirror([
  "................kkkkkkk",
  ".............kkkccccccc",
  "...........kkccciiccccc",
  ".........kkcciiiccccccc",
  "........kcciiccccccccvv",
  ".......kccicccccccvvvcc",
  "..kk..kccicccvvvvvccccc",
  ".kcckkcciccvvvccccccccc",
  ".kicccccccvcccccccccccv",
  "kicciccccccccccccccccvv",
  "kcvvccccccccccccccccvvv",
  "kcvvvcccccccccccccccvvv",
  ".knvvvcccccccccccccccvv",
  ".knvvvccccccccccccccccc",
  "..knvvccccccccccccccccc",
  ".kvnvcccccccccccccccccc",
  ".knvccccciccccccccccccc",
  "..kvcciciccccccccccccii",
  ".kvccchhhcccccccccciiii",
  ".kvvchhhcccccciiiiiiiii",
  "kcvvcccccccciiiiiiiiiii",
  "kkvcccccccciiiiiiiiiiii",
  ".knvvvvccciiiiiiiiiiiii",
  "..kkvvccciciiiiiiiiiiii",
  "...knvvcccciiiiiiiiiiii",
  "..kkknvvccciiiiiiiiiiii",
  ".....kkvvvccciiiiiiiiii",
  ".......kkvnvccciiiiiiii",
  ".........kkknvvcccccccc",
  "............kkknnvvvvvv",
  "...............kkkkkkkk",
]);

const curls = [
  "......kkkkk",
  ".....kicccnk...kkk",
  "....kicvnkk...kccnk",
  "....kcvnk....kcvkk",
  ".....kcvnk...kvvnk",
  "......kcvvkk..kcvnk",
  ".......kccvvkkkcvnk",
  ".....kkvvkcciccvnk",
  "....kcccivvnkkvnk",
  "...kcccvvnnvccnk",
  "...kcvvvcccccvvk",
  "...kvccccccccccck",
];

const lenses = mirror([
  "....kkkkkk.....",
  "..kklyyyyykk...",
  ".kllicccccyyk..",
  ".kyiwicccccyk..",
  "klicicccccccyk.",
  "kyicccccccccokk",
  "kyccccccccccoyy",
  "kocccccccccvokk",
  ".kycccccccvok..",
  ".koycccccvyok..",
  "..kkoyyyyokk...",
  "....kkkkkk.....",
]);

const scarf = [
  "....kkkkkkkkkkkkkkkkkkkkkkkk",
  "..kkhhrrrwiirrrrriiwrrrrrrrrkk",
  ".khhrrrrwwirrrrrwiirrrrrwiiirrk",
  ".krrrrrwwirrrrrwiirrrrrwiiirssk",
  "..kssswiirrrrrwiirrrrrwiisssdk",
  "...kkkbbsssssiibssssskkkkkkkk",
  "......kkkkkkkkkkkkkkkrrrwiik",
  "....................krrwiirk",
  "....................kssrsssk",
  "....................kkk.k.kk",
];

const laugh = [
  ["........", "..k.....", "...kkkkk", "........", "........"],
  ["........", "..kk....", "...kkkkk", ".....kkk", "........"],
  ["..k.....", "...kk...", "...kkkkk", "....kkrr", ".....kkk"],
  [".kk.....", "..kk....", "...kkkkk", "....krhh", ".....kkk"],
].map(mirror);

export const frostlingMuffler = scene("avatar-frostling-muffler", "Frostling with glasses and a muffler", 48, 10, 1200, (stamp, frame) => {
  const grin = [0, 0, 1, 2, 3, 3, 3, 3, 2, 1][frame];
  const y = grin === 3 ? 9 : 10;
  stamp(1, y, frostlingHead);
  stamp(8, y + 27, scarf);
  stamp(grin > 1 ? 14 : 13, y - 9, curls);
  stamp(9, y + 7, lenses);
  stamp(11, y + 11, mirror(frame === 6
    ? [".............", ".............", "....kkkk.....", "...kk..kk....", "............."]
    : ["....kkkk.....", "...kwkyyk....", "...kkkyyk....", "...kyyokk....", "....kkkk....."]));
  stamp(21, y + 18, [".kkkk.", "kvnnnk", ".kkkk."]);
  stamp(16, y + 21, laugh[grin]);
});

// Santa leans into the handlebars while the load bounces on the rear rack.
const rider = [
  ".............kkkkkkkk",
  "..........kkkhhrrrrrrkkk....kkk",
  ".........khhrrrrrrrrrrrrkkkkiwik",
  "........krrrrrrrrrrrrrrrssskiwik",
  ".......kiiiikkrrrrrrrrsssdk.kik",
  "......kwwwwwwwkkrrrrrsssdk...k",
  ".....kwiikkwwwwwkkssdddk",
  ".....kkkkkkukwwwwikdddk",
  ".....ktwcjkutkkwwwikkk",
  "....kakcvjkukttkwwik",
  "...khaktjqkuaakukik",
  "....kkukkkhaaawwwkk",
  "....kiwwwwwwwwwwwwik",
  "....kwwkwwwwwwwwwwik",
  "....kiwwwwwwwwwwwiiikk",
  "....kiwwwwwwwiwwiikrrrk",
  ".kkk.kiwwwwwiibikrrrrrrkk",
  "khhrkikkkiiikkkrrrrrrrkdkk",
  "krrskwihrrrrrrrrrrrrrkukrrk",
  ".ksskwiirrrrrrrrrrrkkukrrrsk",
  "..kk.kkkssssssssskkuukrrrrssk",
  "........kkkkkkkkkuukkrrrrrssik",
  "..........kyyuuuukrrrrrrsssiik",
  "..........koykkkkrrrrrrsssiibk",
  "..........krrrssssssssssiibkk",
  "..........kwiiiiiiiiiiiibkk",
  "...........kbbiiiiiibbkkk",
  "...........krrkkkkkkk",
  "..........krrrk",
  "..........kssk",
  "..........kuuk",
  ".........kuuk",
  "........kkkkk",
];

const star = [
  "...y...", "..lyy..", "ylzzyyo", ".ozzzo.", ".oyzyo.", ".yo.oo.",
];

const scooterBody = [
  "..............kkk",
  ".............khrk",
  "............khrsk",
  "............krrsk",
  "...........khrssk",
  ".........kkkrrssk",
  "........klykrrrsk",
  "........koykrrrsk",
  ".........kkhrrrsk...............kkkkkkkkkk",
  "..........khrrrsk..............khhrrrrrrsskk",
  "....kkkkkkkhrrrsk.............khrrrrrrrrrssk",
  "...khhhrrrkhrrrsk............khrrrhhhhrrrrssk",
  "..khrrrrrrrkhrrsk...........khrrhhrrrrrrrrrsk",
  ".kiiiiirrssskrrrkkkkkkkkkkkkhrrhrrrrrrrrrrsssk",
  ".kbbbiiiirrsskrrrrrrrrrrrrrrhrrrrrrrrrrrrrsssk",
  "..kkknbbiiirrskrrrrrrrrrrrrrrrrrrrrrrrrssssdkk",
  "......kkkbiiisssssssssssssssrrrrssssssdddddiik",
  ".........kkbiissssssssssssssssddiiiiiiiiiiibbk",
  "...........kkiiiiiiiiiiiiiiiiiiiibbbbbbbbbbbbk",
  ".............kbbbbbbbbbbbbbbbbbbkkk.......kkk",
  "..............kkkkkkkkkkkkkkkkkk",
];

const scooter = scene("avatar-santa-scooter", "Santa on a Christmas scooter", 80, 8, 800, (stamp, frame) => {
  function oval(cx: number, cy: number, rx: number, ry: number, color: string) {
    for (let y = -ry; y <= ry; y++) {
      const half = Math.round(rx * Math.sqrt(1 - (y / ry) ** 2));
      stamp(cx - half, cy + y, [color.repeat(2 * half + 1)]);
    }
  }

  // Two sets of road marks wrap at opposite ends of the frame.
  for (let i = 0; i < 2; i++) {
    const x = 4 + (frame * 5 + i * 40) % 80;
    if (x < 70) stamp(x, 71, ["bbbbbb"]);
  }
  for (const x of [11, 47]) {
    oval(x, 62, 7, 7, "k");
    oval(x, 62, 6, 6, "p");
    oval(x, 62, 4, 4, "b");
    for (let spoke = 0; spoke < 3; spoke++) {
      const angle = (spoke - frame / 8) * 2 * Math.PI / 3;
      stamp(x + Math.round(3 * Math.cos(angle)), 62 + Math.round(3 * Math.sin(angle)), ["ii"]);
    }
    oval(x, 62, 2, 2, "q");
    stamp(x - 1, 61, ["iw"]);
  }

  const bounce = [0, 0, -1, -1, 0, 0, 1, 1][frame];
  const bag = 39 + bounce;
  oval(61, bag, 16, 14, "k");
  oval(61, bag, 15, 13, "p");
  oval(60, bag - 1, 14, 12, "q");
  oval(58, bag - 3, 11, 9, "j");
  stamp(64, bag - 19, [
    ".......kkk", ".....kkyaak", "....kqtyypk", "...kqjjqpppk", "..kqjqpppppk",
    ".kooppkkkkk", "kyookk", "kooqk", ".kqqqk",
  ]);
  for (const [x, y] of [[49, -6], [56, -11], [58, -2], [69, -5], [51, 5], [66, 5]]) {
    stamp(x, bag + y, star);
  }
  // Loose ends of the orange ribbon flutter behind the sack.
  stamp(59, bag - 26, [
    ".......ooo", ".....oo...o", "....o.....oo", "..oooo.....o", ".o.o..o...o",
    "o..o..o.oo", "o..o.o.o", ".o.o.o.o", "..ooooo", "....ooo", ".....ooo", "......oo",
  ].map(row => row.replace(/o/g, "z")));
  stamp(65, bag - 15, ["oo", ".ooyy", "..oo.oooo", "...oo....ooo"]);
  stamp(68, bag - 12 + (frame % 4 < 2 ? 0 : 1), [".oo.....oo", "..oooooo"]);
  stamp(39, 52, ["kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk", "ibbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbi", "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk"]);

  stamp(32, 51, ["....kkkkkkkkkkkkkkk", "...kttttttttttttttuk", "..kuuuuuuuuuuuuuuuk", "...kkkkkkkkkkkkkkk"]);
  stamp(16, 41, ["...kkk", "..kqbk", "..kqk", ".kqk", "kqk", "kk"]);
  stamp(17, 24 + bounce, rider);
  stamp(24, 56, ["..kuukk", "kkkkkkk"]);
  stamp(3, 45, scooterBody);
});

export const christmasScenes = [hat, tree, snowflake, scooter, gift];
