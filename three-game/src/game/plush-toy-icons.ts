import type { ToyId } from './plush-toys';

// Polished plush toy illustrations with soft fabric gradients, cheek blush, and glossy highlights.
const whale = `
  <defs>
    <linearGradient id="wb" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#9cf2f5"/><stop offset=".5" stop-color="#5ccdd4"/><stop offset="1" stop-color="#2b8996"/></linearGradient>
    <linearGradient id="wf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5ec7cc"/><stop offset="1" stop-color="#267380"/></linearGradient>
    <linearGradient id="wbel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffdf4"/><stop offset="1" stop-color="#f2dfb8"/></linearGradient>
  </defs>
  <path fill="url(#wf)" d="M44 56Q16 70 12 48Q22 42 32 46Q16 37 25 24Q42 30 44 56Z"/>
  <path fill="url(#wb)" d="M106 52Q103 73 67 71Q44 71 31 55Q41 54 44 40Q50 17 79 21Q109 24 106 52Z"/>
  <path fill="url(#wbel)" d="M46 65Q66 63 70 57Q80 52 104 54Q98 72 70 72Q55 72 46 65Z"/>
  <path fill="url(#wf)" d="M67 51Q48 54 51 63Q67 67 72 53"/>
  <path d="M51 34Q61 23 84 26" stroke="#e6ffff" stroke-width="2.4" opacity=".8"/>
  <path d="M87 49Q93 55 100 48"/>
  <path d="M47 43Q58 17 87 27" stroke="#e4ffff" stroke-dasharray="3 4.5" stroke-width="1.6"/>
  <circle cx="80" cy="40" r="4.2" fill="#3a2838"/><circle cx="78.8" cy="38.6" r="1.4" fill="#fff" stroke="none"/>
  <ellipse cx="75" cy="47.5" rx="4.2" ry="2.4" fill="#ff98a4" stroke="none" opacity=".75"/>
  <g fill="#d2ffff" fill-opacity=".7" stroke="#3c8799" stroke-width="2"><circle cx="115" cy="29" r="9"/><circle cx="130" cy="49" r="5"/><circle cx="99" cy="13" r="4"/></g>
  <path stroke="#fff" stroke-width="2" d="M111 25.5l2.5-2M128.5 47.5l1-1"/>
`;

const bunny = `
  <defs>
    <linearGradient id="bb" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#ffd9e6"/><stop offset=".52" stop-color="#f59ab6"/><stop offset="1" stop-color="#cc6286"/></linearGradient>
    <linearGradient id="bh" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#ffe6ef"/><stop offset=".55" stop-color="#faa8c2"/><stop offset="1" stop-color="#d66e92"/></linearGradient>
    <linearGradient id="bc" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#f5e3c6"/></linearGradient>
    <linearGradient id="bstrap" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7ce3de"/><stop offset="1" stop-color="#3c9fa3"/></linearGradient>
  </defs>
  <!-- Cute fluffy plush medic bunny with distinct head, rounded body, floppy-perky ears, and crisp medic satchel -->
  <path fill="url(#bb)" d="M77 32C67 12 72 5 80 7c7 2 10 14 7 26Z"/>
  <path fill="#fff1ec" stroke="none" d="M79 13c3 1 5 9 3 17-3-3-6-12-3-17Z"/>
  <path fill="url(#bb)" d="M90 33C91 12 100 6 107 10c6 4 3 18-6 27Z"/>
  <path fill="#fff1ec" stroke="none" d="M98 15c3 2 2 10-3 17-2-5-1-13 3-17Z"/>
  <!-- Fluffy cotton tail -->
  <circle cx="32" cy="54" r="10.5" fill="url(#bc)"/>
  <!-- Rounded sitting plush body -->
  <path fill="url(#bb)" d="M35 55c0-15 11-23 26-23h16c13 0 20 8 20 20 0 13-9 20-23 20H52c-12 0-17-6-17-17Z"/>
  <path d="M46 37c8-2 18-2 27-1" stroke="#fff0f5" stroke-width="2" opacity=".75"/>
  <!-- Little plush paws -->
  <ellipse cx="48" cy="69" rx="8.5" ry="5" fill="url(#bc)"/>
  <ellipse cx="83" cy="69" rx="8.5" ry="5" fill="url(#bc)"/>
  <!-- Teal medic satchel strap & crisp white first-aid pouch -->
  <path d="M56 32v39" stroke="url(#bstrap)" stroke-width="5"/>
  <rect x="44" y="42" width="23" height="20" rx="6" fill="url(#bc)"/>
  <path stroke="#e05375" d="M50.5 52h10m-5-5v10" stroke-width="3.8"/>
  <!-- Distinct round bunny head -->
  <ellipse cx="95" cy="46" rx="22" ry="18.5" fill="url(#bh)"/>
  <path d="M84 32c6-3 16-3 22 0" stroke="#ffffff" stroke-width="2" opacity=".65"/>
  <!-- Cute muzzle, glossy eyes, rosy cheeks -->
  <ellipse cx="101" cy="51.5" rx="9" ry="6.2" fill="url(#bc)" stroke="none"/>
  <circle cx="88.5" cy="44.5" r="3.4" fill="#3c2939" stroke="none"/>
  <circle cx="107.5" cy="44.5" r="3.4" fill="#3c2939" stroke="none"/>
  <circle cx="87.5" cy="43.3" r="1.2" fill="#fff" stroke="none"/>
  <circle cx="106.5" cy="43.3" r="1.2" fill="#fff" stroke="none"/>
  <ellipse cx="83.5" cy="50.5" rx="3.8" ry="2.2" fill="#ff789a" stroke="none" opacity=".6"/>
  <ellipse cx="111.5" cy="50.5" rx="3.8" ry="2.2" fill="#ff789a" stroke="none" opacity=".6"/>
  <ellipse cx="99.5" cy="49" rx="2.3" ry="1.6" fill="#d9597c" stroke="none"/>
  <path d="M95.5 52.2q2 3 4 0q2 3 4 0" stroke-width="2"/>
`;

