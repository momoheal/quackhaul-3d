import { useId } from 'react';

export default function DoctrinePack({ level }: { level: number }) {
  const uid = useId();
  const body = `${uid}-body`, shade = `${uid}-shade`, gold = `${uid}-gold`;
  return (
    <svg className="lobby-pack" data-level={level} viewBox="0 0 72 68" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={body} x1="12" y1="8" x2="60" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6f8b73" /><stop offset=".52" stopColor="#3c5c4e" /><stop offset="1" stopColor="#1b342d" />
        </linearGradient>
        <linearGradient id={shade} x1="16" y1="16" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#314e41" /><stop offset="1" stopColor="#162a24" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffe59b" /><stop offset="1" stopColor="#c48e3b" />
        </linearGradient>
      </defs>
      <ellipse cx="36" cy="63" rx="22" ry="3.2" fill="#0d1d18" opacity=".32" />
      <g stroke="#e0b55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {level === 1 ? <>
          <path d="M29 17v-3.5a7 7 0 1 1 14 0V17" strokeWidth="2.4" />
          <path d="M21 25q3-9 15-9t15 9l4 25q1 9-10 9H27q-11 0-10-9z" fill={`url(#${body})`} />
          <path d="M23 26q13-6 26 0" stroke="#9ec0a3" strokeWidth="1.6" opacity=".6" />
          <path d="M24 38h24l1 12q0 4.5-5 4.5H28q-5 0-5-4.5z" fill={`url(#${shade})`} />
          <path d="M26 42h20" stroke="#f5dca0" strokeDasharray="3 3" strokeWidth="1.3" opacity=".7" />
          <rect x="33" y="36" width="6" height="6" rx="1.5" fill={`url(#${gold})`} stroke="#5a3b18" strokeWidth="1.4" />
          <path d="M29 46h14m-2 0v4" />
        </> : level === 2 ? <>
          <path d="M28 16v-5q8-6 16 0v5" strokeWidth="2.4" />
          <path d="M13 34H8q-2 0-2 3v16q0 4 4 4h7m42-23h5q2 0 2 3v16q0 4-4 4h-7" fill={`url(#${shade})`} />
          <path d="M16 26q0-13 15-13h10q15 0 15 13v29q0 7-7 7H23q-7 0-7-7z" fill={`url(#${body})`} />
          <path d="M16 24h40v10H16zM22 43h28v13H22z" fill={`url(#${shade})`} />
          <path d="M19 20h34" stroke="#9ec0a3" strokeWidth="1.6" opacity=".55" />
          <path d="M28 24v15m16-15v15" strokeWidth="2.2" />
          <rect x="25.5" y="33" width="5" height="5" rx="1.2" fill={`url(#${gold})`} stroke="#5a3b18" strokeWidth="1.3" />
          <rect x="41.5" y="33" width="5" height="5" rx="1.2" fill={`url(#${gold})`} stroke="#5a3b18" strokeWidth="1.3" />
          <path d="M26 48h20m-3 0v4" />
        </> : <>
          <path d="M29 12V8q7-5 14 0v4" strokeWidth="2.4" />
          <path d="M14 23H8q-4 0-4 5v25q0 6 5 6h8m41-36h6q4 0 4 5v25q0 6-5 6h-8" fill={`url(#${shade})`} />
          <path d="M13 18q0-6 7-6h32q7 0 7 6v36q0 9-8 9H21q-8 0-8-9z" fill={`url(#${body})`} />
          <path d="M13 17h46v11H13zM20 42h32v14H20z" fill={`url(#${shade})`} />
          <path d="M17 15h38" stroke="#9ec0a3" strokeWidth="1.6" opacity=".6" />
          <path d="M24 17v21m24-21v21M24 46h24M24 51h24M8 32h5m-5 9h5m46-9h5m-5 9h5" />
          <rect x="30" y="23" width="12" height="10" rx="2" fill={`url(#${gold})`} stroke="#5a3b18" strokeWidth="1.5" />
          <path d="M33 28h6" stroke="#5a3b18" strokeWidth="1.6" />
        </>}
      </g>
    </svg>
  );
}
