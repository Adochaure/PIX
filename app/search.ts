import { filledAliases, type IconGifGridItem } from "pix-icons-lib";

export function normalize(text: string) {
  return text.toLowerCase().replace(/[-_]+/g, " ").trim();
}

export const aliases = new Map([...filledAliases].map(([alias, name]) => [name, normalize(alias)]));

export function hasAnimation(item: IconGifGridItem) {
  return Boolean(item.motionSvg || item.motionSolidSvg || item.motionColorSvg);
}

// Distribute the registry's general-purpose Core icons across UI tasks.
const tasks: Record<string, string[]> = {
  "Navigation and menus": ["home", "menu", "more", "arrow-left", "arrow-right", "arrow-up", "arrow-down", "external-link", "map-pin"],
  "Form controls and filters": ["search", "settings", "check", "plus", "minus"],
  "Layout and windows": ["grid", "list", "close"],
  "Everyday actions": ["edit", "copy", "trash", "download", "upload", "share"],
  "Accounts and security": ["user", "avatar", "lock", "eye"],
  "Messaging": ["mail", "chat"],
  "Status and feedback": ["bell", "info", "help", "bolt"],
  "Reactions and community": ["heart", "star", "bookmark"],
  "Files and media": ["folder", "file", "image", "camera", "play", "pause"],
  "App shortcuts": ["calendar", "clock", "cart", "wallet", "sun", "moon", "code", "terminal"],
};
const coreTasks = new Map(Object.entries(tasks).flatMap(([task, ids]) => ids.map(id => [id, task] as const)));

export function interfaceSection(item: IconGifGridItem) {
  if (item.category === "Navigation") return "Navigation and menus";
  if (item.category === "Forms and filters") return "Form controls and filters";
  return coreTasks.get(item.id) ?? item.category ?? "Other";
}

const related: Record<string, string> = {
  cpp: "cplusplus c plus plus",
  csharp: "c sharp",
  express: "expressjs",
  x: "twitter",
  javascript: "js",
  typescript: "ts",
  instagram: "insta",
  home: "house homepage start residence",
  search: "find lookup magnifier magnifying glass explore discover",
  settings: "gear cog preferences options configuration configure controls",
  filter: "funnel refine controls",
  menu: "hamburger navigation sidebar",
  more: "dots ellipsis options",
  "more-vertical": "dots ellipsis options kebab",
  trash: "delete remove bin garbage waste recycle discard",
  close: "cancel dismiss exit cross remove x",
  minus: "remove subtract decrease",
  plus: "add create new increase",
  edit: "pencil pen write modify rename",
  copy: "duplicate clone clipboard",
  check: "tick done success confirm approve yes correct",
  "circle-check": "tick done success verified complete",
  "circle-x": "cancel error failed",
  "alert-triangle": "warning danger caution error",
  "alert-circle": "warning error attention",
  help: "question support faq",
  loader: "loading spinner wait busy",
  refresh: "reload sync retry update",
  "arrow-left": "back previous return",
  "arrow-right": "next forward continue",
  "arrow-up": "top upwards",
  "arrow-down": "bottom downwards",
  user: "person profile account member contact",
  avatar: "person profile account portrait",
  users: "people team group members friends community",
  "user-plus": "invite signup register add friend",
  "log-in": "login signin enter",
  "log-out": "logout signout exit",
  lock: "password private privacy secure protected",
  key: "password access authentication",
  eye: "view show visible preview visibility",
  "eye-off": "hide hidden invisible privacy",
  mail: "email envelope letter message contact",
  inbox: "email mailbox",
  chat: "message conversation bubble comment talk support",
  messages: "chat conversation comments bubbles",
  send: "submit paper plane message",
  phone: "call telephone contact dial",
  bell: "notification notifications alert reminder ringing",
  "bell-off": "mute silent notifications",
  heart: "love like favorite favourite wishlist",
  star: "favorite favourite rating review",
  bookmark: "save favorite favourite reading",
  "thumbs-up": "like approve yes",
  flame: "fire hot trending",
  image: "photo picture landscape gallery",
  camera: "photo picture capture photography",
  mic: "microphone voice record audio",
  "mic-off": "microphone mute",
  "volume-off": "mute silent sound",
  volume: "sound speaker loud",
  music: "song note audio sound",
  clock: "time watch",
  calendar: "date event schedule",
  "map-pin": "location marker place address gps destination",
  globe: "earth world internet website language",
  "planet-earth": "world globe",
  sun: "light day bright weather",
  moon: "dark night sleep",
  bolt: "lightning flash energy electricity fast",
  lightbulb: "idea inspiration light",
  cart: "shopping basket checkout ecommerce buy",
  "shopping-bag": "store shop purchase buy ecommerce",
  "credit-card": "payment pay money bank",
  wallet: "money payment cash finance",
  smartphone: "mobile phone device",
  monitor: "desktop computer screen display",
  laptop: "computer notebook",
  bot: "robot chatbot assistant",
  smile: "happy face joy",
  "emoji-smile": "happy face cheerful",
  "emoji-grin": "happy laugh smile",
  "emoji-joy": "happy laugh laughing tears lol",
  "emoji-sob": "cry crying sad tears",
  "emoji-cry": "crying sad tears",
  "emoji-angry": "mad rage",
  "emoji-heart-eyes": "love crush",
  "emoji-wow": "surprise shocked amazed",
  "avatar-pet-corgi": "dog puppy canine doggy",
  "avatar-animal-shiba": "dog puppy canine doggy",
  "avatar-pet-cat": "kitten kitty feline",
  "avatar-pet-startled-cat": "kitten kitty feline surprised",
  "avatar-animal-cat": "kitten kitty feline",
  "avatar-pet-rabbit": "bunny hare",
  "avatar-animal-rabbit": "bunny hare",
};