const star = `
  <defs>
    <linearGradient id="sb" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#9e8ce8"/><stop offset=".5" stop-color="#5d4b9c"/><stop offset="1" stop-color="#30235e"/></linearGradient>
    <linearGradient id="srim" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#ffe794"/><stop offset=".5" stop-color="#ffd05c"/><stop offset="1" stop-color="#e39536"/></linearGradient>
    <linearGradient id="sg" x1="0" y1="0" x2=".15" y2="1"><stop stop-color="#fff4ad"/><stop offset=".48" stop-color="#ffc94d"/><stop offset="1" stop-color="#d97b22"/></linearGradient>
    <radialGradient id="sglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff4b0" stop-opacity=".65"/><stop offset="100%" stop-color="#ffc94d" stop-opacity="0"/></radialGradient>
  </defs>
  <!-- Sleek celestial star-loom shuttle with sculpted crescent wings, golden silk orbits, and radiant star core -->
  <ellipse cx="72" cy="44" rx="34" ry="26" fill="url(#sglow)" stroke="none"/>
  <!-- Sweeping shuttle body (pointed prow right, graceful crescent tail left) -->
  <path fill="url(#sb)" d="M16 44C26 24 52 21 82 24c22 2 39 10 47 20-8 10-25 18-47 20-30 3-56 0-66-20Z"/>
  <!-- Inner nebula sheen panel -->
  <path fill="#c6bcff" stroke="none" opacity=".32" d="M26 42c10-13 32-16 56-14 16 1 30 6 38 14-12 4-28 6-48 5-20-1-36-2-46-5Z"/>
  <!-- Golden silk thread wraps around shuttle waist -->
  <path d="M36 30c7 10 7 18 0 28M46 27c8 12 8 22 0 34M99 28c-7 11-7 21 0 32" stroke="url(#srim)" stroke-width="3.2"/>
  <!-- Delicate golden orbit ring behind star -->
  <ellipse cx="73" cy="44" rx="31" ry="12" transform="rotate(-14 73 44)" stroke="#ffe596" stroke-width="1.8" stroke-dasharray="5 4" opacity=".85"/>
  <!-- Radiant sculpted 5-point star core (no goofy sticker face) -->
  <path fill="url(#sg)" d="M73 14l7.6 17.2 18.6 2-14 12.6 4 18.4-16.2-9.5-16.2 9.5 4-18.4-14-12.6 18.6-2Z"/>
  <!-- Inner faceted star highlight -->
  <path fill="#fffbe0" stroke="none" opacity=".72" d="M73 20l4.5 11.5 11.5 1.3-8.7 7.8 2.4 11.2L73 46Z"/>
  <path d="M73 22l5.2 12 12.6 1.4-9.5 8.5 2.7 12.4-11-6.4-11 6.4 2.7-12.4-9.5-8.5 12.6-1.4Z" stroke="#fff7d1" stroke-dasharray="2.5 3" stroke-width="1.4" opacity=".85"/>
  <!-- Crisp constellation sparkles -->
  <path fill="#fff6b8" stroke="none" d="M114 15l2.4 5.4 5.4 2.4-5.4 2.4-2.4 5.4-2.4-5.4-5.4-2.4 5.4-2.4Z"/>
  <path fill="#dffaff" stroke="none" d="M27 21l1.6 3.6 3.6 1.6-3.6 1.6-1.6 3.6-1.6-3.6-3.6-1.6 3.6-1.6Z"/>
  <circle cx="112" cy="61" r="2.2" fill="#ffe794" stroke="none"/>
`;


