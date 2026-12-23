import type { IconName } from "../../iconTypes";
import { createSpriteIcon, type DrawSprite, type Sprite } from "../spriteIcon";

// k = outline, d/m/f = fabric, w/i/b = bone, a/l/s = accent, light and shadow.
const colors = {
  k: "#10101d", d: "#202035", m: "#38384f", f: "#5e617e",
  w: "#fffdf1", i: "#dde4eb", b: "#98a7c3", g: "#ffbd30", y: "#fff38a",
  x: "#fa365b", r: "#fa365b", u: "#9e163e", h: "#ff92b0", t: "#29e3b0", c: "#40daff",
  v: "#8c56ff", p: "#52319a", o: "#f67428", j: "#08777a", n: "#844327",
};

const skull = [
  "..........kkkkkkkkkkk",
  ".......kkkwwwwwwwwwwwkkk",
  ".....kkicwwwwwwwwwwwwwwwkk",
  "....kiicwwwwwwwwwwwwwwwwwwk",
  "...kiicwwwwwwwwwwwwwwwwwwwwk",
  "..kiicwwwwwwwwwwwwwwwwwwwwwk",
  "..kicwwwwwwwwwwwwwwwwwwwwwwwk",
  ".kiicwwwwwwwwwwwwwwwwwwwwwwwk",
  ".kicwwwwwwwwwwwwwwwwwwwwwwwwwk",
  ".kicwwwwwwwwwwwwwwwwwwwwwwwwwk",
  "kbicwwwwwwwiiiiiiwwwwwwwiiiiwk",
  "kbicwwwwwwikkkkkkbiwwwwikkkkik",
  "kbicwwwwwikkkkkkkkbiwwikkkkkkk",
  ".kbcwwwwwkkkkkkkkkkwwikkkkkkkk",
  ".kbiwwwwwkkkkkkkkkkwwikkkkkkkk",
  ".kbiwwwwikkkkkkkkkkwwikkkkkkkk",
  "..kbiwwwikkkkkkkkkiwwwikkkkkkk",
  "..kbiwwwwikkkkkkkiwwkwwikkkkik",
  "...kbciwwwiiiiiiiwwkkkwwiiiiik",
  "....kbciwwwwwwwwwwkkkkiwwwwwk",
  ".....kbbciiiiwwwwwkkikkiwwwik",
  "......kkbbbiwwwwwwwwwwwwwwik",
  "........kkbikwwwwwwwwwwwwik",
  "..........kikwwkwwkwwkwwkwk",
  "..........kikwwkwwkwwkwwkwk",
  "..........kbikkkkkkkkkkkkik",
  "...........kiwwkiwkwwkwwkik",
  "............kbiwwwwwwwwwik",
  ".............kkbbiiiiibkk",
  "...............kkkkkkkk",
];

const jacket = [
  "...........kkkkkkkkkkkkkkkkkkkk",
  ".........kkffmmmmdkkkkkkkkkdmffkk",
  ".......kkfmmmmmmdkkibibbkkkddmmmfkk",
  "......kfmmmmmdddkkiibibbkkkdddmmmmfk",
  ".....kmmmmmddddkkkbiiiiikkkkdddmmmmmk",
  "....kmmmmmddkkkkkkkbbibbkkkkkkddmmmmmk",
  "...kmmdddkkfmmdkkkkkiiibbkkmffkkddmmmmk",
  "..kmmdkkkdmfmmdkkkkiibikkkdmffmdkkkddmk",
  ".kmmkkddkddmmmmdkkkbbibkkdmmmmdkkddkkdmk",
  ".kmmdddkkkddmmmmdkkkkikkdmmmmdkkkdddkkdk",
  "kmmdddkdddkkddmmmdkkkkkdmmmdkkdddkdddmmdk",
  "kmdddkddddddkkddmmdkkkdmmdkkddddddkdddmdk",
  "kmdddkddddddddkkddmdkdmdkkddddddddkdddmdk",
  "kddddkddddddddddkkddkddkddddddddddkdddddk",
  "kddddkddddddddddddkkkkkdddddddddddkdddddk",
  "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
];

