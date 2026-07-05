import { useId } from 'react';
import type { SceneConfig } from '@/types';
import { ACCENT_HEX, ACCENT_SOFT_HEX } from '@/lib/accents';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Per-domain SVG "mini product poster" for a project card. Each of the 15
 * variants has a bespoke motif so the showcase never repeats one visual — sharp
 * at any resolution. Animation respects reduced motion.
 */
export function ProjectGlyph({ scene }: { scene: SceneConfig }) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/[:]/g, '');
  const c = ACCENT_HEX[scene.accent];
  const s = ACCENT_SOFT_HEX[scene.accent];
  const a = !reduced;

  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id={`bg${uid}`} cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor={c} stopOpacity="0.2" />
          <stop offset="100%" stopColor={c} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`ln${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={s} />
          <stop offset="100%" stopColor={c} />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#bg${uid})`} />
      <Motif variant={scene.variant} c={c} s={s} a={a} uid={uid} />
    </svg>
  );
}

interface MP {
  c: string;
  s: string;
  a: boolean;
  uid: string;
}

function Motif({ variant, c, s, a, uid }: MP & { variant: string }) {
  switch (variant) {
    case 'churn':
      return <Churn c={c} s={s} a={a} uid={uid} />;
    case 'attribution':
      return <Attribution c={c} s={s} a={a} uid={uid} />;
    case 'orbit':
      return <Orbit c={c} s={s} a={a} uid={uid} />;
    case 'mesh':
      return <Mesh c={c} s={s} a={a} uid={uid} />;
    case 'machine':
      return <Machine c={c} s={s} a={a} uid={uid} />;
    case 'org':
      return <Org c={c} s={s} a={a} uid={uid} />;
    case 'forecast':
      return <Forecast c={c} s={s} a={a} uid={uid} />;
    case 'scan':
      return <Scan c={c} s={s} a={a} uid={uid} />;
    case 'lakehouse':
      return <Lakehouse c={c} s={s} a={a} uid={uid} />;
    case 'claims':
      return <Claims c={c} s={s} a={a} uid={uid} />;
    case 'fraud':
      return <Fraud c={c} s={s} a={a} uid={uid} />;
    case 'globe':
      return <Globe c={c} s={s} a={a} uid={uid} />;
    case 'logs':
      return <Logs c={c} s={s} a={a} uid={uid} />;
    case 'revenue':
      return <Revenue c={c} s={s} a={a} uid={uid} />;
    default:
      return <Legal c={c} s={s} a={a} uid={uid} />;
  }
}

const pulse = (a: boolean, dur: string) =>
  a ? <animate attributeName="opacity" values="0.4;1;0.4" dur={dur} repeatCount="indefinite" /> : null;

/* 1 — Churn: retention core with departing nodes + pulse trails */
function Churn({ c, s, a }: MP) {
  const leaving = [
    [22, 30], [180, 26], [24, 112], [184, 110],
  ];
  return (
    <g>
      <circle cx="100" cy="70" r="30" fill="none" stroke={c} strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="100" cy="70" r="9" fill={s} />
      {a && <circle cx="100" cy="70" r="30" fill="none" stroke={c} strokeOpacity="0.5" strokeWidth="1"><animate attributeName="r" values="20;46;20" dur="3.5s" repeatCount="indefinite" /><animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="3.5s" repeatCount="indefinite" /></circle>}
      {leaving.map(([x, y], i) => (
        <g key={i}>
          <line x1="100" y1="70" x2={x} y2={y} stroke={c} strokeOpacity="0.18" strokeDasharray="2 3" />
          <circle cx={x} cy={y} r="2.6" fill={i % 2 ? '#fb7185' : c}>
            {a && <animateMotion dur={`${2.6 + i * 0.5}s`} repeatCount="indefinite" path={`M100 70 L${x} ${y}`} />}
          </circle>
        </g>
      ))}
    </g>
  );
}