const fan = `
  <path d="M66 38Q39 23 42 44Q30 63 49 67L86 62" fill="#8f5969"/>
  <path d="M68 44Q43 28 62 19Q69 12 81 27Q81 5 98 10Q111 12 104 30Q125 19 129 34Q134 45 114 47Q129 59 117 67Q102 75 97 57Q86 79 75 66Q67 58 76 52Z" fill="#f695b5"/>
  <circle cx="92" cy="43" r="13" fill="#f6cf6d"/>
  <path d="M86 43h1m8 0h1m-8 5q3 3 6 0M72 20l4 6m21-10v6m22 11l-5 2m5 23l-5-2m-31 8l3-4" stroke="#fff4d2" stroke-width="3"/>
`;
const lantern = `
  <path d="M19 39Q12 44 19 57L61 58L83 51L68 36Z" fill="#7776a5"/>
  <path d="M64 28Q64 11 81 11T99 29" stroke="#886297" stroke-width="6"/>
  <path d="M59 28Q48 35 54 57Q61 73 91 71Q110 69 120 52Q121 36 106 27Z" fill="#a6c8f1"/>
  <path d="M82 34Q69 49 89 60Q68 61 67 48Q65 37 82 34Z" fill="#ffe59a"/>
  <path d="M93 35l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff4c8"/>
  <path d="M59 60q23 15 48 1M58 33q13-8 41-6" stroke="#ebf8ff" stroke-dasharray="3 4"/>
  <ellipse cx="116" cy="49" rx="7" ry="10" fill="#fff1ce"/>
`;
const bee = `
  <path d="M62 35Q44 10 65 10Q83 12 82 36Q86 8 103 14Q115 25 92 41" fill="#ccf1e6"/>
  <path d="M36 49l-13-8 2 10-6 7 18-3" fill="#9681ab"/>
  <path d="M39 48Q40 30 75 35Q111 26 121 44Q125 61 103 67Q75 75 51 62Q42 58 39 48Z" fill="#f9bc59"/>
  <path d="M57 37Q49 52 57 63m14-27q-5 17 2 32m12-33q-4 14 0 31" stroke="#876080" stroke-width="6"/>
  <path d="M104 45h1m-4 13q3 3 6-1" stroke="#543e5b"/>
  <path d="M102 52h7" stroke="#f78b84" stroke-width="3"/>
  <path d="M52 32v-9m-6 0h13" stroke="#a97468" stroke-width="4"/>
`;
const ray = `<path d="M19 69Q51 65 65 52" stroke="#338891" stroke-width="7"/>
<path d="M60 33L93 10L99 33Q119 44 110 54L83 73L46 53L20 33Z" fill="#74efd3"/>
<path d="M44 44L77 59L101 53L85 72Z" fill="#399c9d"/>
<path d="M70 37h1M96 38h1" stroke-width="7"/><path d="M80 45q3 5 7 0"/>`;
const koi = `<path d="M48 42Q27 16 12 21L23 46L11 68Q24 74 48 55" fill="#ff816c"/>
<ellipse cx="81" cy="45" rx="43" ry="25" fill="#fff1ce"/>
<path d="M90 22Q113 21 122 43Q105 52 90 40ZM64 22Q41 26 47 48L67 42Z" fill="#ff816c"/>
<path d="M78 45Q44 45 54 62Q72 64 78 45Z" fill="#f6ba4e"/>
<circle cx="104" cy="40" r="4" fill="#53374a"/><path d="M110 52q5 4 8-1"/>`;
const art: Record<ToyId, string> = { bubbleWhale: whale, mendBunny: bunny, starLoom: star,
  petalFan: fan, moonBeacon: lantern, honeyHummer: bee, mintRay: ray, ribbonKoi: koi };
export function toyBadge(id: ToyId) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 88" fill="none"><ellipse cx="71" cy="75" rx="46" ry="5" fill="#493545" opacity=".18"/><g stroke="#53374a" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6">${art[id]}</g></svg>`;
}