const hood = [
  "...............kkkkkkkkkkkk",
  "............kkkfffmmmmmddddkkk",
  "..........kkffmmmmmmmmmmddddddkk",
  "........kkffmmmmmmmmmmmdddddddddk",
  ".......kfmmmmmmmmmmddddddkkkkkkkkk",
  "......kfmmmmmmmmddddkkkkkkkkkkkkkkk",
  ".....kfmmmmmmmddddkkkkkkkkkkkkkkkkk",
  "....kfmmmmmmmdddkkkkkkkkkkkkkkkkkkkk",
  "....kmmmmmmmdddkkkkkkkkkkkkkkkkkkkkk",
  "...kfmmmmmmdddkkkkkkkkkkkkkkkkkkkkkk",
  "...kmmmmmmdddkkkkkkkkkkkkkkkkkkkkkkkk",
  "..kfmmmmmdddkkkkkkkkkkkkkkkkkkkkkkkkk",
  ...Array<string>(9).fill("..kmmmmmmdddkkkkkkkkkkkkkkkkkkkkkkkkk"),
  ".kfmmmmmmmdddkkkkkkkkkkkkkkkkkkkkkkkk",
  ".kmmmmmmmmmdddkkkkkkkkkkkkkkkkkkkkkkk",
  "kmmmmmmmmmmdddkkkkkkkkkkkkkkkkkkkkkkk",
  "kmmmmdmmmmmmdddkkkkkkkkkkkkkkkkkkkkkk",
  ".kmmdddmmmmmmdddkkkkkkkkkkkkkkkkkkkkk",
  ".kmmddddmmmmmmdddkkkkkkkkkkkkkkkkkkk",
  "..kddkkddmmmmmmdddkkkkkkkkkkkkkkkkkk",
  "...kkddkkddmmmmmdddkkkkkkkkkkkkkkkk",
  "..kmmmdddkkddmmmmdddkkkkkkkkkkkkkkk",
  ".kmmmmmmdddkkddmmmdddkkkkkkkkkkkkk",
  "kmmmmmdddddddkkddmmddkkkkkkkkkkkk",
  ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
];

const star = ["..a..", "..l..", "alwla", "..l..", "..a.."];

function glint(draw: Sprite, x: number, y: number, phase: number) {
  if (phase === 0) draw(x - 2, y - 2, star);
  if (phase === 1 || phase === 7) draw(x - 1, y - 1, [".l.", "lwl", ".l."]);
}

// The same fabric shades are used for hood folds and jacket seams.
const fabrics: Partial<Record<IconName, Partial<typeof colors>>> = {
  "avatar-skull-regal": { d: "#411a77", m: "#803dc0", f: "#bf78ff" },
  "avatar-skull-tide": { d: "#17395c", m: "#275a85", f: "#f8b648" },
  "avatar-skull-bloom": { d: "#39132c", m: "#803755", f: "#db4386" },
  "avatar-skull-glitch": { d: "#0d2426", m: "#16464d", f: "#699197" },
  "avatar-skull-blaze": { d: "#311c28", m: "#842633", f: "#ff5828" },
  "avatar-skull-luna": { d: "#301951", m: "#572d8c", f: "#875ad0" },
  "avatar-skull-cosmo": { d: "#7a95b6", m: "#ccdfec", f: "#faffff" },
  "avatar-skull-candy": { d: "#bf368c", m: "#ff9bd3", f: "#ffe4ef" },
  "avatar-skull-dust": { d: "#6e3626", m: "#bd6b2e", f: "#f7c060" },
};

function portrait(id: IconName, label: string, accent: readonly [string, string, string],
  style: DrawSprite, behind?: DrawSprite, ms = 1600) {
  const [a, l, s] = accent;
  return createSpriteIcon({
    id, label, grid: 48, count: 8, ms, category: "Skull Crew",
    palette: { ...colors, ...fabrics[id], a, l, s }, ink: "kdmsupjnx",
  }, (stamp, frame) => {
    const lift = [0, 0, -1, -1, -1, 0, 0, 0][frame];
    const draw: Sprite = (x, y, rows) => stamp(x, y + lift, rows);
    behind?.(draw, frame);
    stamp(3, 32, jacket);
    stamp(8, 41, ["f.............................f", "f.............................f", "b.............................b"]);
    draw(10, 8, skull);
    style(draw, frame);
  });
}

const cyan = ["#04c8f4", "#95faff", "#0670bb"] as const;

