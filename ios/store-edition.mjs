// What the App Store edition changes in index.html. The site keeps Mario, the Roblox world and the real cars' names;
// App Review (guideline 5.2, Intellectual Property) turns an app down for any of them, so the app's build renames them.
//
// [from, to, how many times it stands in index.html]. A line that no longer matches stops the build: look at what changed
// in the game and fix the line here.
export const RENAMES = [
  // the Roblox world
  ['btnModeRoblox', 'btnModeBlocks', 2],
  ['🧱 Роблокс', '🧱 Кубики', 1],
  ['Дуэльные, Роблокс-врата и Гоночные.', 'Дуэльные, Кубические и Гоночные.', 1],
  ["['Мир', 'Роблокс']", "['Мир', 'кубиков']", 1],
  ['Я из Мира Роблокс. Там всё из кубиков, даже герои!', 'Я из Мира кубиков. Там из них собрано всё, даже герои!', 1],
  ['Тут бьются один на один, как в играх Роблокса.', 'Тут бьются один на один, как в настоящем вестерне.', 1],
  ["'в Мир Роблокс!'", "'в Мир кубиков!'", 1],
  ['Это Мир Роблокс. Тут всё из кубиков, даже ты!', 'Это Мир кубиков. Тут из них собрано всё, даже ты!', 1],
  ["name: 'Мир Роблокс'", "name: 'Мир кубиков'", 2],
  ["to: 'В Мир Роблокс'", "to: 'В Мир кубиков'", 1],
  ['Роблокс-врата в самом конце мыса', 'Кубические врата в самом конце мыса', 1],
  ['за Роблокс-вратами.', 'за Кубическими вратами.', 1],
  ['Жёлтый, синий и зелёный, как нуб из Роблокса', 'Жёлтый, синий и зелёный, прямо из Мира кубиков', 1],
  // other people's games and cartoons
  ["name: 'Чикен Ган'", "name: 'Цыплёнок'", 1],
  ["['99 ночей', 'в лесу']", "['99 ночей', 'у костра']", 1],
  ["title: 'Супер-гриб'", "title: 'Гриб роста'", 1],
  ['КВ-44', 'МТ-44', null],
  // the cars
  ["name: 'Ferrari F40'", "name: '«Гепард»'", 1],
  ["name: 'Болид F1'", "name: 'Гоночный болид'", 1],
  ["name: 'Lamborghini Aventador'", "name: '«Оса»'", 1],
  ["name: 'Nissan GT-R'", "name: '«Самурай»'", 1],
  ['Годзилла: полный привод, цепко держит дорогу', 'Полный привод: цепко держит дорогу', 1],
  ["name: 'Chevrolet Camaro'", "name: '«Шериф»'", 1],
  ["name: 'Dodge Challenger'", "name: '«Бизон»'", 1],
  ["name: 'Toyota AE86'", "name: '«Дрифтик»'", 1],
  ["name: 'DeLorean'", "name: '«Комета»'", 1],
  ['Машина из «Назад в будущее»: на 141 км/ч держись крепче', 'Стальной кузов: на 141 км/ч держись крепче', 1],
  ["name: 'Mazda RX-7'", "name: '«Ротор»'", 1],
  ["name: 'Cybertruck'", "name: '«Гранит»'", 1],
  ['Сделаешь Ferrari синей, а Lamborghini с полосами', 'Сделаешь «Гепарда» синим, а «Осу» с полосами', 1],
];

// Files of the site the app does not carry.
export const LEFT_OUT = ['models/mario.glb'];

// Names that must not be in the finished app at all (comments are gone from it by then). The ids inside the code
// (a car's 'camaro', a world's 'roblox') are lower case, nobody sees them, and saves and the network use them.
export const FORBIDDEN = new RegExp([
  'Марио', 'Луиджи', 'Боузер', 'Йоши', 'Mario', 'Luigi', 'Bowser', 'Yoshi', 'Nintendo', 'Нинтендо',
  'Гринч', 'Grinch', 'Р[оа]бл[оа]кс', 'Roblox', 'Майнкрафт', 'Minecraft', 'Скибиди', 'Skibidi', 'Чикен', 'Chicken Gun', 'КВ-44',
  'Фортнайт', 'Fortnite', 'Соник', 'Покемон', 'Pokemon', 'Маккуин', 'McQueen', 'Шрек', 'Годзилл', 'Назад в будущее', 'Супер-гриб',
  'Ferrari', 'Феррари', 'Lamborghini', 'Ламборгини', 'Aventador', 'Nissan', 'GT-R', 'Chevrolet', 'Camaro', 'Dodge', 'Challenger', 'Toyota',
  'AE86', 'DeLorean', 'Mazda', 'RX-7', 'Cybertruck', 'Tesla', 'Porsche', 'Bugatti', 'BMW', 'Mercedes', '\\bAudi\\b', "[ «'\"`]F1[ »'\"`]", 'Формула-1',
].join('|'), 'g');

export function storeEdition(html) {
  const bad = [];
  // the parts for the site only
  const opens = (html.match(/@web-only$/gm) || []).length, ends = (html.match(/\/\/ @end$/gm) || []).length;
  if (opens !== ends) bad.push(`index.html has ${opens} "// @web-only" and ${ends} "// @end"`);
  html = html.replace(/^[ \t]*\/\/ @web-only\n[\s\S]*?^[ \t]*\/\/ @end\n/gm, '');
  for (const [from, to, n] of RENAMES) {
    const found = html.split(from).length - 1;
    if (n === null ? !found : found !== n) bad.push(`"${from}": expected ${n === null ? 'at least one' : n}, found ${found}`);
    html = html.replaceAll(from, to);
  }
  if (bad.length) throw new Error('The store edition no longer fits index.html (ios/store-edition.mjs):\n  ' + bad.join('\n  '));
  return html;
}

export function forbiddenIn(name, text) {
  return [...text.matchAll(FORBIDDEN)].map((m) => `${name}: "${m[0]}" in …${text.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, ' ')}…`);
}