/* 2 — Attribution: channel ribbons converging to conversion */
function Attribution({ c, s, a }: MP) {
  const ys = [28, 52, 76, 100];
  const pathFor = (y: number) => `M16 ${y} C 80 ${y}, 110 70, 168 70`;
  return (
    <g>
      {ys.map((y, i) => (
        <path key={i} d={pathFor(y)} fill="none" stroke={c} strokeOpacity="0.3" strokeWidth="1.3" />
      ))}
      {ys.map((y, i) => (
        <circle key={`d${i}`} r="2.4" fill={s}>
          {a && <animateMotion dur={`${2 + i * 0.4}s`} repeatCount="indefinite" path={pathFor(y)} />}
        </circle>
      ))}
      {ys.map((y, i) => <circle key={`n${i}`} cx="16" cy={y} r="3" fill={c} />)}
      <circle cx="168" cy="70" r="11" fill="none" stroke={s} strokeWidth="1.4" />
      <circle cx="168" cy="70" r="5" fill={s}>{pulse(a, '2.4s')}</circle>
    </g>
  );
}

/* 3 — Customer 360: layered identity orbit */
function Orbit({ c, s, a }: MP) {
  const rings = [
    { rx: 70, ry: 26, rot: 0, dur: '9s' },
    { rx: 50, ry: 40, rot: 60, dur: '7s' },
    { rx: 30, ry: 58, rot: 120, dur: '11s' },
  ];
  return (
    <g transform="translate(100 70)">
      {rings.map((r, i) => (
        <g key={i} transform={`rotate(${r.rot})`}>
          <ellipse rx={r.rx} ry={r.ry} fill="none" stroke={c} strokeOpacity="0.25" strokeWidth="1" />
          <circle cx={r.rx} cy="0" r="2.6" fill={s}>
            {a && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={r.dur} repeatCount="indefinite" />}
          </circle>
        </g>
      ))}
      <circle r="10" fill="none" stroke={s} strokeWidth="1.4" />
      <circle r="4" fill={s} />
    </g>
  );
}

/* 4 — Data Mesh: distributed connected blocks */
function Mesh({ c, s, a }: MP) {
  const blocks = [
    [40, 40], [100, 30], [160, 46], [54, 100], [120, 104], [100, 68],
  ];
  return (
    <g>
      <g stroke={c} strokeOpacity="0.22" strokeWidth="1">
        <line x1="40" y1="40" x2="100" y2="68" />
        <line x1="100" y1="30" x2="100" y2="68" />
        <line x1="160" y1="46" x2="100" y2="68" />
        <line x1="54" y1="100" x2="100" y2="68" />
        <line x1="120" y1="104" x2="100" y2="68" />
      </g>
      {blocks.map(([x, y], i) => (
        <rect key={i} x={x - 8} y={y - 6} width="16" height="12" rx="2.5" fill={i === 5 ? s : 'none'} stroke={c} strokeOpacity={i === 5 ? 1 : 0.6} fillOpacity={i === 5 ? 1 : 0.12}>
          {i === 5 ? pulse(a, '2.8s') : null}
        </rect>
      ))}
    </g>
  );
}

/* 5 — Predictive Maintenance: mechanical radial anomaly scanner */
function Machine({ c, s, a }: MP) {
  return (
    <g transform="translate(100 70)">
      <circle r="44" fill="none" stroke={c} strokeOpacity="0.18" strokeWidth="1" />
      <circle r="30" fill="none" stroke={c} strokeOpacity="0.3" strokeWidth="1" />
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i / 12) * Math.PI * 2;
        return <line key={i} x1={Math.cos(ang) * 40} y1={Math.sin(ang) * 40} x2={Math.cos(ang) * 46} y2={Math.sin(ang) * 46} stroke={c} strokeOpacity="0.5" />;
      })}
      <g>
        {a && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite" />}
        <path d="M0 0 L44 0 A44 44 0 0 1 22 38 Z" fill={s} fillOpacity="0.12" />
        <line x1="0" y1="0" x2="44" y2="0" stroke={s} strokeWidth="1.5" />
      </g>
      <circle cx="30" cy="-22" r="3.5" fill="#fb7185">{pulse(a, '1.4s')}</circle>
      <circle r="6" fill={s} />
    </g>
  );
}

