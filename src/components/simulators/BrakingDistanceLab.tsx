import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, RotateCcw, ShieldAlert } from 'lucide-react';
import { formatUzNumber } from '../../types/app';

interface BrakingDistanceLabProps {
  hideQuiz?: boolean;
}

type RoadSurfaceId = 'dry' | 'wet' | 'ice';

interface RoadSurface {
  id: RoadSurfaceId;
  label: string;
  mu: number;
  description: string;
  roadFill: string;
  laneColor: string;
  skidColor: string;
}

const ROAD_SURFACES: RoadSurface[] = [
  {
    id: 'dry',
    label: 'Quruq asfalt',
    mu: 0.7,
    description: "Shina va asfalt o'rtasida yuqori ishqalanish — eng qisqa tormoz yo'li.",
    roadFill: '#111827',
    laneColor: '#475569',
    skidColor: '#06B6D4',
  },
  {
    id: 'wet',
    label: "Ho'l asfalt",
    mu: 0.4,
    description: "Suv qatlami ishqalanishni qariyb 2 baravar kamaytiradi, sirpanish kuchayadi.",
    roadFill: '#0C1E33',
    laneColor: '#38BDF8',
    skidColor: '#F59E0B',
  },
  {
    id: 'ice',
    label: 'Muzlama',
    mu: 0.15,
    description: "Ishqalanish juda past — avtomobil muz ustida xavfli darajada uzoq sirpanadi.",
    roadFill: '#172554',
    laneColor: '#93C5FD',
    skidColor: '#F43F5E',
  },
];

const GRAVITY = 9.81;

