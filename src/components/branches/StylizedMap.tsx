/**
 * Стилизованная тёмная карта-заглушка: сетка улиц, река, станции метро
 * и золотой пин клиники. Детерминирована по seed — у каждой клиники свой «район».
 */
export default function StylizedMap({
  seed,
  clinicName,
  metroLabel,
}: {
  seed: number;
  clinicName: string;
  metroLabel: string;
}) {
  // Детерминированный псевдослучайный генератор
  let s = seed * 9301 + 49297;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const vStreets = Array.from({ length: 7 }, (_, i) => 60 + i * 110 + Math.round(rnd() * 34));
  const hStreets = Array.from({ length: 5 }, (_, i) => 50 + i * 95 + Math.round(rnd() * 30));
  const avenueY = 120 + Math.round(rnd() * 160);
  const riverX = 520 + Math.round(rnd() * 120);
  const pinX = 250 + Math.round(rnd() * 180);
  const pinY = 170 + Math.round(rnd() * 90);
  const metro = [
    { x: pinX - 165, y: pinY + 62, line: "#E8163C", label: metroLabel },
    { x: pinX + 150, y: pinY - 60, line: "#007350", label: "" },
    { x: pinX - 190, y: pinY - 30, line: "#F58C1E", label: "" },
  ];

  return (
    <div className="relative h-64 w-full overflow-hidden lg:h-full lg:min-h-[320px]" role="img" aria-label={`Карта розташування — ${clinicName}`}>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <radialGradient id={`mglow-${seed}`} cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#1C212B" />
            <stop offset="100%" stopColor="#0D1016" />
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill={`url(#mglow-${seed})`} />

        {/* река */}
        <path
          d={`M ${riverX} -20 C ${riverX - 90} 140, ${riverX + 120} 300, ${riverX - 40} 520`}
          fill="none"
          stroke="#00D2FF"
          strokeOpacity="0.10"
          strokeWidth="56"
          strokeLinecap="round"
        />

        {/* сетка улиц */}
        {vStreets.map((x, i) => (
          <line key={`v${i}`} x1={x} y1="0" x2={x} y2="500" stroke="#E2E8F0" strokeOpacity={i === 3 ? 0.14 : 0.06} strokeWidth={i === 3 ? 5 : 2} />
        ))}
        {hStreets.map((y, i) => (
          <line key={`h${i}`} x1="0" y1={y} x2="800" y2={y} stroke="#E2E8F0" strokeOpacity="0.06" strokeWidth="2" />
        ))}
        {/* проспект */}
        <line x1="0" y1={avenueY} x2="800" y2={avenueY + 60} stroke="#E2E8F0" strokeOpacity="0.16" strokeWidth="7" />
        <line x1="0" y1={avenueY + 120} x2="800" y2={avenueY + 90} stroke="#E2E8F0" strokeOpacity="0.10" strokeWidth="4" />

        {/* кварталы-акценты */}
        <rect x={pinX - 130} y={pinY - 90} width="70" height="46" rx="6" fill="#E2E8F0" opacity="0.05" />
        <rect x={pinX + 60} y={pinY + 30} width="90" height="56" rx="6" fill="#E2E8F0" opacity="0.05" />
        <rect x={pinX + 20} y={pinY - 120} width="56" height="40" rx="6" fill="#E2E8F0" opacity="0.04" />

        {/* метро */}
        {metro.map((m, i) => (
          <g key={`m${i}`}>
            <circle cx={m.x} cy={m.y} r="9" fill="#0D1016" stroke={m.line} strokeWidth="3" />
            <text x={m.x} y={m.y + 3.5} textAnchor="middle" fontSize="10" fontWeight="bold" fill={m.line} fontFamily="Arial, sans-serif">
              М
            </text>
            {m.label && (
              <text x={m.x} y={m.y + 26} textAnchor="middle" fontSize="13" fill="#94A3B8" fontFamily="Arial, sans-serif">
                {m.label}
              </text>
            )}
          </g>
        ))}

        {/* пин клиники */}
        <g transform={`translate(${pinX} ${pinY})`}>
          <circle r="26" fill="#D4AF37" opacity="0.16">
            <animate attributeName="r" values="18;34;18" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.28;0;0.28" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path
            d="M0 -34 C -17 -34 -26 -22 -26 -10 C -26 4 -12 14 0 30 C 12 14 26 4 26 -10 C 26 -22 17 -34 0 -34 Z"
            fill="#D4AF37"
          />
          <circle cy="-10" r="9" fill="#0F1115" />
          <text y="-6" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#D4AF37" fontFamily="Arial, sans-serif">
            Z
          </text>
        </g>
        <text x={pinX} y={pinY + 56} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#FAFAFA" fontFamily="Arial, sans-serif">
          {clinicName}
        </text>
      </svg>

      {/* виньетка к краям карточки */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(13,16,22,0.7))]" />
    </div>
  );
}
