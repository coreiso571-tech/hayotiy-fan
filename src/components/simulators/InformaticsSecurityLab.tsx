import { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Lock,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { formatUzNumber } from '../../types/app';

interface InformaticsSecurityLabProps {
  hideQuiz?: boolean;
  mode?: 'both' | 'password' | 'binary';
}

const SAMPLE_PASSWORDS = [
  { label: '123456', value: '123456' },
  { label: 'salom2026', value: 'salom2026' },
  { label: 'DataSci_26!', value: 'DataSci_26!' },
  { label: 'K0sm0s#Fan_94!Uz', value: 'K0sm0s#Fan_94!Uz' },
];

const SAMPLE_BINARY_WORDS = [
  { label: 'AI', value: 'AI' },
  { label: 'Salom', value: 'Salom' },
  { label: 'Uzbekistan', value: 'Uzbekistan' },
  { label: '2026', value: '2026' },
];

const GUESSES_PER_SECOND = 1e10; // 10 milliard urinish/soniya (zamonaviy GPU klasteri)

function formatCrackDurationUz(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0 soniya';
  if (seconds < 0.001) return 'Bir lahzada (< 1 millisoniya)';
  if (seconds < 1) return `${formatUzNumber(seconds, 3)} soniya`;
  if (seconds < 60) return `${formatUzNumber(seconds, 1)} soniya`;

  const minutes = seconds / 60;
  if (minutes < 60) return `${formatUzNumber(minutes, 1)} daqiqa`;

  const hours = minutes / 60;
  if (hours < 24) return `${formatUzNumber(hours, 1)} soat`;

  const days = hours / 24;
  if (days < 365) return `${formatUzNumber(days, 1)} kun`;

  const years = days / 365.25;
  if (years < 100) return `${formatUzNumber(years, 1)} yil`;

  const centuries = years / 100;
  if (centuries < 1_000) return `${formatUzNumber(centuries, 1)} asr`;
  if (centuries < 1_000_000) return `${formatUzNumber(centuries / 1_000, 1)} ming asr`;
  if (centuries < 1_000_000_000) return `${formatUzNumber(centuries / 1_000_000, 1)} million asr`;
  if (centuries < 1_000_000_000_000)
    return `${formatUzNumber(centuries / 1_000_000_000, 1)} milliard asr`;
  return 'Koinot yoshidan ham uzoq (trillionlab asr)';
}

interface BinaryByteItem {
  char: string;
  decimal: number;
  binary: string;
}

export function InformaticsSecurityLab({ mode = 'both' }: InformaticsSecurityLabProps) {
  const [inputText, setInputText] = useState(mode === 'binary' ? 'Salom AI' : 'DataSci_26!');
  const [showText, setShowText] = useState(true);
  const [copiedBinary, setCopiedBinary] = useState(false);

  const showPasswordPanel = mode === 'both' || mode === 'password';
  const showBinaryPanel = mode === 'both' || mode === 'binary';
  const samples = mode === 'binary' ? SAMPLE_BINARY_WORDS : SAMPLE_PASSWORDS;

  const analysis = useMemo(() => {
    const length = inputText.length;
    const hasLower = /[a-z]/.test(inputText);
    const hasUpper = /[A-Z]/.test(inputText);
    const hasDigit = /[0-9]/.test(inputText);
    const hasSymbol = /[^a-zA-Z0-9]/.test(inputText);

    let poolSize = 0;
    if (hasLower) poolSize += 26;
    if (hasUpper) poolSize += 26;
    if (hasDigit) poolSize += 10;
    if (hasSymbol) poolSize += 32;

    const entropyBits = length > 0 && poolSize > 0 ? length * Math.log2(poolSize) : 0;
    const combinations = length > 0 && poolSize > 0 ? Math.pow(poolSize, length) : 0;
    // Average brute-force time is half the keyspace
    const crackSeconds = combinations > 0 ? (combinations / 2) / GUESSES_PER_SECOND : 0;

    let strength: {
      level: number;
      label: string;
      colorClass: string;
      barColor: string;
      advice: string;
    };

    if (length === 0) {
      strength = {
        level: 0,
        label: 'Matn kiritilmagan',
        colorClass: 'text-[#94A3B8]',
        barColor: 'bg-slate-700',
        advice: "Parol yoki istalgan so'z yozing — real vaqtda tahlil boshlanadi.",
      };
    } else if (entropyBits < 32) {
      strength = {
        level: 1,
        label: 'Juda zaif',
        colorClass: 'text-rose-400',
        barColor: 'bg-rose-500',
        advice: "Bunday parolni xakerlar oddiy dastur bilan soniyalar ichida buzib kiradi.",
      };
    } else if (entropyBits < 48) {
      strength = {
        level: 2,
        label: 'Zaif',
        colorClass: 'text-orange-400',
        barColor: 'bg-orange-500',
        advice: "Uzunlikni kamida 12 belgiga yetkazing va katta harf hamda maxsus belgi qo'shing.",
      };
    } else if (entropyBits < 64) {
      strength = {
        level: 3,
        label: "O'rtacha",
        colorClass: 'text-amber-400',
        barColor: 'bg-amber-400',
        advice: "Kundalik saytlar uchun ma'qul, lekin bank va asosiy akkauntlar uchun yana 2–3 belgi qo'shing.",
      };
    } else if (entropyBits < 82) {
      strength = {
        level: 4,
        label: 'Kuchli',
        colorClass: 'text-emerald-400',
        barColor: 'bg-emerald-500',
        advice: "Ajoyib! Zamonaviy kompyuterlar ham bu parolni brute-force bilan yillar davomida topa olmaydi.",
      };
    } else {
      strength = {
        level: 5,
        label: 'Mustahkam',
        colorClass: 'text-cyan-400',
        barColor: 'bg-cyan-400',
        advice: "Maksimal darajadagi kiberhimoya! Kombinatsiyalar soni astronomik darajada katta.",
      };
    }

    // UTF-8 byte-by-byte binary conversion
    const encoder = new TextEncoder();
    const binaryItems: BinaryByteItem[] = [];
    for (const ch of Array.from(inputText).slice(0, 32)) {
      const bytes = encoder.encode(ch);
      bytes.forEach((b, idx) => {
        binaryItems.push({
          char: bytes.length > 1 ? `${ch}[${idx + 1}]` : ch === ' ' ? '␣' : ch,
          decimal: b,
          binary: b.toString(2).padStart(8, '0'),
        });
      });
    }

    const fullBinaryString = Array.from(encoder.encode(inputText))
      .map((b) => b.toString(2).padStart(8, '0'))
      .join(' ');

    return {
      length,
      hasLower,
      hasUpper,
      hasDigit,
      hasSymbol,
      poolSize,
      entropyBits,
      crackSeconds,
      crackText: formatCrackDurationUz(crackSeconds),
      strength,
      binaryItems,
      totalBytes: encoder.encode(inputText).length,
      fullBinaryString,
    };
  }, [inputText]);

  const handleCopyBinary = async () => {
    if (!analysis.fullBinaryString) return;
    try {
      await navigator.clipboard.writeText(analysis.fullBinaryString);
      setCopiedBinary(true);
      setTimeout(() => setCopiedBinary(false), 1800);
    } catch {
      // Clipboard may be restricted in iframe
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
          <span className="text-emerald-400 font-semibold">Interaktiv laboratoriya</span>
          <span aria-hidden="true">·</span>
          <span>
            {mode === 'password'
              ? 'Brute-force buzish vaqti va entropiya tahlili'
              : mode === 'binary'
              ? 'Jonli matndan 0 va 1 (UTF-8 / ASCII) konvertori'
              : 'Kiberxavfsizlik, entropiya va 0/1 ikkilik tizim'}
          </span>
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] mt-1">
          {mode === 'password'
            ? 'Parol xavfsizligi laboratoriyasi'
            : mode === 'binary'
            ? "Matnni 0 va 1 (Ikkilik kod) ga o'girish laboratoriyasi"
            : 'Parol xavfsizligi va Ikkilik kod (Binary) laboratoriyasi'}
        </h2>
      </div>

      {/* Password / Text Input Deck */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-6 mb-6">
        <label
          htmlFor="cs-password-input"
          className="block text-xs font-medium text-[#94A3B8] mb-2"
        >
          {mode === 'binary'
            ? "Istalgan so'z, ism yoki raqam kiriting — har bir belgi 8-bitli 0 va 1 larda ko'rsatiladi"
            : "Sinov uchun parol kiriting (ma'lumot brauzeringizdan tashqariga yuborilmaydi)"}
        </label>

        <div className="relative flex items-center">
          <Lock
            className="w-4 h-4 text-emerald-400 absolute left-4 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="cs-password-input"
            type={showText || mode === 'binary' ? 'text' : 'password'}
            value={inputText}
            onChange={(e) => setInputText(e.target.value.slice(0, 64))}
            placeholder={mode === 'binary' ? 'Masalan: Salom AI' : 'Masalan: K0sm0s#2026!'}
            autoComplete="off"
            spellCheck={false}
            className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-[#070B14] border border-slate-700/90 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/25 font-mono text-base sm:text-lg text-[#F8FAFC] placeholder:text-slate-600 focus:outline-none transition-colors"
          />
          {mode !== 'binary' && (
            <button
              type="button"
              onClick={() => setShowText((prev) => !prev)}
              aria-label={showText ? 'Matnni yashirish' : "Matnni ko'rsatish"}
              className="cursor-pointer absolute right-3 p-2 text-[#94A3B8] hover:text-[#F8FAFC] rounded-lg transition-colors"
            >
              {showText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#94A3B8] mr-1">
            {mode === 'binary' ? "Namuna so'zlar:" : 'Namuna parollar:'}
          </span>
          {samples.map((sample) => (
            <button
              key={sample.value}
              type="button"
              onClick={() => setInputText(sample.value)}
              className="cursor-pointer px-3 py-1 rounded-lg border border-slate-800 bg-slate-950/70 hover:border-emerald-500/50 hover:text-emerald-300 font-mono text-xs text-[#94A3B8] transition-colors"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lab Panels */}
      <div
        className={`grid grid-cols-1 ${
          mode === 'both' ? 'lg:grid-cols-12' : ''
        } gap-6 items-start`}
      >
        {/* Left: Brute-force Security Calculator */}
        {showPasswordPanel && (
        <div
          className={`${
            mode === 'both' ? 'lg:col-span-5' : ''
          } bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-6 space-y-5`}
        >
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <p className="text-xs font-medium text-[#94A3B8]">Brute-force buzish vaqti</p>
              <p className={`font-display text-2xl sm:text-3xl font-extrabold mt-1 ${analysis.strength.colorClass}`}>
                {analysis.crackText}
              </p>
              <p className="font-mono text-[11px] text-slate-500 mt-1">
                10 milliard urinish/soniya (GPU klasteri) hisobida
              </p>
            </div>
            {analysis.strength.level >= 4 ? (
              <ShieldCheck className="w-7 h-7 text-emerald-400 shrink-0" aria-hidden="true" />
            ) : (
              <ShieldAlert className="w-7 h-7 text-amber-400 shrink-0" aria-hidden="true" />
            )}
          </div>

          {/* 5-segment Strength Bar */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-[#94A3B8]">Himoya darajasi</span>
              <span className={`font-semibold ${analysis.strength.colorClass}`}>
                {analysis.strength.label}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((bar) => (
                <div
                  key={bar}
                  className={`h-2 rounded-full transition-colors duration-200 ${
                    bar <= analysis.strength.level ? analysis.strength.barColor : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-[#94A3B8] mt-3 leading-relaxed">
              {analysis.strength.advice}
            </p>
          </div>

          {/* Quantitative Metrics */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 font-mono tabular-nums">
            <div>
              <p className="text-[11px] font-sans text-[#94A3B8]">Uzunlik (L)</p>
              <p className="text-lg font-bold text-[#F8FAFC] mt-0.5">{analysis.length}</p>
            </div>
            <div>
              <p className="text-[11px] font-sans text-[#94A3B8]">Alifbo (N)</p>
              <p className="text-lg font-bold text-[#F8FAFC] mt-0.5">{analysis.poolSize}</p>
            </div>
            <div>
              <p className="text-[11px] font-sans text-[#94A3B8]">Entropiya</p>
              <p className="text-lg font-bold text-emerald-400 mt-0.5">
                {Math.round(analysis.entropyBits)} bit
              </p>
            </div>
          </div>

          {/* Checklist */}
          <div className="pt-4 border-t border-slate-800/80 space-y-2 text-xs">
            {[
              { ok: analysis.length >= 12, text: 'Kamida 12 ta belgi uzunlikda' },
              { ok: analysis.hasLower, text: 'Kichik lotin harflari (a–z)' },
              { ok: analysis.hasUpper, text: 'Katta lotin harflari (A–Z)' },
              { ok: analysis.hasDigit, text: 'Raqamlar (0–9)' },
              { ok: analysis.hasSymbol, text: 'Maxsus belgilar (!@#$%_)' },
            ].map((rule) => (
              <div key={rule.text} className="flex items-center gap-2.5">
                {rule.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
                )}
                <span className={rule.ok ? 'text-[#F8FAFC]' : 'text-[#94A3B8]'}>
                  {rule.text}
                </span>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Right: Live Binary (0 and 1) Visualizer */}
        {showBinaryPanel && (
        <div
          className={`${
            mode === 'both' ? 'lg:col-span-7' : ''
          } bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-6`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
            <div>
              <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                Kompyuter matningizni qanday ko'radi? (Ikkilik kod)
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5 font-mono tabular-nums">
                {analysis.totalBytes} bayt · {analysis.totalBytes * 8} bit (UTF-8 / ASCII)
              </p>
            </div>

            <button
              type="button"
              disabled={!analysis.fullBinaryString}
              onClick={handleCopyBinary}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-950/70 hover:border-emerald-500/50 text-xs font-semibold text-emerald-300 transition-colors disabled:opacity-40 whitespace-nowrap"
            >
              {copiedBinary ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Nusxalandi
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Binar kodni nusxalash
                </>
              )}
            </button>
          </div>

          {/* Character-to-Byte Visual Matrix */}
          {analysis.binaryItems.length > 0 ? (
            <>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {analysis.binaryItems.map((item, idx) => (
                  <div
                    key={`${item.char}-${idx}`}
                    className="p-3 rounded-xl bg-[#070B14] border border-slate-800 flex flex-col justify-between"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-base font-bold text-[#F8FAFC]">
                        {item.char}
                      </span>
                      <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                        ASCII {item.decimal}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-xs tracking-wider tabular-nums">
                      {item.binary.split('').map((bit, bIdx) => (
                        <span
                          key={bIdx}
                          className={
                            bit === '1'
                              ? 'text-emerald-400 font-semibold'
                              : 'text-slate-600'
                          }
                        >
                          {bit}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {inputText.length > 32 && (
                <p className="mt-3 text-xs text-[#94A3B8]">
                  Kartalarda dastlabki 32 ta belgi ko'rsatilmoqda, to'liq oqim pastda keltirilgan.
                </p>
              )}

              {/* Full Continuous Binary Stream */}
              <div className="mt-5 pt-4 border-t border-slate-800/80">
                <p className="text-xs font-medium text-[#94A3B8] mb-2">
                  Protsessorga ketadigan uzluksiz 0 va 1 lar oqimi
                </p>
                <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 font-mono text-xs leading-relaxed text-emerald-300/90 break-all max-h-28 overflow-y-auto">
                  {analysis.fullBinaryString}
                </div>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-sm text-[#94A3B8]">
              Ikkilik kodni (0 va 1) ko'rish uchun yuqoridagi maydonga biror so'z yoki parol kiriting.
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
}