export function BrakingDistanceLab(_props: BrakingDistanceLabProps) {
  const [speedKmh, setSpeedKmh] = useState(60);
  const [surfaceId, setSurfaceId] = useState<RoadSurfaceId>('dry');
  const [isTestingBrake, setIsTestingBrake] = useState(false);

  const surface = ROAD_SURFACES.find((s) => s.id === surfaceId) ?? ROAD_SURFACES[0];

  const physics = useMemo(() => {
    const speedMs = speedKmh / 3.6;
    const distanceM = (speedMs * speedMs) / (2 * surface.mu * GRAVITY);
    const brakingTimeS = speedMs / (surface.mu * GRAVITY);

    let maxScale = 120;
    if (distanceM > 300) maxScale = 560;
    else if (distanceM > 120) maxScale = 300;
    else if (distanceM > 60) maxScale = 140;
    else maxScale = 80;

    const fillPercent = Math.min(100, (distanceM / maxScale) * 100);

    let riskLevel: 'safe' | 'caution' | 'danger' | 'extreme' = 'safe';
    let riskLabel = 'Nazorat ostidagi masofa';
    let riskAdvice =
      "Shahar ichida xavfsiz oraliq saqlanganda o'z vaqtida to'xtash mumkin.";

    if (distanceM >= 100) {
      riskLevel = 'extreme';
      riskLabel = "O'ta xavfli masofa";
      riskAdvice = `To'xtash yo'li ${formatUzNumber(distanceM, 1)} metr — bu futbol maydoni uzunligining ${Math.round(
        (distanceM / 105) * 100
      )}% iga teng! Bunday sharoitda tezlikni keskin pasaytirish shart.`;
    } else if (distanceM >= 45) {
      riskLevel = 'danger';
      riskLabel = 'Yuqori xavf darajasi';
      riskAdvice =
        "To'satdan to'siq chiqqanda avtomobilni to'xtatib qolish juda qiyin. Shahar ko'chalarida bu tezlik xavfli.";
    } else if (distanceM >= 20) {
      riskLevel = 'caution';
      riskLabel = "Ehtiyot bo'ling";
      riskAdvice =
        "Piyodalar o'tish joyi va chorrahalarga yaqinlashganda oldindan tezlikni kamaytirish zarur.";
    }

    return {
      speedMs,
      distanceM,
      brakingTimeS,
      maxScale,
      fillPercent,
      riskLevel,
      riskLabel,
      riskAdvice,
    };
  }, [speedKmh, surface.mu]);

  const handleRunAnimation = () => {
    setIsTestingBrake(false);
    requestAnimationFrame(() => {
      setIsTestingBrake(true);
    });
  };

  const handleReset = () => {
    setSpeedKmh(60);
    setSurfaceId('dry');
    setIsTestingBrake(false);
  };

  const trackStartX = 52;
  const trackUsableW = 540;
  const stopX = trackStartX + (physics.fillPercent / 100) * trackUsableW;

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((fraction) => ({
    x: trackStartX + fraction * trackUsableW,
    meters: Math.round(physics.maxScale * fraction),
  }));

  const warningStyles = {
    safe: {
      container: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-100',
      iconColor: 'text-emerald-400',
      titleColor: 'text-emerald-300',
    },
    caution: {
      container: 'bg-amber-500/10 border-amber-500/30 text-amber-100',
      iconColor: 'text-amber-400',
      titleColor: 'text-amber-300',
    },
    danger: {
      container: 'bg-orange-500/10 border-orange-500/35 text-orange-100',
      iconColor: 'text-orange-400',
      titleColor: 'text-orange-300',
    },
    extreme: {
      container: 'bg-rose-500/15 border-rose-500/40 text-rose-100',
      iconColor: 'text-rose-400',
      titleColor: 'text-rose-300',
    },
  }[physics.riskLevel];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
          <span className="text-cyan-400 font-semibold">Fizika</span>
          <span aria-hidden="true">·</span>
          <span>Kinematika, ishqalanish va yo'l xavfsizligi</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] mt-1">
          Avtomobilning tormoz yo'li simulyatori
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-1.5 max-w-2xl leading-relaxed">
          Avtomobil tezligi va yo'l holatini o'zgartiring. Tormoz bosilgandan so'ng mashina
          to'liq to'xtaguncha necha metr yurishini jonli ravishda kuzating.
        </p>
      </div>

      {/* Two-zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Visual Stage (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-7">
          {/* Metrics Strip */}
          <div className="grid grid-cols-3 gap-4 pb-6 border-b border-slate-800/80">
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Tormoz yo'li (S)</p>
              <p
                className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums mt-1 ${
                  physics.riskLevel === 'extreme'
                    ? 'text-rose-400'
                    : physics.riskLevel === 'danger'
                    ? 'text-orange-400'
                    : 'text-cyan-400'
                }`}
              >
                {formatUzNumber(physics.distanceM, 1)} m
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Tezlik (m/s)</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-[#F8FAFC] tabular-nums mt-1">
                {formatUzNumber(physics.speedMs, 1)}
              </p>
              <p className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                {speedKmh} km/soat
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#94A3B8]">To'xtash vaqti (t)</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-[#F8FAFC] tabular-nums mt-1">
                {formatUzNumber(physics.brakingTimeS, 1)} s
              </p>
              <p className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                μ = {surface.mu.toString().replace('.', ',')}
              </p>
            </div>
          </div>

          {/* Interactive Dark-Mode Road & Car SVG Stage */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-[#94A3B8]">
                Yo'l holati: <strong className="text-[#F8FAFC]">{surface.label}</strong> (shkala: 0 – {physics.maxScale} m)
              </span>
              <button
                type="button"
                onClick={handleRunAnimation}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap shadow-[0_0_16px_rgba(6,182,212,0.35)]"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Tormozni sinash
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#070B14]">
              <svg
                viewBox="0 0 650 185"
                className="w-full h-auto"
                role="img"
                aria-label={`${speedKmh} km/soat tezlikda ${surface.label} yo'lida tormoz yo'li ${formatUzNumber(
                  physics.distanceM,
                  1
                )} metr`}
              >
                {/* Night Sky Horizon */}
                <rect x="0" y="0" width="650" height="58" fill="#090F1E" />

                {/* Subtle rain streaks for wet road */}
                {surfaceId === 'wet' && (
                  <g stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.2">
                    {[60, 120, 185, 250, 315, 380, 445, 510, 575].map((rx) => (
                      <line key={rx} x1={rx} y1="8" x2={rx - 8} y2="44" />
                    ))}
                  </g>
                )}

                {/* Ice crystal reflections */}
                {surfaceId === 'ice' && (
                  <g fill="#60A5FA" fillOpacity="0.22">
                    <polygon points="110,68 150,68 130,128" />
                    <polygon points="310,68 358,68 334,128" />
                    <polygon points="500,68 545,68 522,128" />
                  </g>
                )}

                {/* Road band */}
                <rect x="0" y="58" width="650" height="82" fill={surface.roadFill} />

                {/* Dashed lane centerline */}
                <line
                  x1="0"
                  y1="99"
                  x2="650"
                  y2="99"
                  stroke={surface.laneColor}
                  strokeWidth="2"
                  strokeDasharray="14 14"
                  strokeOpacity="0.55"
                />

                {/* Braking Start Line */}
                <line
                  x1={trackStartX}
                  y1="58"
                  x2={trackStartX}
                  y2="140"
                  stroke="#E2E8F0"
                  strokeWidth="2"
                />
                <text
                  x={trackStartX}
                  y="44"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="10.5"
                  fontFamily="DM Sans, sans-serif"
                  fontWeight="600"
                >
                  Tormoz bosildi
                </text>

                {/* Active Neon Braking Track */}
                <rect
                  x={trackStartX}
                  y="89"
                  width={Math.max(4, stopX - trackStartX)}
                  height="20"
                  rx="4"
                  fill={surface.skidColor}
                  fillOpacity="0.28"
                />
                <line
                  x1={trackStartX}
                  y1="94"
                  x2={stopX}
                  y2="94"
                  stroke={surface.skidColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <line
                  x1={trackStartX}
                  y1="104"
                  x2={stopX}
                  y2="104"
                  stroke={surface.skidColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Stop vertical dashed line */}
                <line
                  x1={stopX}
                  y1="58"
                  x2={stopX}
                  y2="140"
                  stroke={surface.skidColor}
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                {/* Distance callout */}
                <text
                  x={Math.min(595, Math.max(trackStartX + 38, stopX))}
                  y="44"
                  textAnchor="middle"
                  fill={surface.skidColor}
                  fontSize="12.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="700"
                >
                  {formatUzNumber(physics.distanceM, 1)} m
                </text>

                {/* Car Graphic */}
                <g
                  key={isTestingBrake ? `anim-${speedKmh}-${surfaceId}` : 'static'}
                  style={{
                    transform: `translateX(${stopX - 46}px)`,
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {isTestingBrake && (
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      from={`${trackStartX - 46} 0`}
                      to={`${stopX - 46} 0`}
                      dur={`${Math.min(2.2, Math.max(0.65, physics.brakingTimeS * 0.35))}s`}
                      calcMode="spline"
                      keySplines="0.16 1 0.3 1"
                      fill="freeze"
                    />
                  )}
                  <ellipse cx="24" cy="116" rx="23" ry="4" fill="#000000" fillOpacity="0.5" />
                  <rect x="2" y="84" width="44" height="24" rx="7" fill="#06B6D4" stroke="#E0F2FE" strokeWidth="1.3" />
                  <path d="M 13 87 L 31 87 L 36 105 L 10 105 Z" fill="#070B14" fillOpacity="0.8" />
                  <rect x="0.5" y="87" width="3" height="6" rx="1" fill="#F43F5E" />
                  <rect x="0.5" y="99" width="3" height="6" rx="1" fill="#F43F5E" />
                  <rect x="44" y="87" width="2.5" height="5" rx="1" fill="#FEF08A" />
                  <rect x="44" y="100" width="2.5" height="5" rx="1" fill="#FEF08A" />
                </g>

                {/* Dark Meter Ruler */}
                <rect x="0" y="140" width="650" height="45" fill="#0B1120" />
                <line x1={trackStartX} y1="152" x2={trackStartX + trackUsableW} y2="152" stroke="#334155" strokeWidth="1.5" />
                {ticks.map((tick) => (
                  <g key={tick.meters}>
                    <line x1={tick.x} y1="147" x2={tick.x} y2="157" stroke="#64748B" strokeWidth="1.2" />
                    <text
                      x={tick.x}
                      y="172"
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="11"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {tick.meters} m
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Safety Warning Alert */}
          <div
            className={`mt-5 p-4 rounded-xl border flex items-start gap-3 text-sm ${warningStyles.container}`}
          >
            {physics.riskLevel === 'safe' ? (
              <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${warningStyles.iconColor}`} aria-hidden="true" />
            ) : physics.riskLevel === 'extreme' ? (
              <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${warningStyles.iconColor}`} aria-hidden="true" />
            ) : (
              <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${warningStyles.iconColor}`} aria-hidden="true" />
            )}
            <div>
              <p className={`font-semibold ${warningStyles.titleColor}`}>{physics.riskLabel}</p>
              <p className="mt-0.5 opacity-90 leading-relaxed">{physics.riskAdvice}</p>
            </div>
          </div>

          {/* Formula Strip */}
          <div className="mt-5 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="font-mono text-[#F8FAFC] tabular-nums">
              <span className="text-[#94A3B8]">Formula: </span>
              <span>
                S = v² / (2·μ·g) = {formatUzNumber(physics.speedMs, 1)}² / (2 ·{' '}
                {surface.mu.toString().replace('.', ',')} · 9,81) ={' '}
                <strong className="text-cyan-400">{formatUzNumber(physics.distanceM, 1)} m</strong>
              </span>
            </div>
            <span className="text-xs text-[#94A3B8] font-mono">g = 9,81 m/s²</span>
          </div>
        </div>

        {/* Right Control Deck (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#F8FAFC]">
              Haydash sharoitlari
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Qaytarish
            </button>
          </div>

          {/* Speed Slider */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="brake-speed" className="font-medium text-[#F8FAFC]">
                Avtomobil tezligi
              </label>
              <span className="font-mono font-semibold text-cyan-400 tabular-nums">
                {speedKmh} km/soat
              </span>
            </div>
            <input
              id="brake-speed"
              type="range"
              min={20}
              max={140}
              step={5}
              value={speedKmh}
              onChange={(e) => {
                setSpeedKmh(Number(e.target.value));
                setIsTestingBrake(false);
              }}
              className="lab-slider"
              style={{ '--slider-accent': '#06B6D4' } as React.CSSProperties}
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
              <span>20 km/s</span>
              <span>60 (shahar)</span>
              <span>140 km/s</span>
            </div>
          </div>

          {/* Road Condition Selection */}
          <div>
            <p className="text-sm font-medium text-[#F8FAFC] mb-2.5">Yo'l holatini tanlang</p>
            <div className="space-y-2">
              {ROAD_SURFACES.map((item) => {
                const active = item.id === surfaceId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSurfaceId(item.id);
                      setIsTestingBrake(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-colors duration-150 flex items-center justify-between gap-3 ${
                      active
                        ? 'border-cyan-400/70 bg-cyan-500/15 text-[#F8FAFC]'
                        : 'border-slate-800 bg-slate-950/50 hover:bg-slate-800/70 text-[#F8FAFC]'
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                      μ = {item.mu.toString().replace('.', ',')}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#94A3B8] mt-3 leading-relaxed">{surface.description}</p>
          </div>

          {/* Physics Insight */}
          <div className="pt-5 border-t border-slate-800/80 text-xs text-[#94A3B8] space-y-2 leading-relaxed">
            <p className="font-semibold text-[#F8FAFC]">Nima uchun tezlik kvadrati muhim?</p>
            <p>
              Avtomobilning kinetik energiyasi tezlik kvadratiga (v²) bog'liq. Shuning uchun
              tezlikni 60 dan 120 km/soatga oshirsangiz, mashina 2 baravar emas,{' '}
              <strong className="text-cyan-300">4 baravar uzoqroqda</strong> to'xtaydi.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