function hoodBack(draw: Sprite) {
  draw(5, 5, hood);
}

function hoodEdge(draw: Sprite) {
  draw(10, 13, [
    ".....mdk", "....mdk", "....mdk", "...mddk", "...mddk", "..mmddk",
    "..mmddk", "..mmddk", ".mmmddk", ".mmmddk", "mmmmddk", "mmmmddk",
    "mmmmmddk", "mmmmmddk", "mmmmmddk", "mmmmmmddk", "mmmmmmddk",
    "dmmmmmddk", "ddmmmmmddk", "dddmmmmddk", ".dddmmmddk", "..dddmmmddk",
    "...dddmmddk", "....dddmdddk", ".....ddddddk", "......kddddk", ".......kkdddk", ".........kkdk",
  ]);
  draw(19, 40, ["kik........kik", "kik........kik", "kwk........kwk", "kwk........kwk", "kbk........kbk", ".k..........k"]);
}

const rift = portrait("avatar-skull-rift", "Rift, hooded skeleton with round sunglasses", cyan, (draw, frame) => {
  hoodEdge(draw);
  draw(15, 18, [
    ".....kkkkkkkk.....kkkkkk",
    "....kklaaaaakk...klaaaaakk",
    "..kkklaaaaaaakk.klaaaaaaakk",
    "kkkklwaaaaaaaakkklaaaaaaaak",
    "kk.klaaaaaaaaakkklaaaaaaaak",
    "...kaaaaaaaaaak.kaaaaaaaaak",
    "...kaaaaaaaaaak.kaaaaaaaask",
    "...ksaaaaaaaask.kkaaaaaaskk",
    "....ksaaaaaask...ksaaaassk",
    ".....kssssssk.....ksssssk",
    "......kkkkkk.......kkkkk",
  ]);
  if (frame < 5) {
    draw(20 + frame, 21, ["..w", ".l.", "l.."]);
    draw(34 + frame, 21, [".w", "l."]);
  }
  glint(draw, 39, 20, frame);
}, hoodBack, 1900);

const vex = portrait("avatar-skull-vex", "Vex, punk skeleton with lightning tattoo and bubblegum", ["#ff3893", "#ffafd8", "#ab1663"], (draw, frame) => {
  draw(5, 3, [
    "...............kk..kk",
    "............kk.kak.kak...kk",
    "........k...kakkalkkalakkak",
    "......kkak..klaklallalalalaak",
    "......kaakkakaaaaaalaaaaaskk",
    "..kk..kalaaaaaaaasssssssk",
    "..kakkkaaaaaassskkkkkkkk",
    "...kaalaaaasskk",
    "kk..kaaaassk",
    "kakkkaasskk",
    ".klaaassk",
    "..kaassk",
    ".kaassk",
    "kasssk",
    ".kkkk",
  ]);
  draw(14, 14, ["...kkk", "..kkk", ".kkk", "kkkkkk", "...kk", "..kk", ".kk", ".k"]);
  draw(21, 21, ["aa..aa.........aa", ".aaaa.........aa", "..aa.........aa", ".aaaa.......aa", "aa..aa"]);
  draw(9, 25, ["kkgkk", "kg.gk", "kg.gk", "kgggk", ".kkk."]);
  draw(15, 24, [".k.", "kkk", ".k."]);
  draw(6, 32, ["....i....i", "....bi..ib", ".w..bikkiik", ".ib.kkkkkk", "..ikmffmmk", "..kkmmmdkk", "....kkdddk", "......kkkk"]);
  const gum = [3, 4, 5, 6, 6, 5, 4, 3][frame];
  for (let y = -gum; y <= gum; y++) {
    const width = Math.round(Math.sqrt(gum * gum - y * y));
    draw(39 - width, 33 + y, ["s" + "a".repeat(width * 2) + "s"]);
  }
  draw(39 - gum + 1, 33 - gum + 1, ["..ll", ".lw.", ".l.."]);
});

