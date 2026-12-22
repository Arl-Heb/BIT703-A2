// Draws the travel poster at the top of the README, and writes the six products under it.
// Run with: node scripts/readme.mjs
// Names and prices come from PRODUCT_CATALOGUE in js/custom.js, so run it again after changing those.
// GitHub doesn't run scripts in a README, so the poster is CSS animation inside a picture.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { CLIMBERS, ICONS, INK, MUSTARD, PAPER, RED, TURN, at, border, box, dot, drawLetters, ease, folds, label, lettering, line, mix, n, range, shape, specks, spring, text, torch, view } from './readme/poster.mjs';

mkdirSync('readme', { recursive: true });
const source = readFileSync('js/custom.js', 'utf8');
const SHOP = new Function(`return ${source.match(/PRODUCT_CATALOGUE = (\[[\s\S]*?\]);/)[1]}`)();

// What each product stands for in the shop
const PARTS = [
  { file: 'pack', product: 'Pack', title: 'Fill your cart', list: ['Pick a size', 'Change how many', 'Take things out', '15% GST worked out'],
    more: 'The cart adds everything up again each time you change it. See [`cart.html`](cart.html).' },
  { file: 'sleeping-bag', product: 'Sleeping', title: 'Sleep on it', list: ['Close the tab', 'Have a think', 'Come back later', 'Your cart is still there'],
    more: 'The cart is kept in your browser, so it follows you from page to page and is there next time. That part is in [`js/custom.js`](js/custom.js).' },
  { file: 'tent', product: 'Tent', title: 'Save on the big stuff', list: ['Type ADVENTURE10', '10% off your order', 'Works at every step', 'The total updates'],
    more: 'The coupon box is on the cart, shipping and payment pages.' },
  { file: 'rope', product: 'Rope', title: 'Get caught when you slip', list: ['4 digit NZ postcodes', 'No expired cards', 'Neat card numbers', 'Red means fix it'],
    more: 'Every field at the checkout says what is wrong in plain words. The checks are in [`js/custom-validation.js`](js/custom-validation.js).' },
  { file: 'shoes', product: 'Shoes', title: 'Get it fast', list: ['Free over $600', '2 to 5 working days', 'Or next day for $20', 'See how far to go'],
    more: 'Under $600, the cart shows how much more you need for free shipping. See [`shipping.html`](shipping.html).' },
  { file: 'jacket', product: 'Jacket', title: 'Handle any conditions', list: ['Phones to big screens', 'Menu folds away', 'Photos load as needed', 'Back to top button'],
    more: 'The layout is Bootstrap, with our own colours and styles on top in [`css/custom.css`](css/custom.css).' },
];

// In the same order as the climbers
const CATALOGUE = PARTS.map(({ product }) => {
  const found = SHOP.find(item => item.name.includes(product));
  if (!found) throw new Error(`No product called "${product}" in js/custom.js`);
  return found;
});

const FONT = `@font-face{font-family:'Poster';src:url(data:font/woff2;base64,${readFileSync('scripts/readme/josefin.woff2').toString('base64')}) format('woff2')}text{font-family:'Poster','Century Gothic',Futura,sans-serif;font-weight:700}`;
const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';

// ─── Animation ────────────────────────────────────────────────────────────────
// Turns "where is it at time t" into CSS keyframes, leaving out the ones a straight line would cover
const STEP = 0.04;
const KEYS = ['x', 'y', 'turn', 'wide', 'tall', 'see'];
const REST = [0, 0, 0, 1, 1, 1];
const CLOSE = [0.35, 0.35, 0.35, 0.006, 0.006, 0.03];
const css = ([x, y, turn, wide, tall, see]) => `transform:translate(${n(x)}px,${n(y)}px) rotate(${n(turn)}deg) scale(${n(wide)},${n(tall)});opacity:${n(see)}`;