/* 6 — People Analytics: human-network pulse map */
function Org({ c, s, a }: MP) {
  const nodes = [
    [100, 34], [54, 70], [146, 70], [40, 106], [76, 108], [124, 108], [160, 106],
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  return (
    <g>
      <g stroke={c} strokeOpacity="0.25" strokeWidth="1">
        {edges.map(([f, t], i) => <line key={i} x1={nodes[f][0]} y1={nodes[f][1]} x2={nodes[t][0]} y2={nodes[t][1]} />)}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 0 ? 7 : 4.5} fill={i === 0 ? s : c} fillOpacity={i === 0 ? 1 : 0.7} />
          {i === 0 && a && <circle cx={x} cy={y} r="7" fill="none" stroke={s} strokeOpacity="0.5"><animate attributeName="r" values="7;16;7" dur="3s" repeatCount="indefinite" /><animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" /></circle>}
        </g>
      ))}
    </g>
  );
}

/* 7 — Demand Forecasting: forecast waves + confidence band */
function Forecast({ c, s, a }: MP) {
  return (
    <g>
      <path d="M10 96 C 50 70, 70 110, 110 78 S 170 60, 192 74 L192 120 L10 120 Z" fill={c} fillOpacity="0.1" />
      <path d="M10 86 C 50 60, 70 100, 110 68 S 170 50, 192 64" fill="none" stroke={s} strokeWidth="2">
        {a && <animate attributeName="d" values="M10 86 C 50 60, 70 100, 110 68 S 170 50, 192 64;M10 80 C 50 100, 70 56, 110 92 S 170 64, 192 74;M10 86 C 50 60, 70 100, 110 68 S 170 50, 192 64" dur="6s" repeatCount="indefinite" />}
      </path>
      <path d="M10 86 C 50 60, 70 100, 110 68 S 170 50, 192 64" fill="none" stroke={c} strokeOpacity="0.3" strokeDasharray="3 3" transform="translate(0 -14)" />
      <circle r="3.5" fill={s}>{a && <animateMotion dur="6s" repeatCount="indefinite" path="M10 86 C 50 60, 70 100, 110 68 S 170 50, 192 64" />}</circle>
    </g>
  );
}

/* 8 — Manufacturing Quality: inspection frame + defect matrix + scan line */
function Scan({ c, s, a }: MP) {
  const cells: Array<[number, number]> = [];
  for (let x = 0; x < 6; x++) for (let y = 0; y < 4; y++) cells.push([54 + x * 18, 26 + y * 22]);
  const defects = [7, 14];
  return (
    <g>
      <rect x="44" y="16" width="112" height="100" rx="4" fill="none" stroke={c} strokeOpacity="0.4" />
      {cells.map(([x, y], i) => (
        <rect key={i} x={x - 6} y={y - 7} width="12" height="14" rx="2" fill={defects.includes(i) ? '#fb7185' : c} fillOpacity={defects.includes(i) ? 0.85 : 0.12} stroke={c} strokeOpacity="0.25">
          {defects.includes(i) ? pulse(a, '1.6s') : null}
        </rect>
      ))}
      <line x1="44" y1="20" x2="156" y2="20" stroke={s} strokeWidth="1.5" strokeOpacity="0.8">
        {a && <animate attributeName="y1" values="20;112;20" dur="3.5s" repeatCount="indefinite" />}
        {a && <animate attributeName="y2" values="20;112;20" dur="3.5s" repeatCount="indefinite" />}
      </line>
    </g>
  );
}

