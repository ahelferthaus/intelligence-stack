import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import {
  rollingCorr,
  corrMatrices,
  corrMatrixDates,
  themeOrder,
  themeMeta,
  corrToSemis,
  corrAsOf,
} from '@/data/correlation';
import { IllustrativeNote } from '@/components/Compliance';

const ACCENT = '#FF8A4C';
const CY = '#22D3EE';

function cellColor(v: number | null): string {
  if (v === null || Number.isNaN(v)) return 'rgba(74,94,120,0.15)';
  const c = Math.max(0, Math.min(1, v));
  return `rgba(34,211,238,${(0.12 + c * 0.85).toFixed(3)})`;
}

export default function CorrelationExhibit() {
  const [win, setWin] = useState<'early' | 'latest'>('latest');
  const [hover, setHover] = useState<{ i: number; j: number } | null>(null);
  const matrix = corrMatrices[win];
  const asOf = win === 'early' ? corrMatrixDates.early : corrMatrixDates.latest;

  const hoverText = !hover
    ? 'Hover a cell to read a pair.'
    : `${themeMeta[themeOrder[hover.i]].name}  ↔  ${themeMeta[themeOrder[hover.j]].name}: ${
        matrix[hover.i][hover.j] === null ? 'n/a' : (matrix[hover.i][hover.j] as number).toFixed(2)
      }`;

  return (
    <div className="space-y-4">
      {/* Rolling line */}
      <div className="glass-card p-5">
        <p className="font-mono text-overline uppercase text-[#8B9DB8]">
          120-day rolling average pairwise correlation
        </p>
        <div className="mt-3" style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <LineChart data={rollingCorr} margin={{ top: 8, right: 14, left: -14, bottom: 0 }}>
              <CartesianGrid stroke="#16263a" vertical={false} />
              <XAxis
                dataKey="t"
                tick={{ fill: '#4A5E78', fontSize: 11 }}
                tickFormatter={(t) => String(t).slice(0, 4)}
                minTickGap={44}
              />
              <YAxis domain={[0, 1]} tick={{ fill: '#4A5E78', fontSize: 11 }} width={34} />
              <Tooltip
                contentStyle={{ background: '#08101E', border: '1px solid rgba(0,212,255,0.2)', borderRadius: 8 }}
                labelStyle={{ color: '#8B9DB8' }}
                formatter={(value) => [Number(value).toFixed(2), 'avg corr']}
              />
              <Line type="monotone" dataKey="v" stroke={CY} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="font-body text-[13px] text-[#8B9DB8] mt-2">
          Correlations spike in macro shocks (2020, 2022) and have since eased toward ~0.45. Outside
          those shocks, the themes increasingly move on their own drivers — they are diversifying
          choices, not one trade.
        </p>
      </div>

      {/* Matrix */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <p className="font-mono text-overline uppercase text-[#8B9DB8]">Pairwise correlation matrix</p>
          <div className="flex gap-2">
            {(['early', 'latest'] as const).map((w) => (
              <button
                key={w}
                onClick={() => setWin(w)}
                className="rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.07em] transition-all"
                style={
                  win === w
                    ? { borderColor: ACCENT, backgroundColor: `${ACCENT}1f`, color: ACCENT }
                    : { borderColor: 'rgba(0,212,255,0.1)', color: '#8B9DB8' }
                }
              >
                {w === 'early' ? 'Late 2020' : 'Latest'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <div
            className="inline-grid"
            style={{ gridTemplateColumns: `46px repeat(${themeOrder.length}, 46px)` }}
            onMouseLeave={() => setHover(null)}
          >
            <div />
            {themeOrder.map((t) => (
              <div key={`h-${t}`} className="text-center font-mono text-[10px] text-[#8B9DB8] pb-1">
                {t}
              </div>
            ))}
            {themeOrder.flatMap((rt, i) => [
              <div
                key={`r-${rt}`}
                className="flex items-center justify-end pr-2 font-mono text-[10px] text-[#8B9DB8]"
              >
                {rt}
              </div>,
              ...themeOrder.map((ct, j) => {
                const v = matrix[i][j];
                const isHover = hover !== null && (hover.i === i || hover.j === j);
                return (
                  <div
                    key={`${rt}-${ct}`}
                    onMouseEnter={() => setHover({ i, j })}
                    className="h-[46px] flex items-center justify-center font-mono text-[10px] cursor-default"
                    style={{
                      background: cellColor(v),
                      color: v !== null && v >= 0.55 ? '#04101a' : '#E8EDF5',
                      outline: isHover ? '1px solid #FF8A4C' : 'none',
                    }}
                  >
                    {v === null ? '' : v.toFixed(2)}
                  </div>
                );
              }),
            ])}
          </div>
        </div>
        <p className="font-mono text-[12px] mt-3" style={{ color: ACCENT }}>
          {hoverText}
        </p>
        <p className="font-body text-[13px] text-[#8B9DB8] mt-2">
          Toggle between late 2020 and today. In 2020 almost everything moved together; today the grid
          is far cooler — the themes have decoupled. Window ending {asOf}; latest data {corrAsOf}.
        </p>
      </div>

      {/* Correlation to semis */}
      <div className="glass-card p-5">
        <p className="font-mono text-overline uppercase text-[#8B9DB8]">
          Correlation to semiconductors (the AI core): late 2020 → latest
        </p>
        <div className="mt-4 space-y-2.5">
          {corrToSemis.map((d) => (
            <div key={d.code} className="flex items-center gap-3">
              <span className="w-44 shrink-0 font-body text-[13px] text-[#C7D2E0]">{d.name}</span>
              <span className="font-mono text-[12px] text-[#8B9DB8] w-9 text-right">{d.y2020.toFixed(2)}</span>
              <span className="text-[#4A5E78]">→</span>
              <span className="font-mono text-[12px] w-9" style={{ color: d.color }}>
                {d.latest.toFixed(2)}
              </span>
              <div className="flex-1 h-2 rounded-full bg-[rgba(74,94,120,0.18)] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.max(0, Math.min(1, d.latest)) * 100}%`, backgroundColor: d.color }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="font-body text-[13px] text-[#8B9DB8] mt-3">
          Only <span style={{ color: ACCENT }}>energy &amp; infrastructure</span> stayed bonded to
          semiconductors — software, fintech, and consumer all decoupled. The power layer remains the
          anchor of the AI trade.
        </p>
      </div>

      <IllustrativeNote />
    </div>
  );
}
