import { useId } from 'react';
import type { TalentNode, TalentStat, UpgradeKey } from '../game/data';

type Patch = TalentStat | UpgradeKey | 'crown' | 'medal' | 'ribbon' | 'compass' | 'feather' | 'parcel' | 'mail';

// Embroidered stat symbols use a rich plush palette with layered shading and stitched highlights.
export function talentPatch(node: TalentNode): Patch {
  if (node.requires) return 'crown';
  if (node.id === 'pilot_mail') return 'vehicleHp';
  const stat = Object.keys(node.effects)[0] as TalentStat;
  if (stat === 'vehicleHp' || stat === 'vehicleFire' || stat === 'crit') return stat;
  if (node.tier === 2 && (stat === 'armor' || stat === 'damage' || stat === 'hp')) return 'medal';
  if (stat === 'capacity' && node.tier === 2) return 'parcel';
  if (stat === 'moveSpeed' && node.tier !== 1) return 'feather';
  if (stat === 'damage' && node.tier === 0) return 'compass';
  if (stat === 'rollCd' && node.tier === 2) return 'ribbon';
  return stat;
}

export default function TalentPatch({ icon }: { icon: Patch }) {
  const uid = useId();
  const gGold = `${uid}-gold`, gRed = `${uid}-red`, gBlue = `${uid}-blue`, gGreen = `${uid}-green`, gCream = `${uid}-cream`;
  let shape;
  switch (icon) {
    case 'capacity':
      shape = <>
        <path d="M16 14V9a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v5" fill="none" strokeWidth="3.2"/>
        <rect x="7" y="11" width="34" height="32" rx="10" fill={`url(#${gGold})`}/>
        <path d="M12 16h24" stroke="#fff7df" strokeWidth="2" opacity=".7"/>
        <rect x="11" y="25" width="26" height="14" rx="5" fill={`url(#${gRed})`}/>
        <path d="M12 30h24" stroke="#674230" strokeWidth="2.4"/>
        <rect x="21" y="28" width="6" height="6" rx="1.5" fill={`url(#${gCream})`} strokeWidth="2"/>
        <path d="M15 20h18" stroke="#674230" strokeDasharray="3 3" strokeWidth="1.8"/>
      </>;
      break;
    case 'parcel':
      shape = <>
        <rect x="6" y="12" width="36" height="30" rx="6" fill={`url(#${gGold})`}/>
        <path d="M18 12h12v30H18Z" fill={`url(#${gCream})`}/>
        <path d="M6 23h36v6H6Z" fill={`url(#${gRed})`}/>
        <path d="M24 12c-5-7-13-7-13 0 0 3 5 3 13 0Zm0 0c5-7 13-7 13 0 0 3-5 3-13 0Z" fill={`url(#${gRed})`}/>
        <circle cx="24" cy="13" r="3" fill={`url(#${gGold})`}/>
        <path d="M10 16h5M33 36h5" stroke="#fff7df" strokeWidth="1.8"/>
      </>;
      break;
    case 'mail':
      shape = <>
        <rect x="4" y="10" width="40" height="28" rx="6" fill={`url(#${gCream})`}/>
        <path d="M6 12l18 14 18-14" fill="#ffe1a8" stroke="#674230"/>
        <path d="M7 36l13-11m21 11L28 25" fill="none" stroke="#9b6a4e" strokeWidth="2.2"/>
        <circle cx="24" cy="27" r="5.5" fill={`url(#${gRed})`}/>
        <path d="M22 27l1.5 1.5 3-3" stroke="#fff7df" strokeWidth="2"/>
      </>;
      break;
    case 'armor':
      shape = <>
        <path d="M24 4 41 10v13c0 12-7 18-17 22C14 41 7 35 7 23V10Z" fill={`url(#${gBlue})`}/>
        <path d="M24 8 36 12.5v10c0 9-5 14-12 17.5Z" fill="#a8e0e6" stroke="none" opacity=".55"/>
        <path d="M24 8 12 12.5v10c0 9 5 14 12 17.5" fill="none" stroke="#fff6db" strokeDasharray="3 3" strokeWidth="1.8"/>
        <path d="m16 24 6 6 11-12" stroke="#fff8e0" strokeWidth="4.2"/>
      </>;
      break;
    case 'insurance':
      shape = <>
        <path d="M7 22C7 11 15 5 24 5s17 6 17 17c-5-3-11-3-17 0-6-3-12-3-17 0Z" fill={`url(#${gBlue})`}/>
        <path d="M16 20c2-8 5-13 8-15 3 2 6 7 8 15" fill="none" stroke="#fff6db" strokeWidth="2"/>
        <path d="M11 21l9 13M37 21l-9 13M24 20v14" stroke="#674230" strokeWidth="2"/>
        <rect x="16" y="33" width="16" height="11" rx="3.5" fill={`url(#${gGold})`}/>
        <path d="M21 38h6" stroke="#fff7df" strokeWidth="2.4"/>
      </>;
      break;
    case 'hp':
      shape = <>
        <path d="M24 43C-4 25 6 2 24 14 42 2 52 25 24 43Z" fill={`url(#${gRed})`}/>
        <path d="M14 15c-3 2-4 6-2 10" stroke="#ffd8cb" strokeWidth="2.6"/>
        <path d="M21 18h6v5h5v6h-5v5h-6v-5h-5v-6h5Z" fill={`url(#${gCream})`} strokeWidth="2"/>
      </>;
      break;
    case 'fieldAid':
      shape = <>
        <rect x="7" y="13" width="34" height="28" rx="7" fill={`url(#${gCream})`}/>
        <path d="M18 13V9a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4" fill="none" strokeWidth="3"/>
        <rect x="10" y="16" width="28" height="22" rx="4" fill="none" stroke="#d8a27c" strokeDasharray="3 3" strokeWidth="1.6"/>
        <path d="M21 19h6v5h5v6h-5v5h-6v-5h-5v-6h5Z" fill={`url(#${gRed})`} strokeWidth="2"/>
      </>;
      break;
    case 'damage':
      shape = <>
        <path d="M28 4 8 27h13l-3 17 22-25H27Z" fill={`url(#${gGold})`}/>
        <path d="M25 10 14 24h9l-1.5 10" fill="none" stroke="#fff9de" strokeWidth="2.2"/>
        <path d="m9 11 4 4m25 19 4 4M7 20l-3-1" stroke="#ffe19c" strokeWidth="2.4"/>
      </>;
      break;
    case 'breakRush':
      shape = <>
        <path d="M21 6 8 11v12c0 9 5 15 13 19l-2-10 4-6-3-7Z" fill={`url(#${gBlue})`}/>
        <path d="M28 6 40 11v12c0 9-5 15-12 19l2-10-4-6 3-7Z" fill={`url(#${gBlue})`}/>
        <path d="M27 5 18 24h8l-3 19 13-22h-8Z" fill={`url(#${gGold})`}/>
      </>;
      break;
    case 'medal':
      shape = <>
        <path d="M15 26 9 44l9-4 5 5 5-17m4-2 7 18-9-4-4 4-5-16" fill={`url(#${gRed})`}/>
        <circle cx="24" cy="19" r="15" fill={`url(#${gGold})`}/>
        <circle cx="24" cy="19" r="11.5" fill="none" stroke="#fff6d4" strokeDasharray="2.5 2.5" strokeWidth="1.6"/>
        <path d="m24 10 2.7 5.6 6.2.9-4.5 4.3 1.1 6.2-5.5-2.9-5.5 2.9 1.1-6.2-4.5-4.3 6.2-.9Z" fill={`url(#${gCream})`} strokeWidth="1.8"/>
      </>;
      break;
    case 'lootSpeed':
      shape = <>
        <path d="m29 29 12 12" strokeWidth="8.5"/>
        <path d="m29 29 12 12" stroke={`url(#${gGold})`} strokeWidth="3.6"/>
        <circle cx="19" cy="19" r="13.5" fill={`url(#${gBlue})`}/>
        <circle cx="19" cy="19" r="9.5" fill="#d9f7fa" stroke="none" opacity=".55"/>
        <path d="M12 19a7 7 0 0 1 7-7" stroke="#fff" strokeWidth="2.8"/>
      </>;
      break;
    case 'scavenger':
      shape = <>
        <circle cx="20" cy="24" r="14" fill={`url(#${gGold})`}/>
        <circle cx="20" cy="24" r="10" fill="none" stroke="#fff6d4" strokeDasharray="2.6 2.6" strokeWidth="1.6"/>
        <path d="M16 20l4 4 4-4M16 25h8M16 28h8M20 24v7" stroke="#674230" strokeWidth="2.2"/>
        <path d="m36 9 2.2 5 5 2.2-5 2.2-2.2 5-2.2-5-5-2.2 5-2.2Z" fill={`url(#${gCream})`} strokeWidth="1.8"/>
      </>;
      break;
    case 'vampAmmo':
      shape = <>
        <path d="M15 39V19c0-6 4-12 9-14 5 2 9 8 9 14v20Z" fill={`url(#${gGold})`}/>
        <path d="M15 24h18M15 34h18" stroke="#674230" strokeWidth="2.4"/>
        <path d="M21 15c0-3 1.5-5 3-6" stroke="#fff7df" strokeWidth="2"/>
        <path d="M37 22a13 13 0 0 1-19 19" fill="none" stroke={`url(#${gGreen})`} strokeWidth="3.6"/>
        <path d="m35 16 6 7-8 1Z" fill={`url(#${gGreen})`} strokeWidth="2"/>
      </>;
      break;
    case 'crit':
    case 'critEdge':
      shape = <>
        <circle cx="24" cy="24" r="16" fill={`url(#${gRed})`} opacity=".92"/>
        <circle cx="24" cy="24" r="11" fill={`url(#${gCream})`}/>
        <path d="M24 4v9M24 35v9M4 24h9M35 24h9" stroke="#674230" strokeWidth="3"/>
        <path d="m24 14 2.6 6.8L34 24l-7.4 3.2L24 34l-2.6-6.8L14 24l7.4-3.2Z" fill={`url(#${gGold})`} strokeWidth="1.8"/>
      </>;
      break;
    case 'vehicleHp':
      shape = <>
        <path d="M24 4 40 10v13c0 11-7 17-16 21C15 40 8 34 8 23V10Z" fill={`url(#${gGreen})`}/>
        <rect x="13" y="22" width="22" height="9" rx="4.5" fill={`url(#${gGold})`}/>
        <path d="M18 22l3-6h8l3 6" fill={`url(#${gCream})`}/>
        <path d="M28 19h10" stroke="#674230" strokeWidth="3"/>
        <circle cx="18" cy="27" r="2" fill="#674230" stroke="none"/>
        <circle cx="24" cy="27" r="2" fill="#674230" stroke="none"/>
        <circle cx="30" cy="27" r="2" fill="#674230" stroke="none"/>
      </>;
      break;
    case 'vehicleFire':
      shape = <>
        <circle cx="24" cy="24" r="17" fill={`url(#${gCream})`}/>
        <circle cx="24" cy="24" r="12" fill="none" stroke="#ef8664" strokeWidth="2.4" strokeDasharray="4 3"/>
        <path d="M11 33 27 17l4 4-16 16Z" fill={`url(#${gRed})`}/>
        <path d="m27 17 9-5-5 9Z" fill={`url(#${gGold})`}/>
        <path d="M14 14l4 4m16 16 4 4" stroke="#674230" strokeWidth="2.4"/>
      </>;
      break;
    case 'vehicleFire':
      shape = <>
        <path d="M6 25 22 20 38 9l-5 15 9 4-12 4-5 11-5-9-11-3Z" fill={`url(#${gBlue})`}/>
        <path d="M22 20 35 12" stroke="#fff8e0" strokeWidth="2.4"/>
        <path d="M7 33h10M5 39h13" stroke={`url(#${gGold})`} strokeWidth="3"/>
      </>;
      break;
    case 'crown':
      shape = <>
        <path d="M5 14 15 21 24 7 33 21 43 14 38 36H10Z" fill={`url(#${gGold})`}/>
        <rect x="9" y="33" width="30" height="8" rx="3.5" fill={`url(#${gCream})`}/>
        <path d="m24 19 5 5.5-5 5.5-5-5.5Z" fill={`url(#${gRed})`} strokeWidth="2"/>
        {[5,24,43].map(x=><circle key={x} cx={x} cy={x===24?7:14} r="3.2" fill={`url(#${gCream})`} strokeWidth="2"/>)}
      </>;
      break;
    case 'compass':
      shape = <>
        <circle cx="24" cy="24" r="19" fill={`url(#${gCream})`}/>
        <circle cx="24" cy="24" r="14.5" stroke={`url(#${gGold})`} strokeWidth="2.4" fill="none"/>
        <path d="M24 7v3M24 38v3M7 24h3M38 24h3" stroke="#9e6d4a" strokeWidth="2"/>
        <path d="m14 34 6-14 14-6-6 14z" fill={`url(#${gRed})`}/>
        <path d="m14 34 6-14 8 8Z" fill={`url(#${gBlue})`}/>
        <circle cx="24" cy="24" r="2.6" fill={`url(#${gGold})`} strokeWidth="1.8"/>
      </>;
      break;
    case 'reload':
      shape = <>
        <path d="M36 15a14.5 14.5 0 1 0 1.5 17" strokeWidth="8.5" fill="none"/>
        <path d="M36 15a14.5 14.5 0 1 0 1.5 17" stroke={`url(#${gGreen})`} strokeWidth="4.2" fill="none"/>
        <path d="m41 6 2 15-15-2Z" fill={`url(#${gGold})`}/>
        <rect x="18" y="18" width="10" height="13" rx="2.5" fill={`url(#${gCream})`} strokeWidth="2.2"/>
        <path d="M20 22h6M20 26h6" stroke="#9c6a4a" strokeWidth="1.8"/>
      </>;
      break;
    case 'rollCd':
      shape = <>
        <path d="M37 16a14.5 14.5 0 1 0 1 17" strokeWidth="8.5" fill="none"/>
        <path d="M37 16a14.5 14.5 0 1 0 1 17" stroke={`url(#${gBlue})`} strokeWidth="4.2" fill="none"/>
        <path d="m41 7 2 15-15-2Z" fill={`url(#${gGold})`}/>
        <circle cx="23" cy="24" r="6" fill={`url(#${gCream})`}/>
        <path d="M20 24h6" stroke="#674230" strokeWidth="2.2"/>
      </>;
      break;
    case 'feather':
      shape = <>
        <path d="M11 36C6 15 26 2 42 7c0 6-2 10-5 14l-7 3 4 2c-4 8-12 11-23 10Z" fill={`url(#${gGreen})`}/>
        <path d="M14 31C14 19 25 11 37 11" stroke="#dcf7dc" strokeWidth="2" opacity=".75"/>
        <path d="M5 43 31 16M18 30l1-8m4 4 8-1" fill="none" strokeWidth="2.4"/>
      </>;
      break;
    case 'speed':
    case 'moveSpeed':
      shape = <>
        <path d="M14 36h25c3 0 4-3 2-5l-7-4-2-12H19l-2 12-5 4c-2 2-1 5 2 5Z" fill={`url(#${gGold})`}/>
        <path d="M19 15h13v5H19Z" fill={`url(#${gCream})`}/>
        <path d="M16 21C9 19 6 14 8 10c4 3 8 4 12 4" fill={`url(#${gCream})`}/>
        <path d="M5 29h8M4 35h7" stroke={`url(#${gBlue})`} strokeWidth="2.8"/>
      </>;
      break;
    default:
      shape = <>
        <path d="M7 16h23c9 0 9-12 1-11q-5 0-5 4" fill="none" stroke={`url(#${gBlue})`} strokeWidth="5"/>
        <path d="M4 25h33c9 0 8-10 3-11" fill="none" stroke={`url(#${gGold})`} strokeWidth="5"/>
        <path d="M8 34h18q9 1 6 7-3 4-8 1" fill="none" stroke={`url(#${gGreen})`} strokeWidth="5"/>
      </>;
  }
  return (
    <svg aria-hidden="true" className="loom-emblem" viewBox="0 0 48 48" fill="none" stroke="#5d3a28"
      strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={gGold} x1="0" y1="0" x2=".3" y2="1">
          <stop stopColor="#ffe184"/><stop offset=".55" stopColor="#f6bc54"/><stop offset="1" stopColor="#d98b34"/>
        </linearGradient>
        <linearGradient id={gRed} x1="0" y1="0" x2=".3" y2="1">
          <stop stopColor="#ffad8e"/><stop offset=".55" stopColor="#ef8060"/><stop offset="1" stopColor="#c45142"/>
        </linearGradient>
        <linearGradient id={gBlue} x1="0" y1="0" x2=".3" y2="1">
          <stop stopColor="#a9e2e8"/><stop offset=".55" stopColor="#6eb6bc"/><stop offset="1" stopColor="#42828f"/>
        </linearGradient>
        <linearGradient id={gGreen} x1="0" y1="0" x2=".3" y2="1">
          <stop stopColor="#b1dfae"/><stop offset=".55" stopColor="#77b680"/><stop offset="1" stopColor="#478557"/>
        </linearGradient>
        <linearGradient id={gCream} x1="0" y1="0" x2=".2" y2="1">
          <stop stopColor="#fffdf2"/><stop offset="1" stopColor="#f3dfa8"/>
        </linearGradient>
      </defs>
      {shape}
    </svg>
  );
}