/* 9 — IIoT Lakehouse: stacked data layers + rising telemetry */
function Lakehouse({ c, s, a }: MP) {
  const layers = [
    { y: 98, o: 0.3 }, { y: 74, o: 0.45 }, { y: 50, o: 0.6 },
  ];
  return (
    <g>
      {layers.map((l, i) => (
        <g key={i}>
          <path d={`M60 ${l.y} L100 ${l.y - 14} L140 ${l.y} L100 ${l.y + 14} Z`} fill={c} fillOpacity={l.o * 0.18} stroke={c} strokeOpacity={l.o} strokeWidth="1" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={84 + i * 11} cy="110" r="2.4" fill={s}>
          {a && <animate attributeName="cy" values="112;26;112" dur={`${2.6 + i * 0.6}s`} repeatCount="indefinite" />}
          {a && <animate attributeName="opacity" values="0;1;0" dur={`${2.6 + i * 0.6}s`} repeatCount="indefinite" />}
        </circle>
      ))}
    </g>
  );
}

/* 10 — Healthcare Claims: ECG risk trace with a flagged anomalous beat */
function Claims({ c, s, a }: MP) {
  const ecg =
    'M10 74 L40 74 L48 62 L56 86 L64 74 L92 74 L100 38 L108 106 L116 74 L148 74 L156 64 L164 84 L172 74 L192 74';
  return (
    <g>
      <line x1="10" y1="74" x2="192" y2="74" stroke={c} strokeOpacity="0.15" />
      <path d={ecg} fill="none" stroke={s} strokeWidth="2" strokeLinejoin="round" strokeOpacity="0.9" />
      {/* Anomalous beat — flagged in red with an expanding alert ring. */}
      <path d="M92 74 L100 38 L108 106 L116 74" fill="none" stroke="#fb7185" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="100" cy="38" r="4" fill="none" stroke="#fb7185" strokeWidth="1.4">
        {a && <animate attributeName="r" values="4;11;4" dur="2s" repeatCount="indefinite" />}
        {a && <animate attributeName="stroke-opacity" values="0.9;0;0.9" dur="2s" repeatCount="indefinite" />}
      </circle>
      <circle cx="100" cy="38" r="2.4" fill="#fb7185">{pulse(a, '2s')}</circle>
      <circle r="3" fill={s}>
        {a && <animateMotion dur="4.5s" repeatCount="indefinite" path={ecg} />}
      </circle>
      {/* Medical cross */}
      <path d="M170 22 v16 M162 30 h16" stroke={s} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/* 11 — Fraud Detection: red threat graph + high-speed beam */
function Fraud({ c, a }: MP) {
  const nodes = [
    [40, 44], [86, 30], [130, 50], [60, 96], [110, 100], [160, 80], [100, 66],
  ];
  return (
    <g>
      <g stroke={c} strokeOpacity="0.3" strokeWidth="1">
        <line x1="40" y1="44" x2="100" y2="66" /><line x1="86" y1="30" x2="100" y2="66" /><line x1="130" y1="50" x2="100" y2="66" /><line x1="60" y1="96" x2="100" y2="66" /><line x1="110" y1="100" x2="100" y2="66" /><line x1="160" y1="80" x2="130" y2="50" />
      </g>
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 6 ? 6 : 3.4} fill={i === 6 ? '#fb7185' : c}>{i === 6 ? pulse(a, '1.2s') : null}</circle>)}
      <line x1="10" y1="130" x2="190" y2="20" stroke="#fb7185" strokeWidth="1.5" strokeOpacity="0">
        {a && <animate attributeName="stroke-opacity" values="0;0.9;0" dur="2s" repeatCount="indefinite" />}
      </line>
    </g>
  );
}

/* 12 — ESG: green reasoning graph over a globe mesh */
function Globe({ c, s, a }: MP) {
  return (
    <g transform="translate(100 70)">
      <circle r="40" fill="none" stroke={c} strokeOpacity="0.3" strokeWidth="1" />
      <g stroke={c} strokeOpacity="0.18" fill="none">
        <ellipse rx="40" ry="14" /><ellipse rx="40" ry="26" /><ellipse rx="26" ry="40" /><ellipse rx="14" ry="40" />
        <line x1="-40" y1="0" x2="40" y2="0" />
      </g>
      {[[-22, -18], [18, -10], [10, 26], [-14, 20]].map(([x, y], i) => (
        <g key={i}>
          <line x1="0" y1="0" x2={x} y2={y} stroke={s} strokeOpacity="0.4" />
          <circle cx={x} cy={y} r="3" fill={s}>{pulse(a, `${2 + i * 0.4}s`)}</circle>
        </g>
      ))}
      <circle r="4" fill={s} />
    </g>
  );
}