const crown = portrait("avatar-skull-regal", "Regal, skeleton king with a diamond tattoo", ["#ffbd22", "#fff8a3", "#aa521f"], (draw, frame) => {
  draw(10, 2, [
    "...............k",
    "..kk..........klk..........kk",
    "..klk....k....kak....k....klk",
    "...klk..klk..klaak..klk..klk",
    "...klakkklakklaaalkkkalkkalk",
    "....klalaaaaaarhraaaaaalalaak",
    "....kaaaaaaaarkhrkaaaaaaaaak",
    ".....ksaaasssrrrsssssaaaask",
    ".....kkkkkkkkkkkkkkkkkkkkkk",
    ".....klllaglllaglllaglllaak",
    "......kasssssssssssssssssk",
    ".......kkkkkkkkkkkkkkkkkk",
  ]);
  draw(27, 15, ["..k..", ".krk.", "krwrk", ".krk.", "..k.."]);
  draw(19, 19, [".kaaaaaak", "ka.....lak", "a...a....a", "a..ala...a", "a...a....a", "a........a", "ka......ak", ".kaaaaaak", ".g", "g", "g", ".g", "..g", "..g", ".g", "g"]);
  draw(35, 21, ["..l", ".lal", "..l"]);
  draw(8, 31, [".kkk", "kwiikk", "kwwwwikk", ".kiwwwwik", "kwiwwwiik", ".kwiwiiikk", "..kiiiikvpk", ".kkkbikvvvpk", "kvvvkkvvvpkk", "kvvvvpvvpk", "kvvvvpppk"]);
  draw(29, 31, ["gg.gg", "gy.gy"]);
  draw(14, 40, ["ga............ag", ".ga..........ag", "..ga........ag", "...ga..kk..ag", "....ggkrrkgg", "......khrk", ".......kk"]);
  glint(draw, 27, 7, frame);
  glint(draw, 20, 21, (frame + 4) % 8);
});

const sonar = portrait("avatar-skull-sonar", "Sonar, skeleton DJ with cat headphones and equalizer", ["#aa73ff", "#f5baff", "#6430d5"], (draw, frame) => {
  draw(10, 5, [
    "kk........kkkkkkkkkkk........kk",
    "klkk...kkkaaaaaaaaaaakkk...kklk",
    "kalkkkkalllllllllllllllakkkklak",
    "karkkaasssssssssssssssssaakkrak",
    "karrksskkkkkkkkkkkkkkkkksskrrak",
    "ksrkkk...................kkkrsk",
    ".kskk.....................kksk",
    ".kkk.......................kkk",
    ".kk.........................kk",
  ]);
  draw(15, 18, ["kkkkkkkkkkkkkkkkkkkkkkkkkk", "kalllllllllllllllllllllllak", "kakkkkkkkkkkkkkkkkkkkkkkkak", ...Array<string>(6).fill("kskdddddddddddddddddddddkak"), ".ksssssssssssssssssssssssk", "..kkkkkkkkkkkkkkkkkkkkkkk"]);
  for (let i = 0; i < 7; i++) {
    const height = [1, 3, 4, 2, 5, 4, 3, 2][(i + frame) % 8];
    draw(19 + 3 * i, 26 - height, Array<string>(height).fill(i % 2 ? "rr" : "cc"));
  }
  draw(7, 15, [
    "..kkkkkk", ".klasssk", "klaakkssk", "kaakkaksk", "kakkcckssk", "kakccckssk",
    "kakccckssk", "kakkcckssk", "kaakkaksk", "ksaaakkak", ".ksssssak", "..kkkkkk",
  ]);
  draw(10, 31, ["..kkkkkk", ".kssssssk", "kallaasssk", "kaaaaassssk", ".kkkkkaassk", ".....kkkkkk"]);
  draw(24, 13, ["..k...k", ".k.k.k.k", "k...k...k"]);
  draw(17, 39, ["aa.............aa", ".aa...........aa", "..aa.........aa", "...aa...c...aa", "....a..ccc..a", "......ccccc", "........c"]);
}, undefined, 1000);

