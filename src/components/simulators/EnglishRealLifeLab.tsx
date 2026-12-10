import { useEffect, useState } from 'react';
import { BookOpen, Briefcase, Coffee, Plane, Square, Volume2 } from 'lucide-react';

type ScenarioId = 'airport' | 'interview' | 'cafe';

interface EnglishRealLifeLabProps {
  hideQuiz?: boolean;
  lockedScenario?: ScenarioId;
}

interface DialogueLine {
  id: string;
  speaker: string;
  english: string;
  uzbek: string;
  grammarTag: string;
  grammarWhy: string;
}

interface Scenario {
  id: ScenarioId;
  title: string;
  subtitle: string;
  contextTip: string;
  lines: DialogueLine[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'airport',
    title: 'Aeroportda',
    subtitle: "Ro'yxatdan o'tish (check-in), o'rindiq tanlash va darvozani topish",
    contextTip:
      "Xalqaro aeroportlarda xushmuomala modal fe'llar («Could I...», «Would it be possible...») yordamida tez va ravon muloqot qilinadi.",
    lines: [
      {
        id: 'air-1',
        speaker: "Yo'lovchi",
        english: 'Good morning! I would like to check in for my flight to London.',
        uzbek: "Xayrli tong! Londonga uchadigan reysimga ro'yxatdan o'tmoqchi edim.",
        grammarTag: 'Would like to + V1',
        grammarWhy:
          "«I want to...» o'rniga «I would like to...» ishlatiladi, chunki u rasmiy joylarda ancha madaniyatli va tabiiy eshitiladi.",
      },
      {
        id: 'air-2',
        speaker: 'Aeroport xodimi',
        english: 'Certainly. May I see your passport and booking confirmation, please?',
        uzbek: "Albatta. Pasportingiz va chipta tasdig'ini ko'rsam bo'ladimi?",
        grammarTag: 'May I + V1...?',
        grammarWhy:
          "«May I...?» — rasmiy ruxsat so'rash shakli bo'lib, xizmat ko'rsatish sohasida «Can I» dan ko'ra yuqoriroq hurmatni bildiradi.",
      },
      {
        id: 'air-3',
        speaker: "Yo'lovchi",
        english: 'Here you go. Is it possible to get a window seat, if one is available?',
        uzbek: "Marhamat. Agar bo'sh joy bo'lsa, deraza yonidan o'rindiq olishning iloji bormi?",
        grammarTag: 'First Conditional (if + Present Simple)',
        grammarWhy:
          "«If one is available» shartli qismi («one» so'zi «seat» ni takrorlamaslik uchun o'rnini bosadi) real ehtimolni muloyim ifodalaydi.",
      },
      {
        id: 'air-4',
        speaker: 'Aeroport xodimi',
        english: 'Yes, you are in seat 14A. Boarding starts at Gate 9 in forty minutes.',
        uzbek: "Ha, sizning joyingiz 14A. Samolyotga chiqish 40 daqiqadan so'ng 9-darvozada boshlanadi.",
        grammarTag: 'Present Simple (jadval uchun)',
        grammarWhy:
          "Samolyot va poyezdlar jadvali aniq belgilangan bo'lgani uchun kelajakdagi vaqt haqida ham «Boarding starts» (Present Simple) ishlatiladi.",
      },
    ],
  },
  {
    id: 'interview',
    title: 'IT-suhbatda (Job Interview)',
    subtitle: "O'zini tanishtirish, loyiha tajribasi va texnik savollarga javob",
    contextTip:
      "IT-suhbatlarda o'tgan loyihalar uchun Past Simple, hali davom etayotgan ko'nikmalar uchun esa Present Perfect Continuous ishlatiladi.",
    lines: [
      {
        id: 'int-1',
        speaker: 'Intervyuer',
        english: 'Tell me a little about yourself and what technologies you enjoy working with.',
        uzbek: "O'zingiz haqingizda va qaysi texnologiyalar bilan ishlashni yoqtirishingiz haqida qisqacha aytib bering.",
        grammarTag: 'enjoy + V-ing (Gerund)',
        grammarWhy:
          "Ingliz tilida «enjoy» fe'lidan keyin har doim gerundiy (V-ing) keladi: «enjoy working» («enjoy to work» xato bo'ladi).",
      },
      {
        id: 'int-2',
        speaker: 'Nomzod',
        english: 'I have been studying Data Science and Python for two years, and I love solving real-world problems.',
        uzbek: "Ikki yildan beri Data Science va Python o'rganib kelyapman, real hayotiy masalalarni yechishni yaxshi ko'raman.",
        grammarTag: 'Present Perfect Continuous + for',
        grammarWhy:
          "«Have been studying ... for two years» — o'tmishda boshlangan va bugun ham davom etayotgan o'qish/tajriba jarayonini ko'rsatadi.",
      },
      {
        id: 'int-3',
        speaker: 'Intervyuer',
        english: 'Could you describe a challenging bug you fixed in one of your recent projects?',
        uzbek: "Yaqindagi loyihalaringizdan birida tuzatgan murakkab xatolik (bug) haqida aytib bera olasizmi?",
        grammarTag: 'Past Simple (tugallangan natija)',
        grammarWhy:
          "Xatolik o'tmishda allaqachon topilib tuzatilgani uchun «you fixed» (Past Simple) ishlatilmoqda.",
      },
      {
        id: 'int-4',
        speaker: 'Nomzod',
        english: 'Sure. When our model ran too slowly, I optimized the dataset pipeline and cut loading time in half.',
        uzbek: "Albatta. Modelimiz juda sekin ishlaganida, ma'lumotlar oqimini optimallashtirdim va yuklanish vaqtini ikki baravar qisqartirdim.",
        grammarTag: 'Active Action Verbs (optimized, cut)',
        grammarWhy:
          "Suhbatda aniq harakat fe'llari («optimized», «built», «reduced») nomzodning natijaga yo'naltirilgan mutaxassis ekanini ko'rsatadi.",
      },
    ],
  },
  {
    id: 'cafe',
    title: 'Kafeda',
    subtitle: "Buyurtma berish, qo'shimcha so'rovlar va hisob so'rash",
    contextTip:
      "Kafeda «Give me» o'rniga «Could I have» yoki «I'll have» ishlatish nutqingizni darhol tabiiy ingliz tiliga yaqinlashtiradi.",
    lines: [
      {
        id: 'cafe-1',
        speaker: 'Barista',
        english: 'Hi there! What can I get started for you today?',
        uzbek: "Salom! Bugun sizga nima tayyorlab beray?",
        grammarTag: 'Can I get... for you?',
        grammarWhy:
          "Bu kafelar va restoranlarda eng ko'p uchraydigan do'stona xizmat iborasi («What do you want?» dan ancha iliqroq).",
      },
      {
        id: 'cafe-2',
        speaker: 'Mehmon',
        english: 'Could I have an iced latte with oat milk and less sugar, please?',
        uzbek: "Suli suti va kamroq shakar bilan muzli latte olsam bo'ladimi, iltimos?",
        grammarTag: 'Could I have..., please?',
        grammarWhy:
          "«Could» o'tgan zamon emas, balki hozirgi zamonda xushmuomala iltimos bildirish uchun ishlatiladigan modal fe'ldir.",
      },
      {
        id: 'cafe-3',
        speaker: 'Mehmon',
        english: 'Also, would you mind sharing the Wi-Fi password? I need to send a quick email.',
        uzbek: "Shuningdek, Wi-Fi parolini ayta olasizmi? Tezda bitta elektron xat yuborishim kerak.",
        grammarTag: 'Would you mind + V-ing?',
        grammarWhy:
          "«Would you mind sharing...» («qarshi emasmisiz») — juda madaniyatli so'rov shakli bo'lib, undan keyin har doim V-ing keladi.",
      },
      {
        id: 'cafe-4',
        speaker: 'Barista',
        english: "Not at all! It's written on the receipt. Will you be paying by card or cash?",
        uzbek: "Hech qisi yo'q! Parol chekda yozilgan. Karta orqali to'laysizmi yoki naqd puldami?",
        grammarTag: 'Future Continuous (Will you be paying)',
        grammarWhy:
          "Xizmat ko'rsatishda «Will you be + V-ing?» mijozning rejasini bosimsiz va muloyim so'rash uchun qo'llaniladi.",
      },
    ],
  },
];