function indexIcon(item: IconGifGridItem) {
  const id = normalize(item.id);
  const label = normalize(item.label ?? "");
  const names = [id, label, id.replaceAll(" ", ""), aliases.get(item.id) ?? ""];
  const metadata = normalize([item.category, item.group,
    item.group === "Interface" ? interfaceSection(item) : "",
    item.category === "Pets" ? "animals" : ""].join(" ")).split(/ +/);
  const direct = names.join(" ");
  const tokens = direct.split(/ +/);
  const synonyms = (related[item.id] ?? "").split(" ");
  return { id, label, direct, tokens, synonyms, metadata, idWords: id.split(" "),
    vocabulary: [...new Set([...tokens, ...synonyms, ...metadata])].filter(Boolean) };
}

const index = new WeakMap<IconGifGridItem, ReturnType<typeof indexIcon>>();

// One insertion, deletion, substitution or adjacent transposition.
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function searchItems(items: readonly IconGifGridItem[], query: string) {
  const term = normalize(query).replace(/\s+/g, " ");
  if (!term) return items;
  const entries = items.map(item => {
    let entry = index.get(item);
    if (!entry) {
      entry = indexIcon(item);
      index.set(item, entry);
    }
    return { item, entry };
  });
  // Avoid expanding valid words like "lock" to "clock" via typo correction.
  const words = [...new Set(term.split(" "))].filter(word => !/^icons?$/.test(word)).map(word => {
    const singular = word.length > 3 ? word.replace(/ies$/, "y").replace(/([^s])s$/, "$1") : word;
    const fuzzy = word.length >= 4 && !entries.some(({ entry }) =>
      entry.vocabulary.includes(word) || entry.vocabulary.includes(singular));
    return { word, singular, fuzzy };
  });
  const hits = [];
  for (const { item, entry } of entries) {
    let score = 0;
    for (const { word, singular, fuzzy } of words) {
      if (entry.idWords.includes(word) || entry.idWords.includes(singular)) continue;
      if (entry.tokens.includes(word) || entry.tokens.includes(singular) ||
          entry.synonyms.includes(word) || entry.synonyms.includes(singular)) score += 1;
      else if (entry.tokens.some(token => token.startsWith(word)) ||
          (word.length >= 3 && entry.synonyms.some(token => token.startsWith(word)))) score += 2;
      else if (entry.direct.includes(word)) score += 3;
      else if (entry.metadata.some(token => token.startsWith(word) || token === singular)) score += 4;
      else if (fuzzy && entry.vocabulary.some(token => near(word, token))) score += 5;
      else { score = Infinity; break; }
    }
    if (entry.id === term || entry.label === term) score = -1;
    if (Number.isFinite(score)) hits.push({ item, score });
  }
  return hits.sort((a, b) => a.score - b.score).map(hit => hit.item);
}