const tide = portrait("avatar-skull-tide", "Tide, pirate skeleton with an anchor tattoo and parrot", ["#ff4256", "#ff9874", "#aa1234"], (draw, frame) => {
  draw(6, 6, [
    ".............kkkkkkkkkk",
    "..........kkkaaaaaaaaaskk",
    "........kkallaaaaaaaaaasskk",
    "......kkallaaaaaaaaaaaaaassk",
    ".....kallaaaaaaaaaaaaaaaasssk",
    ".....klaaaaaaaassssssssaaaaask",
    "....klaaaasssssaaaaaaaaassssssk",
    "....kaasssaawwawwaawwaawwaaassk",
    "....kassaawwaaaaaaaaaaaaaaaassk",
    "..kkkaskkkkkkkkkkkkkkkkkkkkkkkk",
    ".klaakkskk",
    ".kaskakssk",
    "..kkkakk",
    ".kskkak",
    "kask.ak",
    "klsk.kask",
    "kkk...kkk",
  ]);
  draw(15, 17, [".k.", "kik", ".k.", "kkk", ".k.", "kkk"]);
  draw(18, 16, ["...............kk", ".............kkk", "...........kkk", "..kkkkkkkkkk", ".kmmdddddddk", "kkmddffddddk", "kmdfffdddddk", "kddddddddddk", ".kddddddddk", "..kddddddk", "...kkkkkk"]);
  if (frame !== 4) draw(35, 21, ["gg", "yy", "gg"]);
  draw(12, 25, [".ggg.", "gy..g", "g...g", ".ggg."]);
  draw(24, 31, ["gg", "gy"]);
  draw(2, 23 + (frame % 4 === 2 ? -1 : 0), [
    "...k.k", "..krkrkk", ".krhrrrwk", ".krrrwkwkk", ".krrriwwkgk", "..krrrkkkgk", ".ktrrraakk",
    ".kcttrrrk", "kvcctrrrk", "kvvctrrsk", "kkvvtrsk", ".kkkkkk", "..kgggk", "..kckk",
    ".kvk", ".kk",
  ]);
  draw(14, 38, ["a.................a", "sa...............as", ".ssa...........ass", "...saaaaaaaassss", ".....sssssss"]);
});

const bloom = portrait("avatar-skull-bloom", "Bloom, floral skeleton with rose and heart tattoos", ["#f9337b", "#ffaccd", "#a81b60"], (draw, frame) => {
  draw(7, 5, [
    ".............t.......t",
    ".......t.....tj....jt.....tt",
    ".......jt...jttjjjttj....tjj",
    ".t....jttjjjjjjjjjjjjjjjttj",
    ".ttjjjjjjjjjjj......jjjjjjjtt",
    "..jjjjj................jjjjj",
    "ttjjj....................jjtt",
    ".tjj......................jj",
  ]);
  for (const [x, y, color, shade] of [[7, 12, "g", "o"], [12, 7, "a", "s"], [19, 4, "v", "p"],
    [26, 5, "r", "u"], [33, 9, "g", "o"]] as const) {
    const rose = ["..kkkk..", ".kallaak", "kalassak", "kaasyask", "ksaasask", ".ksassk.", "..kkkk.."];
    draw(x, y, rose.map(row => row.replace(/a/g, color).replace(/s/g, shade)));
  }
  draw(26, 14, ["kk.kk", "krrrk", ".krk.", "..k.."]);
  draw(18, 18, [".a.a.a.a.a.......a.a.a", "a.........a.....a.....a", "...............a", "a..........a", "...............a", "a..........a", "...............a", "a.........a.....a.....a", ".a.a.a.a.a.......a.a.a"]);
  for (const x of [21, 34]) {
    draw(x, 21, frame % 4 === 2 ? [".c.", "cwc", ".c."] : [".t.t", "tytyt", ".tyt", "..t"]);
  }
  draw(14, 24, [".uuu", "urar", ".uuk", "...kk"]);
  draw(21, 31, ["u.u.u.u.u.u.u.u", ".rrrrrrrrrrrrr.", "u.u.u.u.u.u.u.u"]);
  draw(8, 32, ["...ttt", ".ttjj....tt", "tjj.....ttj", "......tjj", "...ttjj", ".ttjj"]);
  draw(11, 31, ["..kkk", ".kaahkk", "kahrrahk", "karsurahk", "kaarhrask", ".ksaassk", "..kkssk", "....kk"]);
  draw(19, 39, ["g............g", ".g..........g", "..g........g", "...gg....gg", ".....raar", "......rr"]);
  glint(draw, 37, 11, frame);
});

