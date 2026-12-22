// The travel poster in the README. Flat colours only, like an old screen print.

// ─── Drawing ──────────────────────────────────────────────────────────────────
export const n = v => +(+v).toFixed(2);
const extra = more => (more ? ` ${more}` : '');
export const shape = (d, fill, more) => `<path d="${d}" fill="${fill}"${extra(more)}/>`;
export const line = (d, colour, width, more) => shape(d, 'none', `stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${extra(more)}`);
export const dot = (x, y, r, fill, more) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${extra(more)}/>`;
const oval = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
export const box = (x, y, w, h, fill, more) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${extra(more)}/>`;
export const at = (x, y, what, size = 1) => `<g transform="translate(${n(x)} ${n(y)})${size === 1 ? '' : ` scale(${size})`}">${what}</g>`;
export const text = (x, y, words, size, fill, more = 'text-anchor="middle"') => `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}"${extra(more)}>${String(words).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
export const range = count => Array.from({ length: count }, (_, i) => i);
export const mix = (a, b, u) => a + (b - a) * u;
const clamp = u => Math.max(0, Math.min(1, u));
export const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
export const spring = u => { u = clamp(u); return 1 + 2.9 * (u - 1) ** 3 + 1.9 * (u - 1) ** 2; };

export const INK = '#17363a';
export const PAPER = '#fbf1da';
export const CREAM = '#f7e8c9';
export const MUSTARD = '#f3b13e';
export const RED = '#cf3f2b';
const ORANGE = '#e4743a';
const TEAL = '#1f5257';
const LAKE = '#4fa79f';
const FOAM = '#8fd0c0';
const SHADE = '#9dc4bf';
const TUSSOCK = '#d8a445';
const KHAKI = '#b5a04f';
const NIGHT = '#12324a';
const SKIN = ['#e2a477', '#a8683f', '#f0c19a', '#7d4a2c'];

// ─── Letters, 100 wide and 150 tall ───────────────────────────────────────────
const LETTERS = {
  A: 'M0 150L30 0H70L100 150H70L64 118H36L30 150zM41 90H59L50 44z',
  O: 'M50 -2C84 -2 102 28 102 75S84 152 50 152S-2 122 -2 75S16 -2 50 -2zM50 26C36 26 29 44 29 75S36 124 50 124S71 106 71 75S64 26 50 26z',
  T: 'M0 0H100V31H66V150H34V31H0z',
  E: 'M6 0H94V29H39V60H84V89H39V121H96V150H6z',
  R: 'M4 0H56Q97 0 97 45Q97 78 69 88L101 150H67L42 94H37V150H4zM37 27V68H52Q65 66 65 47Q65 27 52 27z',
};
const STEP = 112;
const letter = name => [10, 8, 6, 4, 2].map(q => shape(LETTERS[name], q > 8 ? INK : RED, `fill-rule="evenodd" transform="translate(${n(q * 0.9)} ${n(q * 0.8)})"`)).join('') + shape(LETTERS[name], PAPER, 'fill-rule="evenodd"');

// ─── The six products, standing on 0,0 ────────────────────────────────────────
const pack = () => shape('M-20 0Q-24 -4 -22 -50Q-20 -66 0 -66T22 -50Q24 -4 20 0z', '#2f7d55') + shape('M8 0Q12 -30 8 -65Q22 -62 22 -50Q24 -4 20 0z', INK, 'opacity=".25"')
  + shape('M-24 -50Q-20 -72 0 -72T24 -50Q0 -42 -24 -50z', '#3f9a69') + box(-14, -34, 28, 22, '#25664a', 'rx="4"') + line('M-10 -52V-6M10 -52V-6', MUSTARD, 3.4)
  + box(-28, -16, 7, 14, '#25664a', 'rx="3"') + box(21, -16, 7, 14, '#25664a', 'rx="3"') + line('M-22 6H22', MUSTARD, 8);
const sleepingBag = () => shape('M-15 20Q-17 10 0 9T15 20L12 76Q0 88 -12 76z', ORANGE) + shape('M3 9Q15 11 15 20L12 76Q8 82 3 83z', INK, 'opacity=".2"') + line('M-13 44H13M-12 60H12', MUSTARD, 3) + oval(0, 24, 10.5, 11, INK);
const tentWalls = shape('M-50 0Q-34 -56 0 -58Q34 -56 50 0z', '#2d7f86') + shape('M8 -58Q34 -54 50 0H26Q24 -36 8 -58z', INK, 'opacity=".28"');
const tentDoor = shape('M-15 0Q-10 -36 0 -40Q10 -36 15 0z', INK) + line('M-50 0Q-34 -56 0 -58Q34 -56 50 0M0 -58V-40', MUSTARD, 3);
const rope = () => line(range(3).map(i => `M-9 ${-5 - i * 5}a9 5 0 1 0 18 0a9 5 0 1 0 -18 0`).join(''), ORANGE, 3.4);
const shoe = () => shape('M-6 12h8l9 6v3h-17z', RED) + line('M-6 21h16', PAPER, 2.6);
const jacket = () => shape('M-13 -41Q0 -46 13 -41L15 -14H-15z', KHAKI) + shape('M4 -43Q11 -42 13 -41L15 -14H6z', INK, 'opacity=".25"') + line('M0 -42V-15', MUSTARD, 2) + box(-11, -28, 8, 8, '#94803a') + box(3, -28, 8, 8, '#94803a');
const hood = shape('M-12 -42Q-15 -63 0 -64T12 -42Q9 -45 8 -50Q6 -57 0 -57T-8 -50Q-9 -45 -12 -42z', KHAKI);

// Small stills of each one, for the buttons. About 60 tall, around 0,0
export const ICONS = [
  at(0, 29, pack(), 0.82), at(0, -36, sleepingBag(), 0.8), at(0, 21, tentWalls + tentDoor, 0.66), at(0, 26, rope(), 2.4),
  at(-3, -26, shape('M-6 5V13H4L2 5z', RED) + shoe() + line('M-1 13l4 1.6M2 14.5l4 1.8', PAPER, 1.4), 2.1), at(0, 38, jacket() + line('M-11 -37L-17 -20M11 -37L17 -20', KHAKI, 7.5) + hood, 1),
];

// ─── People, about 58 tall ────────────────────────────────────────────────────
const head = (skin, hat, hair = '#3a2118') => `<g transform="translate(0 -5.33) scale(.87)">${dot(0, -49, 8.6, skin)}${shape('M-9 -50q0 -9 9 -9t9 9q-4 -3 -9 -3t-9 3z', hair)}${hat ? shape('M-9.5 -51q0 -10 9.5 -10t9.5 10z', hat) + box(-10.5, -53, 21, 4, INK) + dot(0, -62, 3, PAPER) : ''}${dot(3, -47, 1.2, INK)}${dot(-3, -47, 1.2, INK)}</g>`;
const body = colour => shape('M-9 -40h18l2 22h-22z', colour) + shape('M3 -40h6l2 22h-6z', INK, 'opacity=".22"');
const leg = (d, colour = '#2b3f52') => line(d, colour, 7);
const foot = (x, y) => shape(`M${x - 4} ${y - 5}h7l5 5h-12z`, INK);
const arm = (d, colour, skin) => { const [x, y] = d.match(/(-?[\d.]+) (-?[\d.]+)$/).slice(1).map(Number); return line(d, colour, 6) + dot(x, y, 3.4, skin); };

// ─── The climbers ─────────────────────────────────────────────────────────────
// Each one is drawn on the letter they belong to. `moves(where, what)` animates a piece.
// `clock` has the time: since(t) is the seconds since their turn started, turn(t) is the same but -1 when
// it isn't their turn, left(t) is how long until the loop starts again, and wave(t, times) swings from -1 to 1.
export const TURN = 2;
const busy = (u, wait = 0.05, early = 0.25) => (u < 0 ? 0 : ease((u - wait) / 0.25) * (1 - ease((u - TURN + early) / 0.25)));

export const CLIMBERS = [
  // Hauls the pack up the A, until the pack wins
  { on: 0, says: 'hauls a pack up on a rope until it yanks them into the air',
    draw(moves, { turn }) {
      const up = t => { const u = turn(t); return u < 0 ? 0 : u < 1.25 ? ease((u - 0.1) / 1.1) * 0.8 + 0.03 * Math.sin(u * 22) : 0.8 * (1 - clamp((u - 1.25) / 0.16) ** 2); };
      const fly = t => { const u = turn(t) - 1.3; return u > 0 && u < 0.7 ? Math.sin(clamp(u / 0.65) * Math.PI) * 46 : 0; };
      const landed = t => turn(t) > 1.4 && turn(t) < 1.55;
      return moves(t => ({ x: 2, tall: (128 - up(t) * 110) / 100 }), line('M0 0V74', INK, 2.6))
        + moves(t => ({ x: 2, y: 152 - up(t) * 110, turn: 4 * Math.sin(t * 9) * busy(turn(t)), wide: landed(t) ? 1.1 : 1, tall: landed(t) ? 0.85 : 1 }), `<g transform="scale(.92)">${pack()}</g>`)
        + moves(t => ({ x: 2, y: 1, tall: 1 + fly(t) / 31 }), line('M0 0L42 -31', INK, 2.4))
        + moves(t => ({ x: 50, y: -fly(t), turn: -12 * busy(turn(t), 0.05, 0.8) - (fly(t) > 0 ? 20 : 0) }), leg('M-4 -18L-10 -4') + leg('M5 -18L9 -4') + foot(-10, 0) + foot(9, 0) + body(RED)
          + arm('M-5 -36L-14 -28', RED, SKIN[0]) + arm('M5 -36L-7 -30', RED, SKIN[0]) + head(SKIN[0], MUSTARD));
    } },
  // Sleeps through the whole thing, slung in the O
  { on: 1, says: 'sleeps in a bag slung inside the O',
    draw(moves, { turn, wave, awake }) {
      return at(50, 30, moves(t => ({ turn: (3 + 20 * busy(turn(t))) * wave(t, 14) }), line('M0 -6V14', INK, 3) + sleepingBag() + dot(0, 25, 8.4, SKIN[1]) + line('M-5 25q2 2 4 0M1 25q2 2 4 0', INK, 1.6) + dot(0, 30, 1.7, INK))
        + range(3).map(i => moves(t => { const u = ((t + i * 0.7) % 2.1) / 2.1; return { x: 22 + u * 26, y: -20 - u * 40, wide: 0.6 + u * 0.6, tall: 0.6 + u * 0.6, see: Math.sin(u * Math.PI) * awake(t) }; }, text(0, 0, 'z', 26, PAPER, `stroke="${INK}" stroke-width="5" paint-order="stroke"`))).join(''));
    } },
  // Puts a tent up on top of the T
  { on: 2, says: 'puts a tent up on top of the T',
    draw(moves, { since, left, dark }) {
      const up = t => { const u = since(t); const built = u < 0.25 ? 0.13 : u < 1.4 ? mix(0.13, 1, 1 - Math.cos((u - 0.25) * 9) * Math.exp(-(u - 0.25) * 4.2)) : 1; return mix(0.13, built, ease((left(t) - 0.1) / 0.5)); };
      return at(50, 0, moves(t => ({ tall: up(t), wide: 1.12 - 0.12 * up(t) }), tentWalls + moves(t => ({ see: 0.25 + 0.75 * dark(t) }), shape('M-46 0Q-32 -52 0 -54Q32 -52 46 0z', '#ffd36b')) + tentDoor
        + dot(0, -13, 7.5, SKIN[2]) + shape('M-8 -14q0 -8 8 -8t8 8q-8 -4 -16 0z', '#8a4a1c') + dot(-2.6, -12, 1.1, INK) + dot(2.6, -12, 1.1, INK)) + line('M-50 0L-62 6M50 0L60 6', INK, 2));
    } },
  // Climbs the E, slips, and gets there anyway
  { on: 3, says: 'climbs the E, slips, and is caught by the rope',
    draw(moves, { since, turn, left }) {
      const climb = u => (u < 0 ? 150 : u < 0.95 ? mix(150, 34, ease(u / 0.95)) : u < 1.5 ? 34 + 42 * spring((u - 0.95) / 0.3) : mix(76, 0, ease((u - 1.5) / 0.4)));
      const y = t => mix(150, climb(since(t)), ease((left(t) - 0.1) / 0.8));
      const swing = t => { const u = turn(t); return u > 0.95 && u < 1.6 ? Math.sin((u - 0.95) * 13) * 24 : u >= 0 && u < 0.95 ? 6 * Math.sin(u * 20) : 0; };
      return moves(t => ({ x: 104, tall: Math.max(0.02, (y(t) - 34) / 100) }), line('M0 0V100', ORANGE, 4)) + line('M92 0H104', ORANGE, 4) + dot(92, 0, 5, INK)
        + moves(t => ({ x: 104, y: y(t), turn: swing(t) }), leg('M-3 -18L-13 -9') + leg('M4 -18L-8 -2') + foot(-13, -5) + foot(-8, 2) + body(MUSTARD) + line('M-10 -20H10', INK, 4) + arm('M-4 -36L-15 -46', MUSTARD, SKIN[3]) + arm('M5 -36L0 -58', MUSTARD, SKIN[3]) + head(SKIN[3], TEAL))
        + at(16, -1, rope());
    } },
  // Runs along the R and jumps to the O and back
  { on: 5, says: 'runs along the tops of the letters',
    draw(moves, { turn }) {
      const where = t => {
        const u = turn(t);
        if (u < 0) return [28, 0, 1];
        const x = 28 + (u < 1 ? ease(u) : 1 - ease(u - 1)) * 130;
        return [x, x > 78 && x < 126 ? -Math.sin((x - 78) / 48 * Math.PI) * 34 : 0, u < 1 ? 1 : -1];
      };
      const run = t => (turn(t) >= 0 ? Math.sin(t * 24) : 0);
      const limbs = (x, y, size, what) => moves(t => ({ x, y, turn: size * run(t) }), what);
      const shirt = '#2d7f86';
      return moves(t => { const [x, y, way] = where(t); return { x, y, wide: way, turn: turn(t) >= 0 ? 9 * way : 0 }; }, limbs(-3, -19, 46, leg('M0 0V13', SKIN[2]) + shoe()) + limbs(3, -19, -46, leg('M0 0V13', SKIN[2]) + shoe()) + shape('M-10 -24h20l1 9h-22z', INK) + body(shirt)
          + limbs(-4, -36, -50, arm('M0 0L4 14', shirt, SKIN[2])) + limbs(4, -36, 50, arm('M0 0L4 14', shirt, SKIN[2])) + head(SKIN[2], null, '#c0632a') + shape('M-8 -51h16v-3.6h-16z', RED))
        + range(3).map(i => moves(t => { const [x, y, way] = where(t); const u = turn(t); const q = (t * 2.5 + i / 3) % 1; return { x: x - way * (16 + q * 22), y: -4 - q * 8, wide: 0.4 + q, tall: 0.4 + q, see: u > 0.1 && u < 1.85 && y > -3 ? (1 - q) * 0.9 : 0 }; }, dot(0, 0, 6, CREAM))).join('');
    } },
  // Doesn't mind having their own rain cloud
  { on: 7, says: 'gives a thumbs up under their own rain cloud',
    draw(moves, { turn, wave }) {
      const wet = t => busy(turn(t), 0.05, 0.35);
      const flash = t => { const u = turn(t); return (u > 0.85 && u < 0.95) || (u > 1.05 && u < 1.12) ? 1 : 0; };
      return at(50, 0, moves(t => ({ turn: 1.5 * wave(t, 6) }), leg('M-5 -18V-4') + leg('M5 -18V-4') + foot(-5, 0) + foot(5, 0) + jacket() + line('M-11 -37L-17 -20', KHAKI, 7.5) + dot(-17, -18, 3.4, SKIN[1])
          + moves(t => ({ x: 11, y: -37, turn: -128 * wet(t) }), line('M0 0L6 17', KHAKI, 7.5) + dot(6, 19, 3.6, SKIN[1]) + moves(t => ({ see: wet(t) }), line('M6 19L3 25', SKIN[1], 3)))
          + dot(0, -49, 8.6, SKIN[1]) + hood + dot(-3, -48, 1.2, INK) + dot(3, -48, 1.2, INK) + line('M-3 -44q3 2.5 6 0', INK, 1.5))
        + range(9).map(i => moves(t => { const q = (t * 2.2 + i * 0.37) % 1; const x = -32 + i * 8; return { x, y: -92 + q * 88, see: wet(t) > 0.6 && !(Math.abs(x) < 14 && q > 0.3) ? 1 : 0 }; }, line('M0 0L-2 9', FOAM, 3))).join('')
        + moves(t => ({ see: flash(t), y: -90 }), shape('M4 0L-8 22H0L-6 42L14 14H4L12 0z', MUSTARD))
        + moves(t => { const k = wet(t); return { x: mix(70, 0, k), y: -100, wide: k || 0.01, tall: k || 0.01, see: k > 0.02 ? 1 : 0 }; }, shape('M-40 10Q-48 -8 -28 -10Q-24 -28 -4 -22Q12 -34 24 -16Q46 -16 40 10z', INK) + shape('M-40 10Q-44 0 -30 0Q0 8 38 -2Q42 4 40 10z', '#2c5a60')));
    } },
];

// Where each letter goes, and what's drawn on it
export const lettering = rows => rows.flatMap(([word, x, y, size = 1]) => [...word].map((name, i) => ({ name, x: x + i * STEP * size, y, size })));
export const drawLetters = letters => letters.map(({ name, x, y, size }) => at(x, y, letter(name), size)).join('');

// ─── The view ─────────────────────────────────────────────────────────────────
const RIDGE = 'M-420 0L-330 -90L-290 -70L-215 -165L-170 -120L-120 -150L0 0zM420 0L340 -110L290 -85L230 -190L180 -140L60 0z';
const PEAK = 'M-330 0L-250 -92L-205 -78L-120 -212L-88 -190L-6 -336L8 -322L42 -250L66 -262L124 -152L160 -170L330 0z';
const SNOW = 'M-250 -92L-205 -78L-120 -212L-88 -190L-6 -336L-14 -282L-40 -236L-30 -206L-66 -150L-52 -120L-104 -84L-112 -112L-152 -96L-170 -60L-196 -52z';
const SHADED_SNOW = 'M-6 -336L8 -322L42 -250L66 -262L124 -152L98 -168L86 -132L62 -178L44 -140L22 -196L6 -160L-2 -214L-14 -230L-14 -282zM-120 -212L-88 -190L-104 -150L-96 -128L-118 -118L-126 -160zM160 -170L124 -152L132 -110L150 -126L168 -92L196 -128z';
const HILLS = 'M-420 0L-380 -52L-320 -34L-250 -66L-160 -26L-80 -52L10 -18L90 -48L170 -20L250 -62L320 -32L420 -58V0z';
const CLOUD = 'M-250 14Q-262 -4 -230 -8Q-216 -30 -176 -20Q-150 -46 -104 -28Q-66 -48 -28 -24Q10 -40 44 -20Q86 -32 110 -10Q160 -20 184 2Q214 0 206 14z';
const CLOUD_SHADE = 'M-250 14Q-256 6 -240 2Q-150 -8 -60 4T110 0T206 6Q212 14 206 14z';
const BANDS = { day: ['#8cc7bb', '#b5d5b2', '#dcdca6', '#f3d68d', '#f5c07a', '#f2a86f'], dusk: ['#8f4b58', '#b9544a', '#d96b45', '#e98a4e', '#f2ab5d', '#f7c873'] };

// `sun` is where it is at time t. `dusk` and `dark` go from 0 to 1 and back
export function view(moves, { w, h, water, hill, low, sky, band, mountain: [mx, stretch], moon, plane, tufts = 0 }, { sun, dusk, dark, wave, length, flight }) {
  const bands = colours => box(0, 0, w, water, colours[0]) + range(5).map(i => box(0, sky + i * band, w, Math.max(0, water - sky - i * band), colours[i + 1])).join('');
  const veil = (much, ...shapes) => moves(t => ({ see: much * dark(t) }), shapes.map(d => shape(d, NIGHT)).join(''));
  const trees = range(27).map(i => { const x = -404 + i * 31 + (i * 13) % 11; const size = 0.7 + ((i * 7) % 5) * 0.12; return `M${n(x - 9 * size)} 2L${x} ${n(2 - 44 * size)}L${n(x + 9 * size)} 2z`; }).join('');
  const planeArt = line('M-150 3H-52', PAPER, 3, 'stroke-dasharray="14 9"') + shape('M-38 0Q-34 -9 0 -10H26Q38 -8 38 0Q30 9 0 9Q-30 6 -38 0zM-38 0L-46 -18H-32L-22 -5z', RED) + shape('M-6 -2H16L4 12H-14z', MUSTARD) + shape('M8 -9h12l4 6h-16z', FOAM) + line('M-6 15H26M4 9V15M18 8V15M40 -15V15', INK, 3);
  return bands(BANDS.day) + moves(t => ({ see: dusk(t) }), bands(BANDS.dusk))
    + moves(t => ({ ...sun(t), turn: t / length * 60 }), range(18).map(i => shape(`M0 0L-26 ${-w}H26z`, PAPER, `opacity=".28" transform="rotate(${i * 20})"`)).join(''))
    + moves(t => ({ see: dark(t) }), box(0, 0, w, water, '#173a55') + range(Math.round(w / 14)).map(i => dot((i * 83.7) % w, 20 + (i * 47) % (sky + 190), 1.3 + (i % 3) * 0.7, PAPER)).join(''))
    + moves(t => ({ x: moon[0], y: moon[1] + 70 * (1 - dark(t)), see: dark(t) }), shape('M0 -26a26 26 0 1 0 22 38a22 22 0 0 1 -22 -38z', PAPER))
    + moves(sun, dot(0, 0, 62, MUSTARD) + dot(0, 0, 50, '#f8c65a'))
    + `<g transform="translate(${mx} ${water}) scale(${stretch} 1)">${shape(RIDGE, '#6fa3a0')}${shape(PEAK, TEAL)}${shape(SNOW, PAPER)}${shape(SHADED_SNOW, SHADE)}${line('M-60 -60L-20 -120M20 -60L36 -100M90 -50L104 -86M-130 -40L-104 -66', '#3d7a7b', 5)}${veil(0.55, RIDGE, PEAK)}${shape(HILLS, '#2f6b5c')}${shape(trees, '#1d4a3c')}${veil(0.4, HILLS)}</g>`
    + moves(t => ({ x: mx + (-60 + 70 * wave(t, 1, -Math.PI / 2)) * stretch, y: water - 172, wide: stretch }), shape(CLOUD, PAPER) + shape(CLOUD_SHADE, SHADE) + veil(0.5, CLOUD, CLOUD_SHADE))
    + (flight ? moves(t => { const u = (t - flight[0]) / flight[1]; return { x: mix(-60, w + 170, u), y: plane + 16 * Math.sin(t * 1.3), turn: -4 + 4 * Math.cos(t * 1.3), see: u > 0 && u < 1 ? 1 : 0 }; }, planeArt) : '')
    + box(0, water, w, hill - water + 40, LAKE) + shape(`M${mx - 120} ${water}L${mx - 10} ${water + 88}L${mx + 130} ${water}z`, PAPER, 'opacity=".32"') + range(9).map(i => moves(t => ({ x: 14 * wave(t, 3, i * 1.4) }), line(`M${(i * 173) % w - 40} ${water + 9 + i * 8}h${60 + (i * 37) % 70}`, FOAM, 4))).join('')
    + moves(t => ({ see: 0.5 * dark(t) }), box(0, water, w, hill - water + 60, NIGHT))
    + shape(`M0 ${hill + 16}Q${n(w * 0.25)} ${hill - 22} ${n(w * 0.55)} ${hill + 4}T${w} ${hill - 12}V${h}H0z`, '#5f8a45') + shape(`M0 ${hill + 60}Q${n(w * 0.3)} ${hill + 20} ${n(w * 0.6)} ${hill + 56}T${w} ${hill + 40}V${h}H0z`, '#3f7046') + shape(`M0 ${low}Q${n(w * 0.4)} ${low - 26} ${w} ${low + 6}V${h}H0z`, '#1d4a3c')
    + range(tufts).map(i => { const x = (i * 97) % w; const y = hill + 22 + (i * 61) % (low - hill + 20); return moves(t => ({ x, y, turn: 5 * wave(t, 5, x * 0.02) }), shape('M-12 0Q-14 -14 -20 -22Q-8 -14 -5 -4Q-4 -22 0 -32Q3 -20 5 -4Q9 -16 20 -22Q13 -12 12 0z', TUSSOCK)); }).join('')
    + moves(t => ({ see: 0.42 * dark(t) }), box(0, hill - 22, w, h - hill + 22, NIGHT));
}
export const torch = shape('M0 0L-64 -230Q-10 -250 40 -226z', '#ffe9a0', 'opacity=".45"') + dot(0, -3, 4, PAPER);

// ─── Paper ────────────────────────────────────────────────────────────────────
export const label = (w, h) => shape(`M${-w} 26L${-w + 26} 4H${w - 26}L${w} 26V${h}H${-w}z`, INK, 'opacity=".4" transform="translate(6 6)"') + shape(`M${-w} 26L${-w + 26} 4H${w - 26}L${w} 26V${h}H${-w}z`, MUSTARD, `stroke="${MUSTARD}" stroke-width="6" stroke-linejoin="round"`)
  + shape(`M${-w + 6} 30L${-w + 29} 11H${w - 29}L${w - 6} 30V${h - 6}H${-w + 6}z`, 'none', `stroke="${INK}" stroke-width="2"`) + dot(0, 14, 8, INK) + dot(0, 14, 4, CREAM);
export const specks = (w, h) => range(Math.round(w * h / 5000)).map(i => dot((i * 137.5) % w, (i * 89.3) % h, 0.7 + (i % 4) * 0.35, i % 3 ? PAPER : INK, `opacity="${i % 3 ? 0.4 : 0.22}"`)).join('');
export const folds = (w, h) => box(0, 0, w, h, '#d9b27c', 'opacity=".42"') + line(`M0 ${h / 2}H${w}M${w / 2} 0V${h}`, PAPER, 2.5, 'opacity=".7"') + line(`M0 ${h / 2 + 2}H${w}M${w / 2 + 2} 0V${h}`, '#5a3a1a', 1.5, 'opacity=".45"');
export const border = (w, h, m) => shape(`M0 0H${w}V${h}H0zM${m} ${m}V${h - m}H${w - m}V${m}z`, CREAM, 'fill-rule="evenodd"') + box(m, m, w - 2 * m, h - 2 * m, 'none', `stroke="${INK}" stroke-width="2.5"`);
