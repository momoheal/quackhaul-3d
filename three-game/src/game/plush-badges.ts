/** DuckOps weapon illustration badges — stylized tactical-plush side profiles.
 * Shared 144×88 viewBox across UI and Canvas HUD. Multi-stop material gradients,
 * brushed gunmetal barrels, crisp anatomical silhouettes, and subtle die-cut trim.
 */

type Swatch = readonly [hi: string, mid: string, dark: string, accHi: string, accMid: string, accDark: string];

const tint: Record<string, Swatch> = {
  slate:   ['#7c8ea0', '#4c5c6c', '#29333e', '#f5c97a', '#cf9342', '#8f5924'],
  wood:    ['#758478', '#46544b', '#27312b', '#d99a5b', '#a86934', '#6d3f1d'],
  olive:   ['#839c7c', '#4f684c', '#2b3b2c', '#e6c57a', '#ba9044', '#7b5822'],
  cobalt:  ['#6ea4be', '#3c6e8a', '#213e52', '#ffe08b', '#dea247', '#9b6423'],
  crimson: ['#e06868', '#a63644', '#5c1c28', '#ffe394', '#e3a243', '#9d5d1f'],
  violet:  ['#b78ae6', '#724ba8', '#3c255e', '#9cf2e6', '#4cc2ba', '#277278'],
  gold:    ['#f7cb6e', '#cc8d35', '#7f4c19', '#9be7dc', '#4aa8a4', '#266166'],
  frost:   ['#bfefff', '#6cbdd9', '#2f6585', '#ffffff', '#bceeff', '#6ca9c9'],
  iron:    ['#68707d', '#3a3f4a', '#1d2028', '#ff6e63', '#cc2f33', '#7a161c'],
  desert:  ['#f0c078', '#c28442', '#7c4b22', '#8ee3d5', '#429c94', '#245d5d'],
  candy:   ['#ffacc0', '#e06d8f', '#9c3b62', '#a8f6ec', '#4bc2c9', '#287285'],
  bear:    ['#f7d6a3', '#d49a60', '#8f5932', '#ffacb8', '#de6a82', '#943550'],
  carbon:  ['#6a7282', '#3f4552', '#222630', '#ffb36b', '#d97836', '#8c421c'],
  steel:   ['#c7d4dc', '#889aa6', '#4a5863', '#d99e5b', '#a66b32', '#693e1a'],
};