/* 13 — Log Intelligence: streaming log rails routing into a node */
function Logs({ c, s, a, uid }: MP) {
  const rails = [34, 56, 78, 100];
  return (
    <g>
      {rails.map((y, i) => (
        <g key={i}>
          <line x1="14" y1={y} x2="150" y2={y} stroke={c} strokeOpacity="0.18" />
          <line id={`lg${uid}${i}`} x1="14" y1={y} x2="40" y2={y} stroke={s} strokeWidth="2" strokeOpacity="0.9">
            {a && <animate attributeName="x1" values="14;150;150" dur={`${1.8 + i * 0.3}s`} repeatCount="indefinite" />}
            {a && <animate attributeName="x2" values="40;176;176" dur={`${1.8 + i * 0.3}s`} repeatCount="indefinite" />}
          </line>
          <line x1="150" y1={y} x2="172" y2="70" stroke={c} strokeOpacity="0.25" />
        </g>
      ))}
      <circle cx="178" cy="70" r="9" fill="none" stroke={s} strokeWidth="1.4" />
      <circle cx="178" cy="70" r="4" fill={s}>{pulse(a, '1.6s')}</circle>
    </g>
  );
}

/* 14 — Revenue Intelligence: golden metric flows + ascending bars */
function Revenue({ c, s, a }: MP) {
  const bars = [40, 64, 56, 84, 76, 104];
  return (
    <g>
      {bars.map((h, i) => (
        <rect key={i} x={36 + i * 22} y={120 - h} width="12" height={h} rx="2" fill={c} fillOpacity="0.18" stroke={c} strokeOpacity="0.4">
          {a && <animate attributeName="height" values={`${h * 0.5};${h};${h * 0.5}`} dur={`${3 + i * 0.3}s`} repeatCount="indefinite" />}
          {a && <animate attributeName="y" values={`${120 - h * 0.5};${120 - h};${120 - h * 0.5}`} dur={`${3 + i * 0.3}s`} repeatCount="indefinite" />}
        </rect>
      ))}
      <path d="M42 92 L64 70 L86 78 L108 50 L130 58 L152 30" fill="none" stroke={s} strokeWidth="2" />
      <circle r="3.4" fill={s}>{a && <animateMotion dur="4s" repeatCount="indefinite" path="M42 92 L64 70 L86 78 L108 50 L130 58 L152 30" />}</circle>
    </g>
  );
}

/* 15 — Legal Intelligence: contract document + clause graph */
function Legal({ c, s, a }: MP) {
  return (
    <g>
      <rect x="40" y="24" width="64" height="92" rx="4" fill={c} fillOpacity="0.06" stroke={c} strokeOpacity="0.4" />
      <g stroke={c} strokeOpacity="0.3" strokeWidth="1.4">
        {[38, 50, 62, 74, 86, 98].map((y, i) => <line key={i} x1="50" y1={y} x2={i % 2 ? 86 : 94} y2={y} />)}
      </g>
      {[[140, 40], [168, 64], [138, 92], [170, 104]].map(([x, y], i) => (
        <g key={i}>
          <line x1="104" y1={50 + i * 14} x2={x} y2={y} stroke={s} strokeOpacity="0.35" />
          <circle cx={x} cy={y} r="4" fill="none" stroke={s} strokeWidth="1.4" />
          <circle cx={x} cy={y} r="1.8" fill={s}>{pulse(a, `${2 + i * 0.5}s`)}</circle>
        </g>
      ))}
    </g>
  );
}