export function EnglishRealLifeLab({ lockedScenario }: EnglishRealLifeLabProps) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>(lockedScenario ?? 'airport');
  const [speakingLineId, setSpeakingLineId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(0.95);
  const [speechSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );

  const activeScenarioId = lockedScenario ?? scenarioId;
  const scenario = SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];

  useEffect(() => {
    if (lockedScenario) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingLineId(null);
      setScenarioId(lockedScenario);
    }
  }, [lockedScenario]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingLineId(null);
  };

  const speakLine = (line: DialogueLine) => {
    if (!speechSupported) return;

    if (speakingLineId === line.id) {
      stopSpeech();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(line.english);
    utterance.lang = 'en-US';
    utterance.rate = speechRate;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.startsWith('en-US')) ??
      voices.find((v) => v.lang.startsWith('en'));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setSpeakingLineId(line.id);
    utterance.onend = () => setSpeakingLineId(null);
    utterance.onerror = () => setSpeakingLineId(null);

    setSpeakingLineId(line.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleChangeScenario = (nextId: ScenarioId) => {
    stopSpeech();
    setScenarioId(nextId);
  };

  const getScenarioIcon = (id: ScenarioId) => {
    if (id === 'airport') return <Plane className="w-4 h-4 shrink-0" aria-hidden="true" />;
    if (id === 'interview') return <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />;
    return <Coffee className="w-4 h-4 shrink-0" aria-hidden="true" />;
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
            <span className="text-amber-400 font-semibold">Interaktiv laboratoriya</span>
            <span aria-hidden="true">·</span>
            <span>Jonli dialoglar, grammatik mantiq va ovozli talaffuz</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC] mt-1">
            {lockedScenario ? `${scenario.title} — jonli dialoglar` : 'Real hayotiy vaziyatlar va Talaffuz'}
          </h2>
        </div>

        {/* Speech Speed Control */}
        <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
          <span>Talaffuz tezligi:</span>
          <div className="inline-flex p-1 bg-slate-900/80 border border-slate-800 rounded-lg">
            {[
              { label: '0,75x Sekin', val: 0.75 },
              { label: '1,0x Oddiy', val: 0.95 },
            ].map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setSpeechRate(opt.val)}
                className={`cursor-pointer px-2.5 py-1 rounded-md font-mono text-xs font-medium transition-colors whitespace-nowrap ${
                  speechRate === opt.val
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scenario Switcher (only when not locked to a specific module) */}
      {!lockedScenario && (
        <div className="mb-6">
          <div
            role="tablist"
            aria-label="Hayotiy vaziyatlar"
            className="inline-flex flex-wrap gap-2"
          >
            {SCENARIOS.map((item) => {
              const active = item.id === activeScenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleChangeScenario(item.id)}
                  className={`cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-amber-500/15 border-amber-400/70 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.18)]'
                      : 'bg-slate-900/70 border-slate-800 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-700'
                  }`}
                >
                  {getScenarioIcon(item.id)}
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Scenario Card */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-800/80 rounded-2xl p-5 sm:p-7">
        <div className="pb-5 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">{scenario.title}</h2>
            <p className="text-sm text-[#94A3B8] mt-0.5">{scenario.subtitle}</p>
          </div>
          {!speechSupported && (
            <span className="text-xs text-amber-300">
              Brauzeringizda ovozli talaffuz (Web Speech API) qo'llab-quvvatlanmaydi.
            </span>
          )}
        </div>

        <p className="mt-4 text-xs sm:text-sm text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-4 py-3 leading-relaxed">
          <strong className="text-amber-300">Amaliy maslahat: </strong>
          {scenario.contextTip}
        </p>

        {/* Dialogue Lines */}
        <div className="mt-6 divide-y divide-slate-800/80">
          {scenario.lines.map((line, index) => {
            const isSpeaking = speakingLineId === line.id;
            return (
              <article key={line.id} className="py-6 first:pt-2 last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <span className="font-mono text-amber-400">0{index + 1}</span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span className="text-[#94A3B8]">{line.speaker}</span>
                    </div>

                    <p className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC] leading-snug">
                      “{line.english}”
                    </p>

                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      <span className="text-slate-500">Tarjimasi: </span>
                      {line.uzbek}
                    </p>
                  </div>

                  {/* Web Speech API Button */}
                  <button
                    type="button"
                    disabled={!speechSupported}
                    onClick={() => speakLine(line)}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      !speechSupported
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : isSpeaking
                        ? 'cursor-pointer bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.45)]'
                        : 'cursor-pointer bg-slate-950/70 hover:bg-amber-500/15 border border-slate-700 hover:border-amber-400/60 text-amber-300'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        To'xtatish
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" aria-hidden="true" />
                        Tinglash
                      </>
                    )}
                  </button>
                </div>

                {/* Grammar Explanation */}
                <div className="mt-4 pt-3.5 border-t border-slate-800/60 flex items-start gap-2.5 text-xs sm:text-sm">
                  <BookOpen
                    className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="leading-relaxed">
                    <span className="font-mono text-amber-300 font-semibold">
                      {line.grammarTag}
                    </span>
                    <span className="text-slate-500 mx-2" aria-hidden="true">—</span>
                    <span className="text-[#94A3B8]">{line.grammarWhy}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

    </div>
  );
}