function animator(length, still) {
  const rules = [];
  const moves = (where, what) => {
    const name = `m${rules.length}`;
    const pose = t => { const p = where(t); return KEYS.map((key, i) => +(p[key] ?? REST[i])); };
    const count = Math.round(length / STEP);
    const list = range(count + 1).map(i => pose(Math.min(i * STEP, length - 0.0001)));
    // Nobody sees where a hidden piece is, so it waits where it's needed next
    for (let i = count - 1; i >= 0; i--) if (list[i][5] === 0) list[i] = [...list[i + 1].slice(0, 5), 0];
    const kept = [0];
    while (kept.at(-1) < count) {
      const from = kept.at(-1);
      let to = from + 1;
      const straight = end => range(end - from - 1).every(k => list[from + 1 + k].every((v, i) => Math.abs(v - mix(list[from][i], list[end][i], (k + 1) / (end - from))) <= CLOSE[i]));
      while (to < count && straight(to + 1)) to += 1;
      kept.push(to);
    }
    if (kept.length === 2 && css(list[0]) === css(list[count])) { rules.push(''); return list[0][5] === 0 ? '' : `<g style="${css(list[0])}">${what}</g>`; }
    rules.push(`.${name}{${css(pose(still))};animation:${name} ${length}s linear infinite}@keyframes ${name}{${kept.map(i => `${n(i / count * 100)}%{${css(list[i])}}`).join('')}}`);
    return `<g class="${name}">${what}</g>`;
  };
  return { moves, styles: () => rules.filter(Boolean).join('\n') };
}
const picture = ({ w, h, title, art, styles = '', corner = 6 }) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>${title}</title>
<style>${FONT}
${styles}
${STILL}</style>
<defs><clipPath id="edge"><rect width="${w}" height="${h}" rx="${corner}"/></clipPath></defs>
<g clip-path="url(#edge)">${art}</g>
</svg>
`;

// ─── The poster ───────────────────────────────────────────────────────────────
const LENGTH = 16.8;
const FIRST = 1.5;
const NIGHTFALL = FIRST + TURN * CLIMBERS.length;
const awake = t => ease((t - 0.5) / 0.7) * (1 - ease((t - LENGTH + 0.75) / 0.7));
const dark = t => ease((t - NIGHTFALL + 0.5) / 0.9) * (1 - ease((t - LENGTH + 1.5) / 0.8));
const dusk = t => ease((t - NIGHTFALL + 3) / 2) * (1 - ease((t - NIGHTFALL) / 0.8));
const wave = (t, times, late = 0) => Math.sin(2 * Math.PI * times * t / LENGTH + late);
const left = t => LENGTH - t;
const clockFor = i => ({ wave, awake, dark, left, since: t => t - FIRST - i * TURN, turn: t => { const u = t - FIRST - i * TURN; return u >= 0 && u < TURN ? u : -1; } });

function poster(o) {
  const { w, h, margin } = o;
  const { moves, styles } = animator(LENGTH, FIRST + TURN * 2 + 1.4);
  // Comes up behind the mountain, goes down behind it, and is back where it started for the next loop
  const sun = t => {
    const [up, down, again] = [ease((t - 0.6) / 2.4), ease((t - NIGHTFALL + 2.6) / 2.6), ease((t - LENGTH + 1.3) / 1.2)];
    return { x: o.sun[0] + 40 * up * (1 - again) + 90 * down * (1 - again), y: mix(mix(o.sun[1], o.sun[1] - 90, up), o.sun[1] + 170, down) - 170 * again };
  };
  const letters = lettering(o.rows);
  const climbers = CLIMBERS.map((c, i) => { const { x, y, size } = letters[c.on]; return at(x, y, c.draw(moves, clockFor(i)), size); }).join('');
  const torches = [[0, 50, -46], [3, 104, -44]].map(([k, dx, dy], i) => { const { x, y, size } = letters[k]; return at(x + dx * size, y + dy * size, moves(t => ({ see: dark(t), turn: 14 * wave(t, 8, i) }), torch), size); }).join('');
  const [tagX, tagY, tagSize, string] = o.tag;
  const knock = t => CLIMBERS.reduce((sum, _, i) => { const u = clockFor(i).turn(t); return sum + (u >= 0 && u < 0.8 ? 12 * Math.sin(u * 14) * (1 - u / 0.8) : 0); }, 0);
  const tag = at(tagX, tagY, moves(t => ({ turn: 3 * wave(t, 5) + knock(t) }), line(string, PAPER, 3) + label(94, 132)
    + moves(t => ({ see: t < FIRST || t >= NIGHTFALL ? 1 : 0 }), text(0, 60, 'Six things to', 22, INK) + text(0, 86, 'take up a', 22, INK) + text(0, 112, 'mountain', 22, INK))
    + CATALOGUE.map(({ name, price }, i) => { const words = name.split(' '); const last = words.pop(); const lines = words[0] === 'Alpine' ? ['Alpine', 'Hiking Pack'] : [words.join(' '), last]; return moves(t => ({ see: clockFor(i).turn(t) >= 0 ? 1 : 0 }), text(0, 52, lines[0], 22, INK) + text(0, 75, lines[1], 22, INK) + text(0, 119, price, 42, RED)); }).join('')), tagSize);
  const art = view(moves, o, { sun, dusk, dark, wave, length: LENGTH, flight: [1.2, 7.4] }) + drawLetters(letters) + climbers + torches + tag
    + box(0, o.strip, w, h - o.strip, INK) + text(w / 2, o.strip + 36, 'ADVENTURE GEAR', o.gear, MUSTARD, `text-anchor="middle" letter-spacing="${o.spread}"`)
    + moves(t => ({ see: 1 - awake(t) }), folds(w, h)) + specks(w, h) + border(w, h, margin);
  return picture({ w, h, art, styles: styles(), title: `Aotearoa Adventure Gear: an old travel poster of a mountain at a lake that comes alive. Six climbers are on the big letters. ${CLIMBERS.map((c, i) => `${CATALOGUE[i].name}, ${CATALOGUE[i].price}: someone ${c.says}`).join('. ')}.` });
}

// ─── One product at a time ────────────────────────────────────────────────────
const STAND = [['A', 72, 206, 1.15], ['O', 72, 172, 1.25], ['T', 72, 198, 1.2], ['E', 60, 190, 1.2], ['RO', 26, 232, 0.92], ['A', 72, 222, 1.1]];
const FACTS = 27;
function closeUp(i) {
  const [w, h, length, start] = [560, 400, 4.2, 0.7];
  const { moves, styles } = animator(length, start + 1.6);
  const slow = (t, times, late = 0) => Math.sin(2 * Math.PI * Math.max(1, Math.round(times / 4)) * t / length + late);
  const clock = { wave: slow, awake: () => 1, dark: () => 0, left: t => length - t, since: t => t - start, turn: t => (t >= start && t < start + TURN ? t - start : -1) };
  const letters = lettering([STAND[i]]);
  const c = CLIMBERS[i];
  const p = PARTS[i];
  const [card, top] = [266, 62];
  const facts = p.list.map((words, k) => {
    const from = start + 0.25 + k * 0.25;
    return at(card + 26, top + 116 + k * 47, dot(0, 0, 12, PAPER, `stroke="${INK}" stroke-width="2.5"`) + moves(t => { const z = spring((t - from) / 0.22) || 0.01; return { wide: z, tall: z, see: t > from && t < length - 0.1 ? 1 : 0 }; }, line('M-5 0l4 5 9 -12', RED, 4.5)) + text(22, 7, words, 19, INK, ''));
  }).join('');
  let size = FACTS;
  while (p.title.length * size * 0.53 > 236) size -= 1;
  const art = view(moves, { w, h, water: 236, hill: 262, low: 352, sky: 40, band: 34, mountain: [150, 0.72], moon: [0, 0], tufts: 12 }, { sun: () => ({ x: 420, y: 60 }), dusk: () => 0, dark: () => 0, wave: slow, length }) + drawLetters(letters) + at(letters[0].x, letters[0].y, c.draw(moves, clock), letters[0].size)
    + shape(`M${card} ${top + 26}L${card + 26} ${top}H${w - 54}L${w - 28} ${top + 26}V${h - 48}H${card}z`, INK, 'opacity=".4" transform="translate(7 7)"') + shape(`M${card} ${top + 26}L${card + 26} ${top}H${w - 54}L${w - 28} ${top + 26}V${h - 48}H${card}z`, MUSTARD) + line(`M${card + 133} ${top + 16}Q${card + 120} ${top - 20} ${card + 136} ${top - 62}`, PAPER, 3.5) + dot(card + 133, top + 18, 9, INK) + dot(card + 133, top + 18, 4.5, PAPER)
    + text(card + 133, top + 66, p.title, size, RED) + line(`M${card + 16} ${top + 82}H${w - 44}`, INK, 2) + facts + specks(w, h) + border(w, h, 12);
  return picture({ w, h, art, styles: styles(), title: `${CATALOGUE[i].name}. ${p.title}: ${p.list.join('. ')}.` });
}

// Buttons: a luggage tag with the product on it
function button(i) {
  const { name, price } = CATALOGUE[i];
  const outline = 'M28 6H370Q374 6 374 10V70Q374 74 370 74H28L6 54V26z';
  let size = 23;
  while (PARTS[i].title.length * size * 0.53 > 212) size -= 1;
  const art = shape(outline, INK, 'transform="translate(3 5)"') + shape(outline, MUSTARD) + shape('M30 11H369V69H30L11 52V28z', 'none', `stroke="${INK}" stroke-width="1.8"`) + dot(24, 40, 7, INK) + dot(24, 40, 3.5, PAPER)
    + box(42, 14, 66, 52, '#8cc7bb', 'rx="4"') + shape('M42 66V52L62 34L76 48L88 38L108 56V66z', '#5f8a45') + `<svg x="42" y="14" width="66" height="52" viewBox="-33 -26 66 52">${at(0, 2, ICONS[i], 0.72)}</svg>`
    + text(120, 38, PARTS[i].title, size, RED, '') + text(120, 60, `${name}, ${price}`, 16, INK, '') + line('M348 36l8 8 8 -8', INK, 4);
  return picture({ w: 380, h: 84, art, title: `${PARTS[i].title}: ${name}, ${price}`, corner: 0 });
}

const sizes = {
  poster: { w: 1000, h: 770, margin: 22, water: 418, hill: 486, low: 660, sky: 108, band: 56, sun: [330, 240], moon: [250, 110], mountain: [480, 1.25], plane: 90, tufts: 26, rows: [['AOTEAROA', 56, 524]], tag: [856, 142, 1.08, 'M0 0Q-14 -40 -2 -132'], strip: 702, gear: 36, spread: 14 },
  'm-poster': { w: 640, h: 950, margin: 20, water: 430, hill: 500, low: 735, sky: 110, band: 58, sun: [205, 250], moon: [520, 120], mountain: [340, 1], plane: 92, tufts: 22, rows: [['AOTEA', 44, 508], ['ROA', 44, 722]], tag: [490, 742, 1, 'M0 0Q-14 -26 -4 -44'], strip: 886, gear: 34, spread: 5 },
};
for (const [name, size] of Object.entries(sizes)) writeFileSync(`readme/${name}.svg`, poster(size));
PARTS.forEach((p, i) => {
  writeFileSync(`readme/${p.file}.svg`, closeUp(i));
  writeFileSync(`readme/${p.file}-button.svg`, button(i));
});

// ─── The products in the README ───────────────────────────────────────────────
const answers = PARTS.map((p, i) => `<details>
<summary><picture><img src="./readme/${p.file}-button.svg" height="66" align="middle" alt="${CATALOGUE[i].name}, ${CATALOGUE[i].price}: ${p.title}"></picture></summary>
<br>

<picture><img src="./readme/${p.file}.svg" width="560" alt="${p.title}. ${p.list.join('. ')}."></picture>

${p.more}

</details>
`).join('\n');
const readme = readFileSync('README.md', 'utf8');
const [START, END] = ['<!-- products: written by scripts/readme.mjs -->', '<!-- end of products -->'];
if (!readme.includes(START) || !readme.includes(END)) throw new Error('README.md is missing the products markers');
writeFileSync('README.md', `${readme.split(START)[0]}${START}\n${answers}${END}${readme.split(END)[1]}`);