const INK = '#231f2b';
const p = (d: string, fill = 'url(#body)', w = 1.9) =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}"/>`;
const trim = (d: string, w = 1.7) => p(d, 'url(#trim)', w);
const steel = (d: string, w = 1.7) => p(d, 'url(#steel)', w);
const grip = (d: string, w = 1.7) => p(d, 'url(#grip)', w);
const hl = (d: string, color = '#ffffff', w = 1.5, op = .65) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" opacity="${op}"/>`;
const ln = (d: string, color = INK, w = 1.4, op = .85) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" opacity="${op}"/>`;
const rect = (x: number, y: number, w: number, h: number, rx: number, fill = 'url(#steel)', sw = 1.6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const circ = (cx: number, cy: number, r: number, fill = 'url(#trim)', sw = 1.6) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
const serrate = (x: number, y: number, n: number, h = 6, step = 3.8, col = INK) =>
  Array.from({ length: n }, (_, i) => ln(`M${x + i * step} ${y}v${h}`, col, 1.35, .62)).join('');
const rail = (x: number, y: number, w: number) =>
  rect(x, y, w, 3.6, 1.2, 'url(#grip)', 1.3) + hl(`M${x + 2} ${y + 1.2}h${w - 4}`, '#dce8f0', 1, .55);
const scope = (x: number, y: number, w: number) =>
  rect(x + 7, y + 8, 3.5, 5, 1, 'url(#grip)', 1.3) +
  rect(x + w - 13, y + 8, 3.5, 5, 1, 'url(#grip)', 1.3) +
  rect(x, y + 1.5, w, 7.5, 3, 'url(#grip)', 1.6) +
  rect(x - 3, y, 7, 10.5, 2.2, 'url(#steel)', 1.5) +
  rect(x + w - 6, y - .5, 8.5, 11.5, 2.5, 'url(#steel)', 1.5) +
  `<rect x="${x + w + .5}" y="${y + 1.2}" width="2.2" height="8" rx="1" fill="url(#lens)" stroke="none"/>` +
  hl(`M${x + 5} ${y + 3.4}h${w - 12}`, '#e8faff', 1.3, .75);
const reddot = (x: number, y: number) =>
  rect(x, y, 16, 8, 2.4, 'url(#grip)', 1.5) +
  `<rect x="${x + 12}" y="${y + 1.5}" width="2.5" height="5" rx="1" fill="url(#lens)"/>` +
  `<circle cx="${x + 8}" cy="${y + 4}" r="1.5" fill="#ff5a52"/>`;
const glint = (x: number, y: number, s = 1, col = '#fff5bd') =>
  `<path transform="translate(${x} ${y}) scale(${s})" fill="${col}" d="M0-7Q1-1 7 0Q1 1 0 7Q-1 1-7 0Q-1-1 0-7Z"/>`;

type Badge = [keyof typeof tint, string, string];

const designs: Record<string, Badge> = {
  // === 手枪 (Pistols) ===
  pistol: ['slate',
    'M30 26h74l6 4v12H92l-6 5H70l-8 25H37l7-25-11-3-3-5Z',
    steel('M31 26h73l5 4v9H31Z') +
    p('M31 39h76v5H67l-6 6H45l-12-3Z', 'url(#body)') +
    grip('M46 44h20l-7 27H38Z') +
    ln('M66 44h15l-4 10H63', INK, 1.8) +
    serrate(36, 29, 4, 7) +
    rect(72, 29, 13, 5, 1.2, '#2a3038', 1.2) +
    hl('M34 28.5h67', '#ffffff', 1.6, .7) +
    hl('M48 48l-5 19', '#9ab0c4', 1.4, .45)],

  m1911: ['steel',
    'M25 27h84l6 4v11H82l-8 6H68l-8 24H37l7-24-15-4-4-5Z',
    steel('M27 27h82l5 4v9H27Z') +
    p('M27 40h84v4H72l-6 6H45l-15-3Z', 'url(#body)') +
    trim('M45 45h19l-7 26H38Z') +
    ln('M65 44h15l-4 10H62', INK, 1.8) +
    serrate(33, 30, 5, 7) +
    rect(64, 30, 14, 5, 1.2, '#3a424a', 1.2) +
    `<path d="M47 49h12l-5 18H42Z" fill="none" stroke="#ffe1b0" stroke-width="1.2" stroke-dasharray="2.5 2.5" opacity=".7"/>` +
    hl('M30 29.5h76', '#ffffff', 1.6, .78)],

  revolver: ['wood',
    'M26 32l8-6h12l5-5h17l5 5h42l4 4v9H77l-6 9H54l-6 20q-3 5-10 3l-14-5 8-18-6-6Z',
    steel('M71 27h44l3 3v8H71Z') +
    p('M35 27h38v19H46l-11-6Z', 'url(#steel)') +
    rect(46, 28, 22, 16, 4, 'url(#body)', 1.7) +
    ln('M50 32h14M50 36h14M50 40h14', '#dce6ee', 1.4, .75) +
    trim('M34 45h17l-6 24q-3 4-9 2l-10-4Z') +
    ln('M54 45q6 13 15 0', INK, 1.8) +
    circ(42, 57, 2.5, 'url(#steel)', 1.2) +
    hl('M74 29.5h39', '#ffffff', 1.5, .75)],

  glock: ['violet',
    'M29 24h78l5 4v14H92l-6 5H70l-6 24H41l5-24H33l-4-5Z',
    p('M30 24h77l4 4v11H30Z', 'url(#body)') +
    grip('M31 39h77v6H68l-6 25H42l5-25H31Z') +
    ln('M67 45h15l-3 10H64', INK, 1.8) +
    serrate(35, 27, 4, 8, 3.6, '#e9d6ff') +
    serrate(88, 27, 3, 8, 3.6, '#e9d6ff') +
    rect(60, 27, 15, 6, 1.5, 'url(#trim)', 1.3) +
    hl('M33 26.5h72', '#fff0ff', 1.5, .75) +
    glint(95, 33, .85, '#fff4b8')],

  magnum: ['crimson',
    'M20 31l7-6h15l6-5h19l6 5h48l5 4v11H79l-7 10H54l-6 20q-3 6-10 4l-16-6 7-18-9-6Z',
    steel('M72 26h49l4 4v9H72Z') +
    p('M33 26h41v21H45l-12-6Z', 'url(#body)') +
    rect(44, 27, 26, 19, 4, 'url(#trim)', 1.7) +
    ln('M48 31h18M48 36.5h18M48 42h18', '#5e2c14', 1.6, .7) +
    trim('M32 45h18l-7 25q-3 4-9 2l-11-4Z') +
    ln('M54 47q7 14 17 0', INK, 1.8) +
    hl('M75 28.5h45', '#fff2c9', 1.7, .85) +
    glint(57, 36, .95, '#fff5c2')],

  blackstar: ['iron',
    'M26 28l7-5h76l6 5v13H84l-9 7H67l-6 24H39l5-24-13-4-5-5Z',
    p('M28 28l6-4h74l6 4v11H28Z', 'url(#body)') +
    grip('M29 39h82l-6 5H68l-6 26H40l5-26H29Z') +
    ln('M66 44h15l-4 10H63', INK, 1.8) +
    serrate(34, 28, 5, 8, 3.6, '#ff8e80') +
    rect(72, 28, 16, 5.5, 1.2, 'url(#trim)', 1.3) +
    `<path d="m51 51 2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7Z" fill="url(#trim)" stroke="${INK}" stroke-width="1.1"/>` +
    hl('M36 26.5h70', '#ffc4ba', 1.5, .75)],

  // === 冲锋枪 (SMGs) ===
  smg: ['cobalt',
    'M13 35l8-5h15l6 4h11l5-5h43l8 4h18v7h-18l-8 5h-9l4 21-10 4-9-23H66l-6 18H48l3-18H35l-14 8h-8Z',
    grip('M14 36l7-4h15l5 7-18 11h-9Z') +
    p('M42 34l6-5h52l7 4v12H42Z', 'url(#body)') +
    steel('M106 34h21v6h-21Z') +
    grip('M84 44h11l4 22-9 3-8-22Z') +
    grip('M51 44h14l-5 19H49Z') +
    rail(52, 26, 36) +
    rect(76, 35, 24, 9, 3, 'url(#grip)', 1.5) +
    hl('M48 32h48', '#d6f4ff', 1.5, .7)],

  mp9: ['carbon',
    'M22 31h28l6-5h28l6 5h22l6 4v11h-16l-3 14h-9l-2-13H67l-3 22H49V49H31l-9-5Z',
    p('M24 31h86l5 4v10H24Z', 'url(#body)') +
    grip('M50 45h16l-3 23H50Z') +
    grip('M88 45h11l-2 13h-8Z') +
    steel('M108 35h13v7h-13Z') +
    reddot(58, 20) +
    rect(74, 34, 24, 8, 2.5, 'url(#trim)', 1.4) +
    serrate(78, 36, 4, 4, 4, '#5a2b14') +
    hl('M28 33.5h76', '#ffffff', 1.4, .6)],

  frostmp9: ['frost',
    'M19 32h29l6-5h27l6 5h22l8 4v11h-16l-3 14h-10l-2-13H66l-3 22H47l2-22H29l-10-4Z',
    p('M21 32h87l6 4v10H21Z', 'url(#body)') +
    p('M48 46h17l-3 22H47Z', 'url(#steel)') +
    p('M87 46h12l-2 13h-9Z', 'url(#steel)') +
    reddot(54, 21) +
    `<path d="M58 34v10M53 36.5l10 5M63 36.5l-10 5" stroke="#ffffff" stroke-width="2.2"/>` +
    `<path d="M77 35h25v7H77Z" fill="url(#lens)" stroke="${INK}" stroke-width="1.4"/>` +
    hl('M25 34.5h78', '#ffffff', 1.6, .85) +
    glint(105, 39, .95, '#ffffff')],

  teddy: ['bear',
    'M16 32q0-9 10-9h22l6 6h25q6-11 16-4l6 6h10q15 2 15 11 0 11-15 12H84l-16-3-6 18q-3 6-11 3l-11-6 4-16H26q-10-1-10-9Z',
    p('M17 32q0-8 9-8h23l5 6h28v19H26q-9-1-9-8Z', 'url(#body)') +
    trim('M45 47h18l-5 20q-2 4-8 2l-9-5Z') +
    circ(87, 30, 8.5, 'url(#body)') + circ(107, 30, 8.5, 'url(#body)') +
    circ(87, 30, 4.5, 'url(#trim)', 1.2) + circ(107, 30, 4.5, 'url(#trim)', 1.2) +
    circ(97, 42, 16, 'url(#body)') +
    `<ellipse cx="97" cy="46.5" rx="6.5" ry="5" fill="#fff5db" stroke="${INK}" stroke-width="1.3"/>` +
    `<circle cx="91" cy="39.5" r="2.2" fill="${INK}"/><circle cx="103" cy="39.5" r="2.2" fill="${INK}"/>` +
    `<circle cx="90.3" cy="38.8" r=".8" fill="#fff"/><circle cx="102.3" cy="38.8" r=".8" fill="#fff"/>` +
    `<ellipse cx="97" cy="44.5" rx="2.4" ry="1.6" fill="${INK}"/>` +
    rect(23, 29, 22, 13, 4, 'url(#trim)', 1.5) +
    hl('M24 27h48', '#fff8e2', 1.6, .75)],

  // === 霰弹枪 (Shotguns) ===
  shotgun: ['wood',
    'M8 38q1-4 6-4h24l13-4h82q4 0 4 5v4q0 3-4 3h-16l-4 7H76l-6-3H53l-14 5-23 13q-7 3-8-3Z',
    trim('M9 39q1-4 6-4h23l13 7-12 7-23 13q-6 3-7-2Z') +
    steel('M50 31h84q3 0 3 4v4q0 2-3 2H50Z') +
    p('M48 34h30v12H48Z', 'url(#body)') +
    trim('M75 39h38l-3 9H75Z') +
    serrate(81, 41, 6, 5, 4.5, '#5e3214') +
    hl('M53 33.5h78', '#ffffff', 1.5, .75)],

  s12k: ['olive',
    'M9 34q0-4 5-4h18l10 5h7l5-6h48l9 4h20q4 0 4 5v6h-24l-5 5H86l-2 17q-1 4-6 4H66l-1-20h-8l-7 15H38l3-17h-8l-18 9q-6 2-6-3Z',
    grip('M10 35h20l13 6-12 5-18 9q-3 1-3-2Z') +
    p('M42 35l11-6h48l9 4v14H42Z', 'url(#body)') +
    steel('M106 34h24q4 0 4 4v5h-28Z') +
    grip('M66 47h19l-2 20H67Z') +
    grip('M41 46h13l-6 17H39Z') +
    rect(77, 36, 30, 10, 2.5, 'url(#trim)', 1.5) +
    serrate(82, 38, 5, 6, 4.5, '#61421a') +
    hl('M54 32h46', '#e6f7df', 1.5, .7)],

  aa12: ['cobalt',
    'M8 33l6-5h22l10 5 7-5h43l7 3h22q6 0 6 6v7q0 4-6 4H99l-6 3q3 18-13 21-15 2-19-16l-7-5-6 14H36l4-17H27l-13 6q-6 2-6-3Z',
    p('M10 34l6-5h20l10 5 7-5h43l7 3h22q5 0 5 5v6q0 4-5 4H46l-16 1-16 6q-4 1-4-3Z', 'url(#body)') +
    steel('M112 34h16v9h-16Z') +
    grip('M40 46h14l-6 17H37Z') +
    circ(78, 55, 14.5, 'url(#grip)', 1.9) +
    circ(78, 55, 9.5, 'url(#trim)', 1.5) +
    circ(78, 55, 3.8, 'url(#steel)', 1.3) +
    rect(88, 35, 24, 10, 2.5, 'url(#grip)', 1.5) +
    hl('M54 31.5h42', '#d6f7ff', 1.5, .75)],

  dusthowl: ['desert',
    'M11 41q0-6 6-7l24 1 13-6 9-3h60q8 0 8 7v7q0 5-6 5h-13l-6 5H68q-10-2-14-4l-11 5-15 13q-4 3-8-1l-9-7Z',
    trim('M12 41q0-5 6-5h21l10 6-11 10-12 10q-3 2-6-1l-8-6Z') +
    p('M42 35l12-6 9-3h60q7 0 7 6v7q0 4-5 4H54l-12-3Z', 'url(#body)') +
    steel('M112 29h17v11h-17Z') +
    trim('M73 38h36l-4 10H75Z') +
    ln('M18 45l8 5 8-6M80 43l6-3 6 3 6-3', '#e0fff8', 1.6, .85) +
    hl('M62 29.5h50', '#fff4cf', 1.6, .8)],

  // === 突击步枪 (Assault Rifles) ===
  rifle: ['slate',
    'M8 34q0-4 6-4h18l10 6h6l6-7h39l9 5h31q4 0 4 4v5h-32l-6 6H86l3 16-12 4-6-20H57l-7 16H38l4-18H29l-16 8H8Z',
    grip('M10 35l5-4h16l10 7-26 12h-5Z') +
    p('M42 35l11-6h40l9 5v14H42Z', 'url(#body)') +
    steel('M102 35h32q3 0 3 3.5v4.5h-35Z') +
    grip('M73 47h13l3 18-10 3-6-18Z') +
    grip('M42 47h14l-6 17H39Z') +
    rail(53, 26, 39) +
    rect(78, 35, 25, 11, 2.5, 'url(#grip)', 1.5) +
    serrate(82, 37, 5, 7, 4, '#95a8b8') +
    hl('M54 32h40', '#ffffff', 1.5, .7)],

  ak: ['wood',
    'M8 40l6-6 22 2 14-7h45l11 4h26q4 0 4 6v4h-28l-5 5H83q2 11 15 17l-9 9q-17-5-21-24H56l-6 14H37l4-16-27 12H8Z',
    trim('M9 40l6-5 21 2 7 6-29 14H9Z') +
    p('M43 36l7-7h45l11 4v14H43Z', 'url(#body)') +
    steel('M106 34h27q3 0 3 4.5v3.5h-30Z') +
    trim('M78 34h27l-3 12H79Z') +
    p('M69 47h14q3 12 14 18l-8 8q-15-6-20-26Z', 'url(#trim)') +
    grip('M41 47h14l-6 16H38Z') +
    hl('M52 32h42', '#e8f0e4', 1.5, .65)],

  aug: ['olive',
    'M8 36q0-6 8-6h26l8 3h8l3-10h32l4 10h12l4 4h24v6h-24l-5 4h-8l-2 14h-7l1-14H81l-8 16H52l-3-12-9 14H28l2-15H15q-7 0-7-6Z',
    // Iconic Steyr AUG bullpup body + integrated carry-handle optic + open grip guard + translucent amber rear mag
    p('M9 36q0-5 7-5h27l9 4h46l8 4v7H83l-7 15H54l-3-11H16q-7 0-7-6Z', 'url(#body)') +
    // Integrated carry-handle scope (seamless with receiver)
    p('M51 35l4-12h31l4 12h-6l-2-6H59l-2 6Z', 'url(#body)') +
    rect(53, 21, 32, 6.5, 2.5, 'url(#grip)', 1.5) +
    `<rect x="81.5" y="22.3" width="2.4" height="4" rx="1" fill="url(#lens)"/>` +
    // Long fluted barrel + flash hider
    steel('M103 36h32v5h-32Z') +
    rect(128, 35, 8, 7, 1.5, 'url(#grip)', 1.4) +
    // Translucent amber bullpup rear magazine
    trim('M29 46h12l-3 18H27Z') +
    ln('M32 51h6M31 56h6M30 61h6', '#fff2c4', 1.1, .6) +
    // Iconic AUG full-hand trigger guard cutout (dark recess inside olive loop)
    `<path d="M56 46h19l-5 10H57Z" fill="#18221e" stroke="${INK}" stroke-width="1.5"/>` +
    // Vertical folding foregrip
    grip('M88 46h8l-2 14h-6Z') +
    hl('M15 34h32M57 23h22', '#e8ffe0', 1.4, .75)],

  famas: ['carbon',
    'M9 34h22l12-16q2-3 7-3h39l15 18h14l5 5h12v7h-25l-7 6H74l-4 15H57l-1-14H43l-3 14H26l2-15-18 4Z',
    p('M10 35h94l6 4v9H10Z', 'url(#body)') +
    p('M33 35l12-18h43l14 18h-7L86 23H51l-8 12Z', 'url(#steel)') +
    steel('M106 38h28v6h-28Z') +
    grip('M29 48h13l-3 17H27Z') +
    grip('M56 48h14l-3 17H57Z') +
    rect(75, 37, 26, 9, 2, 'url(#trim)', 1.4) +
    serrate(80, 39, 4, 5, 4.5, '#6e3214') +
    hl('M50 20h36', '#ffffff', 1.4, .7)],

  qbz: ['cobalt',
    'M8 37q3-8 11-7l22 4h7l6-12h19l9 11h22l9 4h21v8h-28l-7 8H86l-11 15H52l-5-14h-6l-3 13H27l1-14H11Z',
    p('M10 37q2-7 10-6l22 3h60l8 4v10H10Z', 'url(#body)') +
    p('M48 34l6-12h19l8 12h-6l-5-7H57l-3 7Z', 'url(#steel)') +
    steel('M104 38h29v6h-29Z') +
    grip('M28 48h12l-3 18H27Z') +
    grip('M54 48h24l-9 17H53Z') +
    rect(82, 37, 21, 9, 2, 'url(#trim)', 1.4) +
    hl('M54 24.5h17', '#e6faff', 1.4, .7)],

  hk416: ['olive',
    'M10 32h21l12 4h4l6-8h48l6 5h24q4 0 4 5v4h-24l-6 7H85l2 17H73l-3-17H56l-6 16H36l5-18H31l-14 5h-7Z',
    grip('M11 33h20l10 6-24 11h-6Z') +
    p('M42 35l10-7h49l7 5v14H42Z', 'url(#body)') +
    steel('M106 34h28q3 0 3 3.5v4.5h-31Z') +
    grip('M72 47h14l1 18H74Z') +
    grip('M41 47h14l-6 17H38Z') +
    scope(50, 18, 28) +
    rect(80, 34, 26, 11, 2.5, 'url(#grip)', 1.5) +
    serrate(84, 36, 5, 7, 4, '#b8d1b0') +
    hl('M52 31h46', '#e6ffde', 1.5, .7)],

  m4legend: ['violet',
    'M8 34l10-5h16l10 6h6l6-9h29l11 5h28l11 4v9h-22l-9 5H87l5 17-13 4-8-20H58l-7 16H38l5-20-27 9H8Z',
    p('M10 35l9-5h16l10 6h6l6-9h29l11 5h27l9 4v8H42l-26 9H10Z', 'url(#body)') +
    steel('M108 34h26v8h-26Z') +
    grip('M74 47h14l4 18-10 3-8-18Z') +
    grip('M42 47h14l-6 17H39Z') +
    `<path d="M46 41q9-11 19-1t19-1t18-1" fill="none" stroke="url(#trim)" stroke-width="2.6"/>` +
    hl('M52 30h38', '#fff0ff', 1.6, .8) +
    glint(67, 29, 1, '#fff3b0') + glint(103, 39, .75, '#a8fff5')],

  // === 狙击枪 & 精确射手 (Snipers & DMRs) ===
  sniper: ['olive',
    'M7 39l9-6 22 2 17-6h31l5 5h45v7h-35l-7 5H75l-4 12H59l-1-11-12 1-27 14H8Z',
    p('M9 40l8-6 21 2 17-6h31l5 5h12v9H52l-13 4-22 13H9Z', 'url(#body)') +
    steel('M94 34h42v6H94Z') +
    scope(46, 17, 42) +
    grip('M59 45h14l-2 12H60Z') +
    hl('M52 33h38', '#e6f5de', 1.5, .7)],

  awmlegend: ['crimson',
    'M6 41q3-7 11-7h21l11-4h34l11 3h36l7 3v6H97l-11 6h-9l-4 14H61l-3-13H44L20 63H8Z',
    p('M8 41q3-6 10-6h21l11-4h34l12 3h10v10H46L20 61H8Z', 'url(#body)') +
    steel('M98 34h39v7H98Z') +
    scope(44, 16, 44) +
    grip('M60 47h14l-3 14H61Z') +
    `<path d="M40 42q11-11 22-2t23-2" fill="none" stroke="url(#trim)" stroke-width="2.8"/>` +
    hl('M50 33.5h42', '#fff0b8', 1.5, .8) +
    glint(29, 46, .95, '#fff4b8')],

  dmr: ['wood',
    'M8 38l9-4h24l12-5h31l9 5h41v8H99l-8 5H81l6 16-11 4-11-19H54l-8 15H35l4-16-21 10H8Z',
    trim('M10 39l8-4h19l-5 12-22 9H10Z') +
    p('M39 36l14-7h31l9 5v11H39Z', 'url(#body)') +
    steel('M93 34h41v7H93Z') +
    scope(44, 18, 34) +
    trim('M76 35h22v9H76Z') +
    grip('M69 45h12l5 17-9 3-8-18Z') +
    grip('M39 46h13l-7 16H36Z') +
    hl('M54 32h32', '#fff4d4', 1.4, .7)],

  mini14: ['wood',
    'M8 41q0-4 6-4h20l20-6h29l7 4h46v6h-27l-12 5H80l-2 12H66l-2-10H50l-22 9-16 5q-4 0-4-4Z',
    trim('M9 41q0-3 6-3h21l18-5h46l-7 11H50l-22 9-15 5q-4 0-4-4Z') +
    steel('M53 31h34l6 4h43v5H92l-6-4H53Z') +
    grip('M66 44h13l-2 13H67Z') +
    hl('M56 33.5h30', '#ffffff', 1.4, .75)],

  sr25: ['slate',
    'M7 31h23l11 4 11-6h41l10 5h33v7h-28l-8 6H84l-3 15H67l-1-14H55l-7 15H37l4-17H30l-15 7H7Z',
    grip('M9 33h21l10 6-24 12H9Z') +
    p('M40 35l12-6h41l10 5v12H40Z', 'url(#body)') +
    steel('M102 34h34v6h-34Z') +
    scope(45, 16, 42) +
    rect(82, 34, 24, 11, 2, 'url(#grip)', 1.5) +
    grip('M67 46h15l-2 15H68Z') +
    grip('M40 46h13l-6 16H38Z') +
    hl('M52 32h40', '#e0f0ff', 1.4, .7)],

  barrett: ['olive',
    'M6 34h32l7-4h48l6 5h23l4-4h12v14h-12l-4-4H96l-7 5H82l-2 16H64l-2-16H51l-5 15H35l3-15H24L11 51H6Z',
    // Clean iconic Barrett M82: heavy rectangular receiver, long fluted barrel, arrowhead brake, sleek folded bipod inside outline
    p('M8 35h30l7-4h48l6 5v10H40l-16 2-16 3Z', 'url(#body)') +
    grip('M8 35h13v15H8Z') +
    rail(46, 28, 44) +
    scope(46, 15, 42) +
    // Long heavy fluted barrel + iconic twin-baffle arrowhead muzzle brake
    steel('M99 35h24v7H99Z') +
    hl('M101 37.5h20', '#ffffff', 1.2, .75) +
    steel('M121 31h16v14h-16Z') +
    ln('M125 34v8M130 34v8M134 34v8', INK, 1.6, .85) +
    // Heavy box mag & angled pistol grip
    grip('M63 46h18l-2 16H65Z') +
    ln('M68 50v8M75 50v8', '#8aa094', 1.2, .55) +
    grip('M38 46h12l-5 16H36Z') +
    // Folded tactical bipod tucked cleanly along underside of handguard (no ugly sticking-out wires)
    rect(82, 43, 18, 4.5, 2, 'url(#steel)', 1.4) +
    hl('M48 33h43', '#e8ffe0', 1.5, .72)],

  sphinxshot: ['gold',
    'M10 42l12-6h26l14-6h36l7-14q2-4 7-3l4 3-7 20 26 4-26 4 7 20-4 3q-5 1-7-3l-7-14H72l-6 12H52l-4-12-28 11H10Z',
    // Ornate golden Egyptian recurve crossbow with swept bow limbs, taut glowing string, and loaded golden bolt
    p('M11 42l11-5h27l13-6h37v15H52l-30 11H11Z', 'url(#body)') +
    trim('M12 43l10-4h20l6 7-26 10H12Z') +
    // Taut glowing bowstring from limb tips back to latch
    ln('M108 16L68 38L108 61', '#fff3c4', 1.6, .85) +
    // Swept recurve golden bow limbs (upper & lower)
    p('M96 32l10-16q3-4 8-2l2 3-9 19Z', 'url(#body)') +
    p('M96 46l10 16q3 4 8 2l2-3-9-19Z', 'url(#body)') +
    // Loaded gleaming crossbow bolt on top rail
    steel('M56 37h74v4H56Z') +
    p('M121 34l14 5-14 5 3-5Z', 'url(#trim)', 1.5) +
    // Turquoise-gold sun jewel emblem on the bridge
    circ(70, 41, 8.5, 'url(#trim)', 1.7) +
    circ(70, 41, 4.8, 'url(#lens)', 1.2) +
    glint(70, 41, .85, '#ffffff') +
    grip('M51 47h15l-5 12H52Z') +
    hl('M62 34h34', '#fff5cc', 1.4, .8)],

  // === 机枪 (LMGs) ===
  lmg: ['olive',
    'M8 35l7-5h20l10 6 9-9h42l10 7h30v10h-31l-11 4v17q0 5-5 5H65l-5-21h-8l-6 15H35l2-17h-8L13 56H8Z',
    grip('M10 36l7-4h18l9 7-26 15H10Z') +
    p('M44 35l10-8h42l10 7v12H44Z', 'url(#body)') +
    steel('M106 34h30v8h-30Z') +
    rect(62, 44, 31, 24, 4, 'url(#trim)', 1.8) +
    `<rect x="67" y="49" width="21" height="14" rx="2" fill="none" stroke="#fff2cc" stroke-width="1.3" stroke-dasharray="3 2.5"/>` +
    grip('M38 47h13l-6 16H36Z') +
    hl('M54 30h42', '#e8ffe0', 1.5, .7)],

  minigun: ['gold',
    'M8 34h25l7-8h31l10 6h44l5-5h6v26H89l-10 8H64l-5 9H39l-5-16H14q-6 0-6-5Z',
    grip('M10 36h24v15H14q-4 0-4-4Z') +
    p('M35 30h38l8 6v17l-9 7H40Z', 'url(#body)') +
    steel('M81 33h48v4H81ZM81 40h48v4H81ZM81 47h48v4H81Z') +
    rect(98, 29, 8, 25, 2, 'url(#trim)', 1.6) +
    rect(123, 29, 10, 25, 2, 'url(#grip)', 1.6) +
    circ(57, 45, 9.5, 'url(#steel)', 1.6) +
    circ(57, 45, 4, 'url(#trim)', 1.2) +
    hl('M83 34.5h40', '#ffffff', 1.3, .8)],

  ironbreaker: ['iron',
    'M7 29h28l10 5 9-7h40l10 6h21v-5h12v18h-32l-9 3H83l-5 16H60l-2-15h-9l-7 13H31l3-14H23l-10 5H7Z',
    p('M9 32h26l10 5 9-8h40l10 6v13H42l-18 2-15 4Z', 'url(#body)') +
    steel('M104 33h22v10h-22Z') +
    p('M123 28h14v18h-14Z', 'url(#grip)') +
    scope(45, 15, 42) +
    grip('M60 47h22l-3 17H61Z') +
    circ(70, 42, 9.5, 'url(#trim)', 1.6) +
    glint(70, 42, 1.15, '#fff0c4') +
    hl('M54 31h38', '#ffb0a8', 1.5, .7)],

  // === 发射器 (Launchers) ===
  m79: ['wood',
    'M12 43l12-8h18l13-6h63q6 0 6 6v10q0 5-6 5H64l-10-4-18 8-14 11-10-3Z',
    trim('M13 43l12-7h18l8 8-16 8-13 11-9-3Z') +
    steel('M56 30h62q5 0 5 5v9q0 4-5 4H56Z') +
    rect(46, 33, 14, 13, 2, 'url(#body)', 1.6) +
    ln('M66 34h48M66 44h48', '#ffffff', 1.4, .6) +
    circ(53, 39.5, 3, 'url(#trim)', 1.2)],

  m32: ['violet',
    'M11 33q0-4 6-4h19l11 6 6-10h42l10 6h25v18h-27l-6 5q-2 15-20 16l-15-5-5-14-10 15H34l4-18H27l-15 4Z',
    grip('M12 33h24l10 6-34 11Z') +
    p('M46 35l7-9h42l10 6v15H46Z', 'url(#body)') +
    steel('M103 33h26v15h-26Z') +
    circ(77, 50, 17, 'url(#trim)', 1.9) +
    circ(77, 50, 10.5, 'url(#body)', 1.6) +
    circ(77, 50, 4.5, 'url(#steel)', 1.2) +
    grip('M38 47h14l-7 18H35Z') +
    hl('M56 29h36', '#f2e6ff', 1.5, .7)],

  rpg: ['olive',
    'M9 32l15 3h50l6-6h18l10-6 25 13q6 4 0 8l-24 11-11-6H80l-6-4h-9l-4 18H48l1-17H24L9 49Z',
    steel('M10 33l14 3h74v10H24L10 49Z') +
    trim('M28 33h43v15H28Z') +
    serrate(34, 36, 6, 9, 5.5, '#6d4418') +
    p('M99 29l9-5 26 15q4 3 0 5l-26 12-9-5Z', 'url(#crimson_warhead)') +
    grip('M49 46h13l-3 17H48Z') +
    hl('M108 32l20 8', '#ffe9b8', 1.6, .8) +
    glint(114, 39, .85, '#fff3b8')],

  scraplauncher: ['desert',
    'M10 36l8-5h16l7-9h27l10 9h24l20-10h10v38h-10l-19-8H72l-10 5-5 13H43l-1-17-30 4Z',
    p('M11 36l8-4h16l7-9h27l10 9h22v19H42l-31 4Z', 'url(#body)') +
    steel('M95 33l26-11h10v36h-10l-26-8Z') +
    rect(121, 22, 10, 36, 2.5, 'url(#trim)', 1.7) +
    rect(42, 31, 36, 18, 3, 'url(#grip)', 1.6) +
    circ(54, 40, 5.5, 'url(#trim)', 1.4) +
    grip('M43 51h14l-4 17H43Z') +
    hl('M100 32l19-7', '#ffffff', 1.5, .7)],

  carnage: ['candy',
    'M11 32l13-5h23l12-7h25l9 7h19l10-8h11v39h-14l-9-6H91q-3 18-18 19H57L47 56l-7 11H26l2-17-17-2Z',
    p('M12 32l13-5h23l12-6h24l9 6h18v24H28l-16-2Z', 'url(#body)') +
    trim('M95 30l24-10h13v37h-13l-24-7Z') +
    rect(120, 20, 12, 37, 3, 'url(#steel)', 1.7) +
    circ(69, 49, 17, 'url(#trim)', 1.9) +
    circ(69, 49, 10.5, 'url(#body)', 1.5) +
    circ(69, 49, 4.5, '#fff5db', 1.3) +
    hl('M20 31h58', '#fff0f5', 1.6, .8) +
    glint(105, 38, .9, '#ffffff')],
};

function grad3(id: string, a: string, b: string, c: string) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2=".12" y2="1">` +
    `<stop offset="0%" stop-color="${a}"/><stop offset="46%" stop-color="${b}"/><stop offset="100%" stop-color="${c}"/></linearGradient>`;
}

const cache = new Map<string, string>();
export function plushBadge(rawId: string): string | undefined {
  const id = rawId.replace(/^(?:gear:)?w_/, '');
  if (!Object.prototype.hasOwnProperty.call(designs, id)) return;
  const existing = cache.get(id);
  if (existing) return existing;
  const [swatch, outline, details] = designs[id];
  const [hi, mid, dark, accHi, accMid, accDark] = tint[swatch];
  const icon =
    `<svg xmlns="http://www.w3.org/2000/svg" width="144" height="88" viewBox="0 0 144 88" data-plush="${id}">` +
    `<defs>` +
    grad3('body', hi, mid, dark) +
    grad3('trim', accHi, accMid, accDark) +
    grad3('steel', '#e4eef5', '#93a6b5', '#485662') +
    grad3('grip', '#586270', '#383f4a', '#1f232b') +
    grad3('lens', '#e2fcff', '#4bc0dc', '#1f5c7a') +
    grad3('crimson_warhead', '#ff947a', '#d6453d', '#7a1f24') +
    `</defs>` +
    `<ellipse cx="72" cy="76" rx="46" ry="5.5" fill="#1b1824" opacity=".18"/>` +
    `<g stroke-linecap="round" stroke-linejoin="round" transform="rotate(-7 72 44)">` +
    `<path d="${outline}" stroke="#fff5de" stroke-width="4.4" fill="#fff5de" opacity=".92"/>` +
    `<path d="${outline}" stroke="${INK}" stroke-width="2.4" fill="url(#body)"/>` +
    details +
    `</g></svg>`;
  cache.set(id, icon);
  return icon;
}
