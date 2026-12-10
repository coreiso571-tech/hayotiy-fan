import { useMemo, useState } from 'react';
import { RotateCcw, Zap } from 'lucide-react';
import { formatUzNumber } from '../../types/app';

interface AstronomySpaceLabProps {
  hideQuiz?: boolean;
}

interface CelestialBody {
  id: 'moon' | 'venus' | 'mars' | 'jupiter' | 'saturn';
  name: string;
  subtitle: string;
  gravityMs2: number;
  gravityRatio: number; // relative to Earth (9.81)
  orbitalPeriodYears: number; // 1 planet year in Earth years
  ageNote?: string;
  distanceFromEarthKm: number; // average / typical closest practical distance
  lightTravelLabel: string;
  lightSeconds: number;
  fact: string;
  accentHex: string;
}

const CELESTIAL_BODIES: CelestialBody[] = [
  {
    id: 'moon',
    name: 'Oy',
    subtitle: "Yerning tabiiy yo'ldoshi",
    gravityMs2: 1.62,
    gravityRatio: 0.165,
    orbitalPeriodYears: 1 / 13.37, // ~27.3 days around Earth -> lunar cycles
    ageNote: 'Oy aylanishi (oylik sikl)',
    distanceFromEarthKm: 384_400,
    lightTravelLabel: '1,28 soniya',
    lightSeconds: 1.28,
    fact: "Gravitatsiya 6 baravar past bo'lgani uchun Oyda oddiy sakrash bilan 2–3 metr balandlikka ko'tarilish mumkin.",
    accentHex: '#CBD5E1',
  },
  {
    id: 'venus',
    name: 'Venera',
    subtitle: 'Eng issiq sayyora',
    gravityMs2: 8.87,
    gravityRatio: 0.904,
    orbitalPeriodYears: 0.615,
    distanceFromEarthKm: 41_400_000,
    lightTravelLabel: '2,3 daqiqa',
    lightSeconds: 138,
    fact: "Venera Quyosh atrofini 225 Yer kunida aylanadi, lekin o'z o'qi atrofida sekinroq (243 kun) aylanadi — 1 kuni 1 yilidan uzun!",
    accentHex: '#F59E0B',
  },
  {
    id: 'mars',
    name: 'Mars',
    subtitle: 'Qizil sayyora',
    gravityMs2: 3.72,
    gravityRatio: 0.379,
    orbitalPeriodYears: 1.881,
    distanceFromEarthKm: 78_340_000,
    lightTravelLabel: '4,3 daqiqa',
    lightSeconds: 261,
    fact: "Marsga yuborilgan radio buyruq yorug'lik tezligida ham bir necha daqiqa kechikadi, shuning uchun roverlar mustaqil qaror qabul qiladi.",
    accentHex: '#EF4444',
  },
  {
    id: 'jupiter',
    name: 'Yupiter',
    subtitle: 'Gaz giganti',
    gravityMs2: 24.79,
    gravityRatio: 2.528,
    orbitalPeriodYears: 11.862,
    distanceFromEarthKm: 628_730_000,
    lightTravelLabel: '35 daqiqa',
    lightSeconds: 2097,
    fact: "Yupiterning massasi qolgan barcha sayyoralar massasi yig'indisidan 2,5 baravar katta — u ulkan tortishish maydoniga ega.",
    accentHex: '#FB923C',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    subtitle: 'Halqali gigant',
    gravityMs2: 10.44,
    gravityRatio: 1.065,
    orbitalPeriodYears: 29.457,
    distanceFromEarthKm: 1_275_000_000,
    lightTravelLabel: '71 daqiqa',
    lightSeconds: 4253,
    fact: "Saturn ulkan bo'lsa-da, o'rtacha zichligi suvnikidan past; Quyosh atrofida bir marta aylanishi qariyb 30 Yer yiliga teng.",
    accentHex: '#C084FC',
  },
];

