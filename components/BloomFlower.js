'use client';

const FLOWER_COLORS = {
  petal: '#e8a4a4',
  petalEdge: '#c0432a',
  pollen: '#e6b85a',
  pollenDark: '#a87a2a',
  stem: '#6b8262',
  ink: '#2a2622',
};

export default function BloomFlower({ stage = 0 }) {
  const s = Math.max(0, Math.min(1, stage));
  const petalCount = 8;
  const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
  const o = ease(s);
  const petalLen = 6 + o * 78;
  const petalWid = 4 + o * 38;
  const petalDist = 4 + o * 18;
  const centerR = 7 + o * 11;
  const stemH = 60 + o * 80;
  const leafScale = 0.2 + o * 0.9;
  const sway = Math.sin(s * Math.PI * 2) * 1.5;

  return (
    <svg className="flower" viewBox="-220 -240 440 480" style={{ transform: `rotate(${sway}deg)` }}>
      <g className="roughen">
        <path
          d={`M 0 ${centerR + 4} Q -3 ${centerR + 40} 2 ${centerR + stemH * 0.4} Q 8 ${centerR + stemH * 0.75} -2 ${centerR + stemH}`}
          stroke={FLOWER_COLORS.stem}
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity={0.85}
        />
        {leafScale > 0.3 && (
          <g transform={`translate(0 ${centerR + stemH * 0.55}) scale(${leafScale})`}>
            <path
              d="M 0 0 Q -40 -8 -56 14 Q -34 12 -8 8 Q -2 6 0 0 Z"
              fill={FLOWER_COLORS.stem}
              fillOpacity=".55"
              stroke={FLOWER_COLORS.stem}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M -52 12 Q -28 8 -6 4" stroke={FLOWER_COLORS.stem} strokeWidth="1.5" strokeOpacity=".6" fill="none" />
          </g>
        )}
        {leafScale > 0.55 && (
          <g transform={`translate(0 ${centerR + stemH * 0.3}) scale(${leafScale * 0.7}) rotate(180)`}>
            <path
              d="M 0 0 Q -36 -6 -50 12 Q -28 10 -6 6 Q -1 4 0 0 Z"
              fill={FLOWER_COLORS.stem}
              fillOpacity=".45"
              stroke={FLOWER_COLORS.stem}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
      <g className="roughen">
        {Array.from({ length: petalCount }).map((_, i) => {
          const angle = (i * 360) / petalCount + 180 / petalCount;
          return (
            <g key={'b' + i} transform={`rotate(${angle}) translate(0 ${-petalDist * 0.85})`}>
              <ellipse
                cx="0"
                cy={-petalLen * 0.45}
                rx={petalWid * 0.9}
                ry={petalLen * 0.55}
                fill={FLOWER_COLORS.petal}
                fillOpacity={0.55 + o * 0.15}
                stroke={FLOWER_COLORS.petalEdge}
                strokeOpacity=".5"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </g>
      <g className="roughen">
        {Array.from({ length: petalCount }).map((_, i) => (
          <g key={'f' + i} transform={`rotate(${i * (360 / petalCount)}) translate(0 ${-petalDist})`}>
            <ellipse
              cx="0"
              cy={-petalLen * 0.45}
              rx={petalWid}
              ry={petalLen * 0.55}
              fill={FLOWER_COLORS.petal}
              fillOpacity={0.78 + o * 0.18}
              stroke={FLOWER_COLORS.petalEdge}
              strokeWidth="1.6"
              strokeOpacity={0.78}
            />
            {o > 0.3 && (
              <path
                d={`M 0 ${-petalLen * 0.05} Q ${petalWid * 0.15} ${-petalLen * 0.4} 0 ${-petalLen * 0.85}`}
                stroke={FLOWER_COLORS.petalEdge}
                strokeOpacity={0.35 * o}
                strokeWidth="1"
                fill="none"
              />
            )}
          </g>
        ))}
      </g>
      <g className="roughen">
        <circle cx="0" cy="0" r={centerR} fill={FLOWER_COLORS.pollen} stroke={FLOWER_COLORS.ink} strokeWidth="1.5" />
        {o > 0.45 &&
          Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            const r = centerR * 0.55;
            return <circle key={'p' + i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={1.4} fill={FLOWER_COLORS.pollenDark} opacity={(o - 0.45) * 1.8} />;
          })}
        {o > 0.6 && <circle cx="-1.5" cy="-1.5" r={centerR * 0.28} fill={FLOWER_COLORS.pollenDark} opacity={(o - 0.6) * 2} />}
      </g>
      {o < 0.12 && (
        <g className="roughen">
          <ellipse cx="0" cy="-6" rx="10" ry="15" fill={FLOWER_COLORS.petal} fillOpacity=".85" stroke={FLOWER_COLORS.petalEdge} strokeWidth="1.5" />
          <path d="M -8 4 Q 0 -2 8 4" stroke={FLOWER_COLORS.stem} strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
