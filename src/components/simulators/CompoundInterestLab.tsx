import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RotateCcw } from 'lucide-react';
import { formatUzNumber } from '../../types/app';

interface CompoundInterestLabProps {
  hideQuiz?: boolean;
}

interface YearPoint {
  year: number;
  label: string;
  simple: number;
  compound: number;
  difference: number;
}

const PRESETS = [
  { label: "O'quvchi jamg'armasi", principalMln: 5, rate: 16, years: 8 },
  { label: 'Oila omonati', principalMln: 15, rate: 20, years: 10 },
  { label: 'Uzoq muddatli reja', principalMln: 10, rate: 22, years: 20 },
];

export function CompoundInterestLab(_props: CompoundInterestLabProps) {
  const [principalMln, setPrincipalMln] = useState(10);
  const [annualRate, setAnnualRate] = useState(18);
  const [years, setYears] = useState(10);

  const chartData = useMemo<YearPoint[]>(() => {
    const r = annualRate / 100;
    const points: YearPoint[] = [];
    for (let t = 0; t <= years; t++) {
      const simple = principalMln * (1 + r * t);
      const compound = principalMln * Math.pow(1 + r, t);
      points.push({
        year: t,
        label: `${t}-yil`,
        simple: Number(simple.toFixed(2)),
        compound: Number(compound.toFixed(2)),
        difference: Number((compound - simple).toFixed(2)),
      });
    }
    return points;
  }, [principalMln, annualRate, years]);

  const finalPoint = chartData[chartData.length - 1];
  const compoundSum = Math.round(finalPoint.compound * 1_000_000);
  const simpleSum = Math.round(finalPoint.simple * 1_000_000);
  const extraGain = Math.max(0, compoundSum - simpleSum);
  const netProfit = Math.max(0, compoundSum - principalMln * 1_000_000);
  const multiplier = (finalPoint.compound / principalMln).toFixed(1).replace('.', ',');

  const handleReset = () => {
    setPrincipalMln(10);
    setAnnualRate(18);
    setYears(10);
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
          <span className="text-indigo-400 font-semibold">Matematika</span>
          <span aria-hidden="true">·</span>
          <span>Moliyaviy savodxonlik va eksponensial o'sish</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] mt-1">
          Murakkab foiz va Jamg'arma laboratoriyasi
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-1.5 max-w-2xl leading-relaxed">
          Oddiy foizda foyda faqat boshlang'ich summadan hisoblanadi. Murakkab foizda esa har
          yili to'plangan foydaning o'zi ham yangi foiz olib kelib, mablag'ingizni tezroq
          ko'paytiradi.
        </p>
      </div>

      {/* Two-zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top Stage (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-7">
          {/* Primary Readout Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-6 border-b border-slate-800/80">
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Murakkab foiz yakuni</p>
              <p className="font-mono text-2xl font-bold text-indigo-400 tabular-nums mt-1">
                {formatUzNumber(finalPoint.compound, 1)} mln
              </p>
              <p className="font-mono text-xs text-[#94A3B8] tabular-nums mt-0.5">
                Sof foyda: +{formatUzNumber(netProfit)} so'm
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Oddiy foiz yakuni</p>
              <p className="font-mono text-2xl font-bold text-[#F8FAFC] tabular-nums mt-1">
                {formatUzNumber(finalPoint.simple, 1)} mln
              </p>
              <p className="font-mono text-xs text-[#94A3B8] tabular-nums mt-0.5">
                {formatUzNumber(simpleSum)} so'm
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Murakkab foiz ustunligi</p>
              <p className="font-mono text-2xl font-bold text-emerald-400 tabular-nums mt-1">
                +{formatUzNumber(finalPoint.difference, 1)} mln
              </p>
              <p className="font-mono text-xs text-[#94A3B8] tabular-nums mt-0.5">
                +{formatUzNumber(extraGain)} so'm ko'proq
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5 mb-3">
            <p className="text-xs font-medium text-[#94A3B8]">
              Yillar bo'yicha jamg'arma o'sishi (mln so'm)
            </p>
            <div className="flex items-center gap-5 text-xs font-medium text-[#94A3B8]">
              <span className="inline-flex items-center gap-2">
                <span className="w-3 h-0.5 bg-indigo-400 inline-block shadow-[0_0_8px_#6366F1]" aria-hidden="true" />
                Murakkab foiz
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="w-3 h-0.5 border-t-2 border-dashed border-slate-500 inline-block"
                  aria-hidden="true"
                />
                Oddiy foiz
              </span>
            </div>
          </div>

          {/* Neon Dark Recharts AreaChart */}
          <div className="h-[300px] sm:h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
              >
                <defs>
                  <linearGradient id="neonIndigoFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.38} />
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: '#94A3B8', fontFamily: 'IBM Plex Mono, monospace' }}
                  axisLine={{ stroke: '#1E293B' }}
                  tickLine={false}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#94A3B8', fontFamily: 'IBM Plex Mono, monospace' }}
                  axisLine={false}
                  tickLine={false}
                  width={54}
                  tickFormatter={(v: number) => `${v}`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const data = payload[0].payload as YearPoint;
                    return (
                      <div className="bg-[#0F172A]/95 backdrop-blur-md border border-slate-700 rounded-xl shadow-2xl p-3.5 text-xs">
                        <p className="font-display font-bold text-[#F8FAFC] mb-2">{label}</p>
                        <div className="space-y-1 font-mono tabular-nums">
                          <div className="flex items-center justify-between gap-5">
                            <span className="text-indigo-400">Murakkab foiz:</span>
                            <span className="font-semibold text-[#F8FAFC]">
                              {formatUzNumber(data.compound, 2)} mln so'm
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-5">
                            <span className="text-[#94A3B8]">Oddiy foiz:</span>
                            <span className="font-semibold text-[#F8FAFC]">
                              {formatUzNumber(data.simple, 2)} mln so'm
                            </span>
                          </div>
                          <div className="pt-1.5 mt-1.5 border-t border-slate-800 flex items-center justify-between gap-5">
                            <span className="text-emerald-400">Farq:</span>
                            <span className="font-semibold text-emerald-400">
                              +{formatUzNumber(data.difference, 2)} mln so'm
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="compound"
                  name="Murakkab foiz"
                  stroke="#6366F1"
                  strokeWidth={2.8}
                  fill="url(#neonIndigoFill)"
                  activeDot={{ r: 5, fill: '#818CF8', stroke: '#0F172A', strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="simple"
                  name="Oddiy foiz"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="transparent"
                  activeDot={{ r: 4, fill: '#94A3B8', stroke: '#0F172A', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Live Formula Strip */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="font-mono text-[#F8FAFC] tabular-nums">
              <span className="text-[#94A3B8]">Formula: </span>
              <span>
                A = {principalMln} · (1 + {(annualRate / 100).toFixed(2).replace('.', ',')})
                <sup>{years}</sup> ={' '}
                <strong className="text-indigo-400">
                  {formatUzNumber(finalPoint.compound, 2)} mln
                </strong>
              </span>
            </div>
            <span className="text-xs text-[#94A3B8]">
              Boshlang'ich pul <strong className="text-[#F8FAFC]">{multiplier} baravar</strong> oshdi
            </span>
          </div>
        </div>

        {/* Right Control Deck (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#F8FAFC]">
              Parametrlarni boshqarish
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

          {/* Slider 1 */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="ci-principal" className="font-medium text-[#F8FAFC]">
                Boshlang'ich mablag'
              </label>
              <span className="font-mono font-semibold text-indigo-400 tabular-nums">
                {principalMln} mln so'm
              </span>
            </div>
            <input
              id="ci-principal"
              type="range"
              min={1}
              max={50}
              step={1}
              value={principalMln}
              onChange={(e) => setPrincipalMln(Number(e.target.value))}
              className="lab-slider"
              style={{ '--slider-accent': '#6366F1' } as React.CSSProperties}
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
              <span>1 mln</span>
              <span>25 mln</span>
              <span>50 mln</span>
            </div>
          </div>

          {/* Slider 2 */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="ci-rate" className="font-medium text-[#F8FAFC]">
                Yillik foiz stavkasi
              </label>
              <span className="font-mono font-semibold text-indigo-400 tabular-nums">
                {annualRate}%
              </span>
            </div>
            <input
              id="ci-rate"
              type="range"
              min={5}
              max={30}
              step={1}
              value={annualRate}
              onChange={(e) => setAnnualRate(Number(e.target.value))}
              className="lab-slider"
              style={{ '--slider-accent': '#6366F1' } as React.CSSProperties}
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
              <span>5%</span>
              <span>18%</span>
              <span>30%</span>
            </div>
          </div>

          {/* Slider 3 */}
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <label htmlFor="ci-years" className="font-medium text-[#F8FAFC]">
                Muddat
              </label>
              <span className="font-mono font-semibold text-indigo-400 tabular-nums">
                {years} yil
              </span>
            </div>
            <input
              id="ci-years"
              type="range"
              min={1}
              max={20}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="lab-slider"
              style={{ '--slider-accent': '#6366F1' } as React.CSSProperties}
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 tabular-nums">
              <span>1 yil</span>
              <span>10 yil</span>
              <span>20 yil</span>
            </div>
          </div>

          {/* Quick Scenarios */}
          <div className="pt-5 border-t border-slate-800/80">
            <p className="text-xs font-medium text-[#94A3B8] mb-2.5">Tayyor ssenariylar</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setPrincipalMln(preset.principalMln);
                    setAnnualRate(preset.rate);
                    setYears(preset.years);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-950/60 hover:bg-indigo-500/15 hover:border-indigo-500/50 text-xs font-medium text-[#F8FAFC] transition-colors whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Insight */}
          <div className="pt-5 border-t border-slate-800/80 text-xs leading-relaxed text-[#94A3B8]">
            <p className="font-semibold text-[#F8FAFC] mb-1">Hayotiy xulosa</p>
            {years === 1 ? (
              <p>
                1-yilda oddiy va murakkab foiz bir xil chiqadi. Muddatni 10–20 yilga surib
                ko'ring — vaqt omili qanchalik kuchli ishlashini ko'rasiz.
              </p>
            ) : (
              <p>
                {years} yil ichida faqat «foizga foiz qo'shilishi» hisobiga oddiy omonatdan{' '}
                <strong className="text-emerald-400 font-mono tabular-nums">
                  {formatUzNumber(finalPoint.difference, 1)} mln so'm
                </strong>{' '}
                ko'proq foyda olasiz.
              </p>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