const glitch = portrait("avatar-skull-glitch", "Glitch, cyber ninja skeleton with barcode tattoo", ["#73ff54", "#dfff9a", "#17875a"], (draw, frame) => {
  draw(10, 13, [
    "....kk.k.kk.k", "...kk.k.kk.k", "..kk.k.kk.k", ".kk.k.kk.k",
  ]);
  draw(7, 18, [
    ".kkkkkkk", "kmffmdmkk", "kmmmdmddkkkkkkkkkkkkkkkkkkkkkkkkk",
    "kdkkkdmdmfffffffffmmmmmmmmmmmmmmdk", "kakakdddkdddddddddddddddddddddddk",
    "kdkkkdddmkkkkkkkkkkkkkkkkkkkkkkk", "kdddddddk", ".kkkakkk", "...kk",
  ]);
  const scan = 18 + [0, 4, 8, 12, 16, 12, 8, 4][frame];
  draw(17, 22, ["ssssssssssssssssssssss"]);
  draw(scan, 21, [".aa.", "allla", ".aa."]);
  draw(12, 26, [
    ".kkkkkkkk.........kkkkkkkkkk",
    "kffmmdmmkkkkkkkkkklmffmmmddk",
    ".kddmdmmdmmffffffammmdmdmdk",
    "..kdakammdmdmmmmasmmddmdmdk",
    "...kdakadmdmmdmasdmdkdmdmdk",
    "....kdakadmdmdasdmdkadmdmdk",
    ".....kddakdmdasdmdkakdmdmdk",
    "......kdddkdasdmdkakdmdmdk",
    ".......kkddasdmdkakdmdmdk",
    ".........kkddddkakdddkkk",
    "...........kkkkkkkkkk",
  ]);
  draw(10, 38, ["kaa...............aaa", ".ksaaa..........asss", "....ksaaaaaaaaaas", ".......kkkkkkk"]);
}, draw => {
  draw(1, 10, ["kk", "kak", ".kdk", ".kmak", "..kmdk", "...kmak", "....kmdk", ".....kmak", "......kmdk", ".......kmak", ".....kkkkmmkk", "....kaaaaakk", "....kkkkkkddk", "..........kddk", "...........kddk"]);
}, 1150);

const blaze = portrait("avatar-skull-blaze", "Blaze, flaming skeleton with black shades and stitches", ["#ff7425", "#fff58b", "#cb2521"], (draw, frame) => {
  draw(11, 8, [
    "....o.....o......o...o",
    "...gr...oog....ggo..gr",
    "..ogrooggyr...ogygoogyro",
    "..oygoyyygo..ogyyggyggooo",
    ".oyggyygggo.ogggggooororo",
    ".oggggoorroogorroorr...r",
    ".orrro....ror",
  ]);
  draw(21, 14, [".k...k", "kkkkkkk", ".k...k"]);
  draw(12, 18, [
    ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
    "kkkfmddddddddddkkkdmfmmmmmdmdkk",
    "kkkdmfkdddddddk.kkdmfmddddmdkk",
    "...kkmfkddddddk..kkdmfddddddk",
    "....kkmfkddmdkk...kkdmfddmdkk",
    ".....kkkkkkkkk.....kkkkkkkkk",
  ]);
  draw(24, 31, ["gg.gg..gg", "gy.gy..gy"]);
  draw(8, 34, [".kkkkk", "kffffmk", "kmkdddmk", "kdfkkddmk", ".kdfkkgdmk", "..kdfkkddmk", "...kdmkkddmk", "....kdmkkddmk"]);
  glint(draw, 34, 19, frame);
}, (draw, frame) => {
  const flame = ["......x", ".....xo", "....xog", ".x..xog", ".oxogyg..x", ".xoglyg.xo", "xogyllgxog", "xogylllygo", "ogyllyygo", ".ogyyggo", "..xooxo"];
  for (const [x, y, phase] of [[5, 12, 0], [10, 6, 1], [16, 3, 2], [23, 3, 3], [29, 6, 0], [34, 10, 1]]) {
    draw(x, y - [0, 1, 2, 1][(frame + phase) % 4], flame);
  }
}, 1080);

