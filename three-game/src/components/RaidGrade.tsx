import { useId } from 'react';
import type { RaidDifficulty } from '../game/raid-difficulty';
import './RaidGrade.css';

type Props = { value: RaidDifficulty; onChange: (grade: RaidDifficulty) => void; english: boolean };

function Crest({ hero }: { hero: boolean }) {
  const uid = useId();
  const bg = `${uid}-bg`, rim = `${uid}-rim`, star = `${uid}-star`;
  return <svg viewBox="0 0 32 34" aria-hidden="true">
    <defs>
      <linearGradient id={bg} x1="0" y1="0" x2=".3" y2="1">
        <stop stopColor={hero ? '#c8584e' : '#4fa08b'} />
        <stop offset="1" stopColor={hero ? '#75292b' : '#225248'} />
      </linearGradient>
      <linearGradient id={rim} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#fff4cf" /><stop offset="1" stopColor="#d19d4e" />
      </linearGradient>
      <linearGradient id={star} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#fff2b0" /><stop offset="1" stopColor="#e5a23c" />
      </linearGradient>
    </defs>
    <path d="M4 3h24v15c0 6.5-5.2 10-12 14C9.2 28 4 24.5 4 18Z" fill={`url(#${bg})`} stroke={`url(#${rim})`} strokeWidth="2" strokeLinejoin="round" />
    <path d="M16 5h10v12.5q0 5-10 11Z" fill="#ffffff" opacity=".12" />
    <path d="M7.5 6.5h17v11q0 4.8-8.5 9.8-8.5-5-8.5-9.8Z" fill="none" stroke="#fff4ce" strokeDasharray="2.2 2.2" strokeWidth="1.1" opacity=".8" />
    {hero
      ? <path d="m16 7.5 2.5 5.3 5.7.8-4.2 4 1 5.6L16 20.5 11 23.2l1-5.6-4.2-4 5.7-.8Z" fill={`url(#${star})`} stroke="#7a3b20" strokeWidth="1.1" strokeLinejoin="round" />
      : <path d="m10.5 15.5 4 4 7-8" fill="none" stroke="#fff6cf" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>;
}

export function RaidGrade({ value, onChange, english }: Props) {
  return <div className="raid-grade" role="group" aria-label={english ? 'Raid difficulty' : '行动难度'}>
    {(['normal', 'hero'] as const).map(mode => {
      const hero = mode === 'hero';
      const label = english ? (hero ? 'Heroic' : 'Normal') : (hero ? '英雄' : '普通');
      const note = english ? (hero ? 'Faster foes · Rarer loot' : 'Standard loot') : (hero ? '敌人更快 · 稀有掉落↑' : '常规敌人 · 标准掉落');
      return <button key={mode} type="button" aria-pressed={mode === value} data-grade={mode}
        title={label + ' · ' + note} aria-label={label + ' · ' + note} onClick={() => onChange(mode)}>
        <Crest hero={hero} />
        <span><strong>{label}</strong><small>{note}</small></span>
      </button>;
    })}
  </div>;
}