function PlanetArtwork({ id }: { id: CelestialBody['id'] }) {
  if (id === 'moon') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="moonGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#64748B" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="24" fill="url(#moonGrad)" />
        <circle cx="24" cy="26" r="4.5" fill="#475569" fillOpacity="0.45" />
        <circle cx="38" cy="36" r="6" fill="#475569" fillOpacity="0.35" />
        <circle cx="36" cy="22" r="2.8" fill="#475569" fillOpacity="0.4" />
      </svg>
    );
  }
  if (id === 'venus') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="venusGrad" cx="32%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#92400E" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="24" fill="url(#venusGrad)" />
        <path d="M12 26 Q32 20 52 28" stroke="#FEF3C7" strokeOpacity="0.4" strokeWidth="3" fill="none" />
        <path d="M10 38 Q32 44 54 36" stroke="#78350F" strokeOpacity="0.35" strokeWidth="3" fill="none" />
      </svg>
    );
  }
  if (id === 'mars') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="marsGrad" cx="32%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FCA5A5" />
            <stop offset="45%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="24" fill="url(#marsGrad)" />
        <ellipse cx="32" cy="11" rx="8" ry="2.5" fill="#F8FAFC" fillOpacity="0.65" />
        <circle cx="24" cy="36" r="5" fill="#7F1D1D" fillOpacity="0.45" />
        <circle cx="40" cy="28" r="3.5" fill="#991B1B" fillOpacity="0.4" />
      </svg>
    );
  }
  if (id === 'jupiter') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="jupGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="55%" stopColor="#EA580C" />
            <stop offset="100%" stopColor="#7C2D12" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="24" fill="url(#jupGrad)" />
        <path d="M9 24 H55" stroke="#FFEDD5" strokeOpacity="0.45" strokeWidth="3.5" />
        <path d="M8 33 H56" stroke="#9A3412" strokeOpacity="0.5" strokeWidth="3" />
        <path d="M11 42 H53" stroke="#FED7AA" strokeOpacity="0.4" strokeWidth="3" />
        <ellipse cx="40" cy="38" rx="6" ry="3.6" fill="#DC2626" />
      </svg>
    );
  }
  // Saturn with rings
  return (
    <svg viewBox="0 0 76 64" className="w-16 h-14 shrink-0" aria-hidden="true">
      <defs>
        <radialGradient id="saturnGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="55%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#581C87" />
        </radialGradient>
      </defs>
      <ellipse
        cx="38"
        cy="34"
        rx="33"
        ry="9"
        transform="rotate(-16 38 34)"
        fill="none"
        stroke="#D8B4FE"
        strokeWidth="4.5"
        strokeOpacity="0.7"
      />
      <circle cx="38" cy="32" r="18" fill="url(#saturnGrad)" />
      <path
        d="M 8 42 Q 38 48 68 25"
        fill="none"
        stroke="#E9D5FF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export function AstronomySpaceLab(_props: AstronomySpaceLabProps) {
  const [earthWeightKg, setEarthWeightKg] = useState(60);
  const [earthAgeYears, setEarthAgeYears] = useState(15);

  const planetData = useMemo(() => {
    return CELESTIAL_BODIES.map((body) => {
      const weightOnBody = earthWeightKg * body.gravityRatio;
      const ageOnBody = earthAgeYears / body.orbitalPeriodYears;
      return {
        ...body,
        weightOnBody,
        ageOnBody,
      };
    });
  }, [earthWeightKg, earthAgeYears]);

  const handleReset = () => {
    setEarthWeightKg(60);
    setEarthAgeYears(15);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
          <span className="text-purple-400 font-semibold">Astronomiya</span>
          <span aria-hidden="true">·</span>
          <span>Gravitatsiya, orbital davr va yorug'lik tezligi</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] mt-1">
          Kosmosdagi vazn, yosh va Yorug'lik tezligi
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-1.5 max-w-2xl leading-relaxed">
          Yerdagi vazningiz va yoshingizni kiriting — Oy, Mars, Yupiter, Saturn va Veneradagi
          tortishish kuchi hamda orbital yillar sizning ko'rsatkichlaringizni qanday
          o'zgartirishini ko'ring.
        </p>
      </div>

      {/* Control Bar: Earth Weight & Earth Age */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-base font-bold text-[#F8FAFC]">
              Yerdagi ko'rsatkichlaringiz (g = 9,81 m/s² · 1 yil = 365,25 kun)
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Qaytarish
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Weight Control */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="astro-weight" className="font-medium text-[#F8FAFC]">
                Yerdagi vazningiz
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={20}
                  max={150}
                  value={earthWeightKg}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setEarthWeightKg(Math.min(150, Math.max(20, v)));
                  }}
                  aria-label="Yerdagi vazningiz kilogrammda"
                  className="w-16 px-2 py-1 text-right font-mono text-sm font-bold text-purple-300 bg-[#070B14] border border-slate-700 rounded-md tabular-nums focus:outline-none focus:border-purple-400"
                />
                <span className="text-xs text-[#94A3B8]">kg</span>
              </div>
            </div>
            <input
              id="astro-weight"
              type="range"
              min={20}
              max={150}
              step={1}
              value={earthWeightKg}
              onChange={(e) => setEarthWeightKg(Number(e.target.value))}
              className="lab-slider"
              style={{ '--slider-accent': '#A855F7' } as React.CSSProperties}
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
              <span>20 kg</span>
              <span>60 kg</span>
              <span>150 kg</span>
            </div>
          </div>

          {/* Age Control */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="astro-age" className="font-medium text-[#F8FAFC]">
                Yerdagi yoshingiz
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={7}
                  max={80}
                  value={earthAgeYears}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (!Number.isNaN(v)) setEarthAgeYears(Math.min(80, Math.max(7, v)));
                  }}
                  aria-label="Yerdagi yoshingiz yilda"
                  className="w-16 px-2 py-1 text-right font-mono text-sm font-bold text-purple-300 bg-[#070B14] border border-slate-700 rounded-md tabular-nums focus:outline-none focus:border-purple-400"
                />
                <span className="text-xs text-[#94A3B8]">yosh</span>
              </div>
            </div>
            <input
              id="astro-age"
              type="range"
              min={7}
              max={80}
              step={1}
              value={earthAgeYears}
              onChange={(e) => setEarthAgeYears(Number(e.target.value))}
              className="lab-slider"
              style={{ '--slider-accent': '#A855F7' } as React.CSSProperties}
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
              <span>7 yosh</span>
              <span>15 yosh</span>
              <span>80 yosh</span>
            </div>
          </div>
        </div>
      </div>

      {/* Planet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {planetData.map((planet) => (
          <article
            key={planet.id}
            className="bg-slate-900/70 backdrop-blur-md border border-slate-800/80 hover:border-purple-500/50 hover:shadow-[0_0_28px_rgba(168,85,247,0.16)] rounded-2xl p-6 flex flex-col justify-between transition-all duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">{planet.subtitle}</p>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-0.5">
                    {planet.name}
                  </h3>
                  <p className="font-mono text-[11px] text-purple-300/90 mt-1 tabular-nums">
                    g = {formatUzNumber(planet.gravityMs2, 2)} m/s² ({Math.round(planet.gravityRatio * 100)}% Yer)
                  </p>
                </div>
                <PlanetArtwork id={planet.id} />
              </div>

              {/* Weight & Age Readout */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-[#94A3B8]">Vazningiz</p>
                  <p className="font-mono text-2xl font-bold text-[#F8FAFC] tabular-nums mt-0.5">
                    {formatUzNumber(planet.weightOnBody, 1)} <span className="text-sm font-normal text-[#94A3B8]">kg</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#94A3B8]">
                    {planet.id === 'moon' ? 'Oy sikllari' : 'Yoshingiz'}
                  </p>
                  <p className="font-mono text-2xl font-bold text-purple-400 tabular-nums mt-0.5">
                    {planet.ageOnBody >= 10
                      ? formatUzNumber(planet.ageOnBody, 0)
                      : formatUzNumber(planet.ageOnBody, 2)}{' '}
                    <span className="text-sm font-normal text-[#94A3B8]">
                      {planet.id === 'moon' ? 'sikl' : 'yosh'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Light-speed travel time */}
              <div className="mt-4 pt-3.5 border-t border-slate-800/70 flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#94A3B8]">
                  <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                  Yorug'lik yetib borishi
                </span>
                <span className="font-mono font-semibold text-amber-300 tabular-nums">
                  {planet.lightTravelLabel}
                </span>
              </div>
              <p className="font-mono text-[11px] text-slate-500 mt-1 tabular-nums">
                Masofa: ~{formatUzNumber(planet.distanceFromEarthKm)} km
              </p>
            </div>

            <p className="mt-4 pt-3.5 border-t border-slate-800/70 text-xs text-[#94A3B8] leading-relaxed">
              {planet.fact}
            </p>
          </article>
        ))}

        {/* 6th Grid Slot: Light Speed Cosmic Scale Reference Card */}
        <article className="bg-slate-900/70 backdrop-blur-md border border-purple-500/35 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-300">
              <Zap className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Yorug'lik tezligi (c)</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F8FAFC] mt-2">
              299 792 km / soniya
            </h3>
            <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
              Koinotdagi eng yuqori tezlik bo'lsa-da, kosmik masofalar shunchalik kattaki,
              hatto yorug'lik nuri ham sayyoralararo sayohatga daqiqalar sarflaydi.
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                { label: 'Yer → Oy', time: '1,28 soniya', width: '6%' },
                { label: 'Yer → Mars', time: '4,3 daqiqa', width: '20%' },
                { label: 'Quyosh → Yer', time: '8,3 daqiqa', width: '34%' },
                { label: 'Yer → Yupiter', time: '35 daqiqa', width: '68%' },
                { label: 'Yer → Saturn', time: '71 daqiqa', width: '100%' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                    <span className="text-[#94A3B8]">{row.label}</span>
                    <span className="text-purple-300">{row.time}</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-amber-400 rounded-full"
                      style={{ width: row.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 pt-3.5 border-t border-slate-800/80 text-xs text-[#94A3B8]">
            Formula: <span className="font-mono text-[#F8FAFC]">t = S / c</span> — kosmik
            aloqa kechikishini aniq hisoblash qonuni.
          </p>
        </article>
      </div>

    </div>
  );
}