const luna = portrait("avatar-skull-luna", "Luna, witch skeleton with a crescent tattoo", ["#ba88ff", "#faf2ff", "#623394"], (draw, frame) => {
  draw(2, 2, [
    "...............kkkkkkkk",
    ".............kkallaaasskk",
    "..........kkkaasskkaaasssk",
    "........kkasddmmk..kaassssk",
    "........kkddmmkk...kmaassssk",
    "..........kkkk....kkmmaassssk",
    ".................kmmmaaasssssk",
    "................kmmmaasssssdssk",
    "...............kmmaaassssddssssk",
    "..............kmmssssssdddssssssk",
    "............kkdsssssggggddddddddsk",
    "....kkkkkkkkddmmdddgdykgddddddddddkkk",
    "..kkalllaaassssssssggggsssssssssssssskk",
    ".kaaaasssssssssssddddddddssssssaaaaaaaakk",
    "..kkkddddddkkkkkkkkkkkkkkkkkkkkkkkkdddddk",
    ".....kkkkkk........................kkkkk",
  ]);
  draw(14, 17, [".kkk", "kk..", "k...", "kk.k", ".kk."]);
  draw(20, 20, [".aaaaa.", "a.....a", "a.aaa.a", "a.a.a.a", "a...a.a", ".aaaa.."]);
  draw(34, 20, [".ggg", "gg", "g", "gg..g", ".ggg"]);
  draw(13, 26, ["gyg", "g.g", "ggg", ".g.", "gyg", ".g."]);
  draw(9, 36, ["kssaa.................aassk", ".ksaaa...............aaask", "..kssaaa..........aaasssk", "...ksssaaa......aaassssk", "....ksssaaakkkkaaassssk", ".....ksssskaggaksssssk", "......kkkkygllgykkkkk", "..........kgllgk", "...........kggk"]);
  glint(draw, 25, 9, frame);
  glint(draw, 42, 28, (frame + 5) % 8);
}, hoodBack, 2100);

const cosmo = portrait("avatar-skull-cosmo", "Cosmo, astronaut skeleton with a shooting star", ["#4ee2ff", "#dcffff", "#156097"], (draw, frame) => {
  draw(5, 3, [
    ".............kkkkkkkkkkkk",
    ".........kkkkwwwwwwwwwwwwkkkk",
    ".......kkwwwwwwiiiiiiiiiiiwwwkk",
    "......kwwwwibbbbbbbbbbbbbbbiiwwk",
    ".....kwwibbbkkkkkkkkkkkkkkkbbbiwk",
    "....kwwibkkkaaaaaaaaaaaaaaakkkbiwk",
    "...kwwbkkalll.............aaakkbiwk",
    "..kwwbkkall.................aakkbiwk",
    "..kwibkal.....................akbiwk",
    ".kwwbkal.......................akbiwk",
    ".kwibkal........................akbik",
    "kwwbkal.........................akbiwk",
    "kwwbkal..........................akbik",
    "kwwbkal..........................akbik",
    ...Array<string>(9).fill("kiibka............................akbik"),
    "kiibka...........................akbik",
    ".kibka...........................akbik",
    ".kibkka.........................akbiwk",
    ".kiibka........................akbiwk",
    "..kbibkka.....................akbiwk",
    "...kiibkka...................akbiwk",
    "....kiibkka.................akbiwk",
    ".....kiibbkk...............kkbbik",
  ]);
  draw(3, 17, [".kkkkkkk", "kwiibbbik", "kibbdddbk", "kibkaaakb", "kibkacakb", "kibkaaakb", "kibbdddbk", "kbiibbibk", ".kkkkkkk"]);
  draw(5, 31, ["kkk", "kiikk", "kiwwikk", "kibbwwikkk.....................kkk", ".kibbiiwwikkk...............kkkiik", "..kibbiiwwwwwkkkkkkkkkkkkkkkiiiik", "...kbbiiiiiwwwwwwwwwwwwwwwwiiibk", "....kddbbiiiiiiiiiiiiiiiiiiibbdk", ".....kddbbbbbbbbbbbbbbbbbbbbddk", "......kkiiiiiiiiiiiiiiiiiiiikk", "........kkkkkkkkkkkkkkkkkkkk"]);
  draw(14, 42, ["kkkkkkkkkkkkkkkkkk", "kibbkrrrrkbbklllik", "kiibkrruukbbkaaabk", "kibbkkkkkkkkkkkkbk", "kkkkkkkkkkkkkkkkkk"]);
  draw(27, 12, ["..r...", ".rrr..", "rrkrr.", ".rrr..", "..r..."]);
  draw(21, 22, ["cc...........cc", "ll...........ll"]);
  const x = 13 + frame * 4;
  draw(x - 4, 18 - frame, ["aaaal"]);
  glint(draw, x, 18 - frame, 0);
}, draw => {
  draw(7, 6, [".rr", "rhr", ".rr", ".k", ".k", ".k", ".k", ".k", ".k", ".k", ".k"]);
  draw(9, 9, Array<string>(29).fill("kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk"));
});

const candy = portrait("avatar-skull-candy", "Candy, bunny skeleton with heart shades", ["#ff83ce", "#ffe1f6", "#c33485"], (draw, frame) => {
  hoodEdge(draw);
  const ears = ["..kkkkk", ".klaaalk", "klasssak", "klarrsak", "klarrsak", "klarrsak", "klarrsak", "klasssak", ".kaaaak", "..kkkk"];
  draw(9, 2 + (frame === 3 ? 1 : 0), ears);
  draw(30, 2 + (frame === 4 ? 1 : 0), ears);
  draw(14, 17, [
    ".....kkkk...kkkk...kkk..kkk",
    "....klrrrk.krrrkk.klrrkkrrrk",
    "kkkkklhhhrrrhrrrkkklhrrrhrrrk",
    "kkaaklrhhrrhrrrkkaklrrrhrrrk",
    "....kkrrrhhrrrkk..kkrrhrrrkk",
    ".....kkrrhrrrkk....kkrrrrkk",
    "......kkrrrrkk......kkrrkk",
    ".......kkrrkk........kkkk",
    "........kkkk..........kk",
  ]);
  draw(26, 11, ["kk.kk", "krrrk", ".krk.", "..k.."]);
  draw(24, 31, ["rr.rr.rr.rr", "rh.rh.rh.rh"]);
  draw(14, 35, ["..k..k", ".kakkak", "klallaak", ".kakkak", "..k..k"]);
  glint(draw, 22, 20, frame);
  glint(draw, 38, 20, (frame + 6) % 8);
}, hoodBack);

const dust = portrait("avatar-skull-dust", "Dust, outlaw skeleton with a star tattoo", ["#ef9738", "#ffe78b", "#864126"], (draw, frame) => {
  draw(2, 3, [
    "..............kkkkkkk...kkkkkk",
    ".............klaaaaaskkklaaaask",
    "............klaaaaaaassaasaaask",
    "............klaaaaaaassssaaassk",
    "...........klaaaaaassssssaaasssk",
    "...........klaaaaassssaaaaaasssk",
    ".....kk....kaaaaassaaaaaaaaasssk",
    "...kkalkk..kkkkkkkkkkkkkkkkkkkkk.....kk",
    "..klaaaakkksdddddddgydgddddddddkk...klak",
    ".klaaassssskkkkkkkkkggkkkkkkkkkkkkskkaask",
    "..kssssssssssaaaaaaaaaaaaaaaaaaaaaaaaask",
    "...kkkkkssssssssssssssssssssssssssssskk",
    "........kkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
  ]);
  draw(13, 18, ["..k..", ".kkk.", "kkkkk", ".kkk.", "k...k"]);
  draw(19, 19, ["kkkkkkkkk....kkkkkkk", "..kkkkkkkk..kkkkkkkk", "....ggg........ggg"]);
  draw(7, 33, [
    "..kkkkkk", ".khrrssskk", ".krrrurrrrkkk", "krrurkrrrrrrrkkkkkkkkkkkkkkkkk",
    ".kkkkrurrhrrrrrrrrrrrrrrrrrruk", "...krrurrurrrrhrhrrrrrrrruuk", "..krruukkurruruhrrrrrrruukk",
    ".kruukk..kkurruurrrruukk", ".kkk.......kkurrrruuk", ".............kuuuuk", "..............kuuk", "...............kk",
  ]);
  draw(22, 39, [".gyg.", "gyyyg", ".ggg."]);
  const tilt = [0, 0, -1, -2, -2, -1, 0, 0][frame];
  for (let i = 0; i < 10; i++) draw(35 + i, 32 + Math.round(i * tilt / 9), [i > 6 ? "y" : "n"]);
  draw(43, 31 + tilt, ["ggg", "lyyy", "ggg"]);
});

export const skullCrewIcons = [
  rift, vex, crown, sonar, tide, bloom, glitch, blaze, luna, cosmo, candy, dust,
];
