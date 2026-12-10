import { SubjectId } from '../types/app';

export interface PracticeProblem {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  type: 'mcq' | 'numeric';
  title: string;
  scenario: string;
  question: string;
  options?: string[];
  correctIndex?: number;
  correctNumber?: number;
  numericTolerance?: number;
  numericUnit?: string;
  numericPlaceholder?: string;
  shortExplanation: string;
  stepByStepSolution: string[];
  isAiGenerated?: boolean;
}

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  // ================= MATEMATIKA (5 ta) =================
  {
    id: 'p-math-1',
    subjectId: 'math',
    subjectName: 'Matematika',
    type: 'mcq',
    title: "Do'kondagi ketma-ket chegirma",
    scenario:
      "Sport do'konida 500 000 so'mlik krossovkaga avval 20% chegirma e'lon qilindi, so'ngra chegirmali narxdan yana 10% qo'shimcha aksiya berildi.",
    question: "Krossovkaning yakuniy narxi qancha bo'ladi?",
    options: ["350 000 so'm", "360 000 so'm", "380 000 so'm", "400 000 so'm"],
    correctIndex: 1,
    shortExplanation:
      "To'g'ri! Ketma-ket chegirmalar qo'shib yuborilmaydi — ikkinchi chegirma pasaygan narxdan olinadi: 360 000 so'm.",
    stepByStepSolution: [
      "1-qadam: 500 000 so'mdan 20% chegirma hisoblaymiz: 500 000 × 0,20 = 100 000 so'm. Yangi narx: 500 000 − 100 000 = 400 000 so'm.",
      "2-qadam: Endi 400 000 so'mdan 10% qo'shimcha chegirma olamiz: 400 000 × 0,10 = 40 000 so'm.",
      "3-qadam: Yakuniy narx: 400 000 − 40 000 = 360 000 so'm (jami chegirma 30% emas, 28% ga teng).",
    ],
  },
  {
    id: 'p-math-2',
    subjectId: 'math',
    subjectName: 'Matematika',
    type: 'numeric',
    title: 'Bankda 2 yillik murakkab foiz',
    scenario:
      "Dilshod bankka 10 mln so'm mablag'ni yillik 20% murakkab foiz stavkasi bilan 2 yilga joylashtirdi.",
    question: "2 yildan so'ng uning hisobida jami necha mln so'm bo'ladi? (Masalan: 14.4)",
    correctNumber: 14.4,
    numericTolerance: 0.05,
    numericUnit: "mln so'm",
    numericPlaceholder: 'Masalan: 14.4',
    shortExplanation:
      "Barakalla! 10 × 1,2² = 14,4 mln so'm — ikkinchi yilda birinchi yil foydasiga ham foiz qo'shildi.",
    stepByStepSolution: [
      "1-qadam: Murakkab foiz formulasi: A = P · (1 + r)ᵗ, bu yerda P = 10 mln, r = 0,20, t = 2.",
      "2-qadam: 1-yil oxirida: 10 × 1,2 = 12 mln so'm bo'ladi.",
      "3-qadam: 2-yil oxirida: 12 × 1,2 = 14,4 mln so'm (oddiy foizdan 400 ming so'm ko'p).",
    ],
  },
  {
    id: 'p-math-3',
    subjectId: 'math',
    subjectName: 'Matematika',
    type: 'mcq',
    title: 'Katta pitsa yoki ikkita kichik pitsa?',
    scenario:
      "Pitsaxonada diametri 40 sm bo'lgan 1 ta katta pitsa va diametri 20 sm bo'lgan 2 ta kichik pitsa narxi bir xil — 90 000 so'm.",
    question: "Doira yuzi (S = πr²) bo'yicha qaysi tanlov ko'proq pitsa beradi?",
    options: [
      "1 ta katta (40 sm) pitsa — 2 baravar ko'proq!",
      "2 ta kichik (20 sm) pitsa ko'proq",
      "Ikkalasining umumiy yuzi bir xil",
      "Diametr pitsa hajmiga ta'sir qilmaydi",
    ],
    correctIndex: 0,
    shortExplanation:
      "Ajoyib! 40 sm pitsaning yuzi 400π sm², ikkita 20 sm pitsaniki esa jami 200π sm² — katta pitsa naq 2 baravar katta!",
    stepByStepSolution: [
      "1-qadam: Katta pitsa radiusi r₁ = 40 ÷ 2 = 20 sm. Yuzi: S₁ = π · 20² = 400π sm².",
      "2-qadam: Bitta kichik pitsa radiusi r₂ = 20 ÷ 2 = 10 sm. Yuzi: S₂ = π · 10² = 100π sm².",
      "3-qadam: Ikkita kichik pitsa jami 2 × 100π = 200π sm² bo'ladi. Demak, 1 ta katta pitsa (400π) ikki baravar foydaliroq!",
    ],
  },
  {
    id: 'p-math-4',
    subjectId: 'math',
    subjectName: 'Matematika',
    type: 'numeric',
    title: '«72 qoidasi» bilan tez hisoblash',
    scenario:
      "Moliyaviy savodxonlikda pulingiz 2 baravar ko'payish muddatini tez topish uchun 72 sonini yillik foiz stavkasiga bo'lish kifoya.",
    question: "Agar omonat yillik 18% murakkab foiz bersa, jamg'arma taxminan necha yilda 2 baravar bo'ladi?",
    correctNumber: 4,
    numericTolerance: 0.1,
    numericUnit: 'yil',
    numericPlaceholder: 'Son kiriting',
    shortExplanation:
      "To'g'ri! 72 ÷ 18 = 4 yil. Bu qoida hayotda har qanday bank taklifini soniyada baholashga yordam beradi.",
    stepByStepSolution: [
      "1-qadam: «72 qoidasi» formulasi: Muddat ≈ 72 ÷ (yillik foiz stavkasi).",
      "2-qadam: Berilgan stavka 18% ni qo'yamiz: 72 ÷ 18 = 4.",
      "3-qadam: Demak, yillik 18% murakkab foiz bilan pulingiz taxminan 4 yilda ikki baravar ko'payadi.",
    ],
  },
  {
    id: 'p-math-5',
    subjectId: 'math',
    subjectName: 'Matematika',
    type: 'mcq',
    title: "Xonaga oboy sotib olish",
    scenario:
      "Uyni ta'mirlashda xonaning sof devor yuzasi 50 m² chiqdi. Do'konda 1 rulon oboy (10 m × 1,06 m) 10,6 m² yuzani qoplaydi.",
    question: "Devorni to'liq yopish uchun kamida nechta butun rulon sotib olish shart?",
    options: ['4 ta rulon', '5 ta rulon', '6 ta rulon', '3 ta rulon'],
    correctIndex: 1,
    shortExplanation:
      "To'g'ri! 50 ÷ 10,6 ≈ 4,72 bo'lgani uchun yuqoriga yaxlitlab kamida 5 ta rulon olinadi.",
    stepByStepSolution: [
      "1-qadam: Umumiy yuzani bitta rulon yuzasiga bo'lamiz: 50 ÷ 10,6 ≈ 4,72 rulon.",
      "2-qadam: 4 ta rulon faqat 4 × 10,6 = 42,4 m² ni qoplaydi, 7,6 m² devor ochiq qolib ketadi.",
      "3-qadam: Do'konda yarim rulon sotilmagani uchun yuqoriga yaxlitlaymiz: kamida 5 ta rulon kerak.",
    ],
  },

  // ================= FIZIKA (5 ta) =================
  {
    id: 'p-phys-1',
    subjectId: 'physics',
    subjectName: 'Fizika',
    type: 'mcq',
    title: 'Tezlik 2 baravar oshganda xavf',
    scenario:
      "Haydovchi shahar ko'chasida 40 km/soat o'rniga 80 km/soat tezlikda harakatlanmoqda. Yo'l holati o'zgarmagan.",
    question: "Kutilmagan to'siq chiqqanda avtomobilning tormoz yo'li necha baravar uzunroq bo'ladi?",
    options: ['2 baravar', '3 baravar', '4 baravar', '6 baravar'],
    correctIndex: 2,
    shortExplanation:
      "To'g'ri! S = v² / (2μg) formulasi bo'yicha tezlik 2 baravar oshsa, tormoz yo'li 2² = 4 baravar uzayadi.",
    stepByStepSolution: [
      "1-qadam: Tormoz yo'li formulasi: S = v² / (2 · μ · g).",
      "2-qadam: Tezlik 40 dan 80 km/soatga (2 baravar) oshganda, suratdagi v² qiymati (2v)² = 4v² bo'ladi.",
      "3-qadam: Demak, avtomobil to'xtashi uchun 4 baravar ko'proq masofa talab qilinadi.",
    ],
  },
  {
    id: 'p-phys-2',
    subjectId: 'physics',
    subjectName: 'Fizika',
    type: 'numeric',
    title: 'Mashina tezligini m/s ga o‘girish',
    scenario:
      "Avtomobil spidometri 108 km/soat tezlikni ko'rsatmoqda. Fizika formulasida hisob-kitob qilish uchun buni metr/soniyaga o'girish kerak.",
    question: "108 km/soat necha m/s ga teng? (Faqat sonni kiriting)",
    correctNumber: 30,
    numericTolerance: 0.1,
    numericUnit: 'm/s',
    numericPlaceholder: 'Masalan: 30',
    shortExplanation:
      "Ajoyib! 108 ÷ 3,6 = 30 m/s — ya'ni mashina har 1 soniyada naq 30 metr masofani bosib o'tadi!",
    stepByStepSolution: [
      "1-qadam: 1 km = 1000 metr, 1 soat = 3600 soniya.",
      "2-qadam: km/soat dan m/s ga o'tish uchun har doim 3,6 ga bo'lamiz.",
      "3-qadam: 108 ÷ 3,6 = 30 m/s.",
    ],
  },
  {
    id: 'p-phys-3',
    subjectId: 'physics',
    subjectName: 'Fizika',
    type: 'numeric',
    title: 'Uydagi konditsioner elektr sarfi',
    scenario:
      "Yozda quvvati 2000 Vt (2 kVt) bo'lgan konditsioner kuniga 5 soat ishlaydi. O'zbekistonda 1 kVt·soat bazaviy tarifi 450 so'm.",
    question: "Konditsioner 1 oyda (30 kunda) necha kVt·soat elektr energiyasi sarflaydi?",
    correctNumber: 300,
    numericTolerance: 1,
    numericUnit: 'kVt·soat',
    numericPlaceholder: 'Masalan: 300',
    shortExplanation:
      "To'g'ri! 2 kVt × 5 soat × 30 kun = 300 kVt·soat (bu 450 so'm tarifda oyiga 135 000 so'm bo'ladi).",
    stepByStepSolution: [
      "1-qadam: Quvvatni kilovattga o'giramiz: 2000 Vt ÷ 1000 = 2 kVt.",
      "2-qadam: Kunlik energiya sarfi: 2 kVt × 5 soat = 10 kVt·soat.",
      "3-qadam: 30 kunlik oylik sarf: 10 × 30 = 300 kVt·soat.",
    ],
  },
  {
    id: 'p-phys-4',
    subjectId: 'physics',
    subjectName: 'Fizika',
    type: 'mcq',
    title: "Quruq asfalt va muzlama farqi",
    scenario:
      "Bir xil 60 km/soat tezlikda ketayotgan mashina quruq asfaltda (μ = 0,7) taxminan 20 metrda to'xtaydi.",
    question: "Xuddi shu tezlikda muzlama yo'lda (μ = 0,15) tormoz yo'li qanday o'zgaradi?",
    options: [
      "Taxminan 4,7 baravar uzayadi (qariyb 94 metr)",
      "Faqat 5 metrga uzayadi (25 metr)",
      "O'zgarmaydi (20 metr qoladi)",
      "2 baravar qisqaradi (10 metr)",
    ],
    correctIndex: 0,
    shortExplanation:
      "To'g'ri! 0,7 ÷ 0,15 ≈ 4,67 baravar — muzlamada mashina deyarli bitta futbol maydoni uzunligida sirpanadi!",
    stepByStepSolution: [
      "1-qadam: Tormoz yo'li ishqalanish koeffitsiyenti μ ga teskari proporsional: S = v² / (2μg).",
      "2-qadam: Quruq asfalt va muzlama koeffitsiyentlari nisbati: 0,7 ÷ 0,15 ≈ 4,67.",
      "3-qadam: Demak, tormoz yo'li 20 m × 4,67 ≈ 94 metrgacha cho'ziladi.",
    ],
  },
  {
    id: 'p-phys-5',
    subjectId: 'physics',
    subjectName: 'Fizika',
    type: 'mcq',
    title: 'Xavfsizlik kamari nega kerak?',
    scenario:
      "Avtomobil 70 km/soat tezlikda ketib turib keskin tormoz bosganda, yo'lovchilarning tanasi oldinga intilib ketadi.",
    question: "Bu hodisa fizikaning qaysi qonuni bilan tushuntiriladi?",
    options: [
      "Nyutonning 1-qonuni (Inersiya qonuni)",
      "Arximed qonuni",
      "Om qonuni",
      "Yorug'likning sinish qonuni",
    ],
    correctIndex: 0,
    shortExplanation:
      "Barakalla! Inersiya tufayli mashina to'xtasa ham, yo'lovchi tanasi avvalgi 70 km/soat tezligini saqlab oldinga harakatlanishda davom etadi.",
    stepByStepSolution: [
      "1-qadam: Nyutonning 1-qonuni (inersiya)ga ko'ra, har qanday jism o'zining harakat holatini saqlab qolishga intiladi.",
      "2-qadam: Tormoz avtomobil g'ildiraklarini to'xtatadi, ammo yo'lovchi tanasiga to'g'ridan-to'g'ri ta'sir qilmaydi.",
      "3-qadam: Xavfsizlik kamari yo'lovchini o'rindiqda ushlab, uni mashina bilan birga xavfsiz sekinlashtiradi.",
    ],
  },

  // ================= INGLIZ TILI (5 ta) =================
  {
    id: 'p-eng-1',
    subjectId: 'english',
    subjectName: 'Ingliz tili',
    type: 'mcq',
    title: 'Kafeda madaniyatli buyurtma berish',
    scenario:
      "Siz xorijiy shahardagi kafeda baristadan bitta kapuchino so'ramoqchisiz.",
    question: "Qaysi gap eng tabiiy va xushmuomala eshitiladi?",
    options: [
      'Give me one cappuccino right now.',
      'Could I have a cappuccino, please?',
      'I want you give cappuccino to me.',
      'Must I take one cappuccino?',
    ],
    correctIndex: 1,
    shortExplanation:
      "Zo'r! «Could I have..., please?» ingliz tilida xizmat ko'rsatish joylaridagi eng xushmuomala standart iboradir.",
    stepByStepSolution: [
      "1-qadam: «Give me...» buyruq shaklida bo'lib, ingliz tilida qo'pol ohang beradi.",
      "2-qadam: «Could» modal fe'li iltimosni muloyim va hurmatli ko'rinishga keltiradi.",
      "3-qadam: «Could I have a cappuccino, please?» — eng to'g'ri va tabiiy tanlov.",
    ],
  },
  {
    id: 'p-eng-2',
    subjectId: 'english',
    subjectName: 'Ingliz tili',
    type: 'mcq',
    title: 'IT-suhbatda davom etayotgan tajriba',
    scenario:
      "Xalqaro IT-kompaniya suhbatida 2 yildan beri hozirgacha Python dasturlash tilini o'rganib kelayotganingizni aytmoqchisiz.",
    question: "Qaysi variant grammatik jihatdan to'g'ri?",
    options: [
      'I study Python since 2 years.',
      'I have been studying Python for two years.',
      'I was studying Python since two years.',
      'I studied Python for two years now.',
    ],
    correctIndex: 1,
    shortExplanation:
      "To'g'ri! O'tmishda boshlanib hozirgacha davom etayotgan jarayon: Present Perfect Continuous + «for».",
    stepByStepSolution: [
      "1-qadam: O'tmishda boshlanib hozir ham davom etayotgan harakat uchun «have/has been + V-ing» ishlatiladi.",
      "2-qadam: Vaqt oralig'i (2 yil) oldidan «since» emas, har doim «for» qo'yiladi («since 2024», lekin «for two years»).",
      "3-qadam: To'g'ri tuzilma: «I have been studying Python for two years.»",
    ],
  },
  {
    id: 'p-eng-3',
    subjectId: 'english',
    subjectName: 'Ingliz tili',
    type: 'mcq',
    title: "Aeroportda o'rindiq so'rash",
    scenario:
      "Samolyotga ro'yxatdan o'tish (check-in) paytida deraza yonidan joy olishni so'ramoqchisiz.",
    question: "To'g'ri inglizcha ibora qaysi?",
    options: [
      'Is it possible to get a window seat?',
      'Give me window chair, please.',
      'Where is my window room?',
      'Can I open the window seat?',
    ],
    correctIndex: 0,
    shortExplanation:
      "Barakalla! Samolyotda «window seat» (deraza yonida) va «aisle seat» (yo'lak yonida) atamalari qo'llaniladi.",
    stepByStepSolution: [
      "1-qadam: Transport vositalarida o'rindiq «chair» emas, «seat» deyiladi.",
      "2-qadam: «Is it possible to get...?» («...olishning iloji bormi?») juda muloyim so'rov shaklidir.",
      "3-qadam: Shu sabab «Is it possible to get a window seat?» eng aniq javob.",
    ],
  },
  {
    id: 'p-eng-4',
    subjectId: 'english',
    subjectName: 'Ingliz tili',
    type: 'mcq',
    title: "«Would you mind...» qoidasi",
    scenario:
      "Kafeda xodimdan Wi-Fi parolini bo'lishishini muloyim so'ramoqchisiz: «Would you mind ___ the Wi-Fi password?»",
    question: "Bo'sh o'ringa qaysi fe'l shakli qo'yiladi?",
    options: ['share', 'to share', 'sharing', 'shared'],
    correctIndex: 2,
    shortExplanation:
      "To'g'ri! «Would you mind» iborasidan keyin har doim gerundiy (V-ing) keladi: «sharing».",
    stepByStepSolution: [
      "1-qadam: Ingliz tilida «mind» fe'li o'zidan keyin infinitiv («to share») emas, gerundiy («V-ing») talab qiladi.",
      "2-qadam: «share» + «-ing» → «sharing».",
      "3-qadam: To'liq gap: «Would you mind sharing the Wi-Fi password?»",
    ],
  },
  {
    id: 'p-eng-5',
    subjectId: 'english',
    subjectName: 'Ingliz tili',
    type: 'mcq',
    title: 'Reys jadvali uchun zamon tanlash',
    scenario:
      "Aeroport tablosida Toshkent–London reysi 40 daqiqadan so'ng uchishi yozilgan: «Our flight ___ at 10:30.»",
    question: "Aniq transport jadvallari uchun qaysi shakl eng to'g'ri?",
    options: ['departs', 'departed', 'is going to departing', 'has departed'],
    correctIndex: 0,
    shortExplanation:
      "Ajoyib! Samolyot, poyezd va dars jadvallari qat'iy belgilangan bo'lgani uchun kelajak ma'nosida ham Present Simple («departs») ishlatiladi.",
    stepByStepSolution: [
      "1-qadam: Ingliz tilida rasmiy transport jadvallari (timetables) uchun Present Simple zamoni qo'llaniladi.",
      "2-qadam: «Our flight» uchinchi shaxs birlik (it) bo'lgani uchun fe'lga «-s» qo'shiladi.",
      "3-qadam: To'g'ri javob: «Our flight departs at 10:30.»",
    ],
  },

  // ================= INFORMATIKA (5 ta) =================
  {
    id: 'p-cs-1',
    subjectId: 'cs',
    subjectName: 'Informatika',
    type: 'mcq',
    title: '«A» harfining ikkilik (Binary) kodi',
    scenario:
      "Kompyuter klaviaturadan bosilgan katta «A» harfini ASCII jadvalidagi 65 raqami orqali 8-bitli ikkilik kodda saqlaydi.",
    question: "65 sonining 8-bitli ikkilik (0 va 1) ko'rinishi qaysi?",
    options: ['01000001', '00100001', '01100001', '10000001'],
    correctIndex: 0,
    shortExplanation:
      "To'g'ri! 65 = 64 + 1 (2⁶ + 2⁰), shuning uchun 8-bitli kod: 01000001.",
    stepByStepSolution: [
      "1-qadam: 8-bitli razryad qiymatlarini yozamiz: 128, 64, 32, 16, 8, 4, 2, 1.",
      "2-qadam: 65 sonini shu darajalar yig'indisiga ajratamiz: 65 = 64 + 1.",
      "3-qadam: 64 (2-o'rin) va 1 (8-o'rin) ostiga «1», qolganlariga «0» yozamiz → 01000001.",
    ],
  },
  {
    id: 'p-cs-2',
    subjectId: 'cs',
    subjectName: 'Informatika',
    type: 'numeric',
    title: 'Bayt va Bitlar hisobi',
    scenario:
      "Siz Telegramda 5 ta lotin harfidan iborat «SALOM» so'zini yozdingiz. Har bir ASCII harf kompyuter xotirasida 1 bayt (8 bit) joy egallaydi.",
    question: "«SALOM» so'zi kompyuter xotirasida jami nechta bit (0 va 1) bo'lib saqlanadi?",
    correctNumber: 40,
    numericTolerance: 0,
    numericUnit: 'bit',
    numericPlaceholder: 'Masalan: 40',
    shortExplanation:
      "Barakalla! 5 ta belgi × 8 bit = 40 bit (5 bayt).",
    stepByStepSolution: [
      "1-qadam: «SALOM» so'zida 5 ta lotin harfi bor (S, A, L, O, M).",
      "2-qadam: Har bir lotin harfi standart ASCII/UTF-8 da 1 bayt = 8 bit egallaydi.",
      "3-qadam: Umumiy bitlar soni: 5 × 8 = 40 bit.",
    ],
  },
  {
    id: 'p-cs-3',
    subjectId: 'cs',
    subjectName: 'Informatika',
    type: 'mcq',
    title: 'Qaysi parolni buzish ancha qiyin?',
    scenario:
      "Ikki o'quvchi yangi akkauntiga parol qo'ymoqda: 1-parol — «K#9x» (4 ta murakkab belgi), 2-parol — «yulduz-quyosh-oy» (16 ta kichik harf va chiziqcha).",
    question: "Xakerlarning brute-force dasturiga qarshi qaysi parol kuchliroq?",
    options: [
      '1-parol, chunki unda # belgisi va raqam bor',
      "2-parol, chunki parol uzunligi kombinatsiyalarni eksponensial ko'paytiradi",
      'Ikkalasining himoyasi teng',
      'Kichik harfli parolni buzib bo‘lmaydi',
    ],
    correctIndex: 1,
    shortExplanation:
      "To'g'ri! Kombinatsiyalar N^L formula bilan o'sadi — 4 belgili parol millisoniyada, 16 belgili parol esa asrlar davomida buzilmaydi!",
    stepByStepSolution: [
      "1-qadam: Brute-force kombinatsiyalari soni = (alifbo hajmi)^(parol uzunligi) = N^L.",
      "2-qadam: 4 belgili parolda hatto 94 xil belgi bo'lsa ham 94⁴ ≈ 78 million variant (GPU 0,01 soniyada buzadi).",
      "3-qadam: 16 belgili parolda esa 27¹⁶ ≈ 8 × 10²² variant bo'lib, uni topish uchun yuz minglab yillar kerak!",
    ],
  },
  {
    id: 'p-cs-4',
    subjectId: 'cs',
    subjectName: 'Informatika',
    type: 'mcq',
    title: 'Binar qidiruv (Binary Search) kuchi',
    scenario:
      "Telefon kontaktlaringizda alifbo bo'yicha tartiblangan 1 000 ta ism bor. Binar qidiruv har qadamda ro'yxatni teng yarmiga qisqartiradi.",
    question: "Eng yomon holatda kerakli ismni topish uchun ko'pi bilan nechta taqqoslash kifoya?",
    options: ['Taxminan 10 ta', '500 ta', '100 ta', '1 000 ta'],
    correctIndex: 0,
    shortExplanation:
      "Zo'r! 2¹⁰ = 1024 bo'lgani uchun har safar yarmiga bo'lib, atigi 10 ta qadamda 1000 ta yozuvdan keraklisini topamiz!",
    stepByStepSolution: [
      "1-qadam: Binar qidiruvda har bir tekshiruv qolgan elementlar sonini 2 baravar kamaytiradi (O(log₂ n)).",
      "2-qadam: 2 ning qaysi darajasi 1000 dan katta ekanini topamiz: 2⁹ = 512, 2¹⁰ = 1024.",
      "3-qadam: Demak, ko'pi bilan 10 ta qadamda istalgan ism aniq topiladi.",
    ],
  },
  {
    id: 'p-cs-5',
    subjectId: 'cs',
    subjectName: 'Informatika',
    type: 'mcq',
    title: 'Nega kompyuter aynan 0 va 1 ishlatadi?',
    scenario:
      "Zamonaviy protsessor ichida milliardlab mikroskopik tranzistorlar mavjud.",
    question: "Protsessorlar 10 ta raqam o'rniga faqat 0 va 1 dan foydalanishining asosiy texnik sababi nima?",
    options: [
      "Elektr zanjirida ikki holatni (tok bor = 1, tok yo'q = 0) juda tez va xatosiz ajratish oson",
      "Kompyuter 2 dan katta sonlarni qo'sha olmaydi",
      "Bu faqat dasturchilarga qulay bo'lsin deb o'ylab topilgan",
      "Klaviatura faqat 0 va 1 tugmalaridan iborat bo'lgani uchun",
    ],
    correctIndex: 0,
    shortExplanation:
      "Aynan shunday! Ikki kuchlanish darajasini (yoqilgan/o'chirilgan) farqlash shovqinga chidamli va soniyasiga milliardlab amallar bajarishga imkon beradi.",
    stepByStepSolution: [
      "1-qadam: Tranzistor — elektr tokini o'tkazadigan (1) yoki to'sadigan (0) elektron kalitdir.",
      "2-qadam: 10 xil kuchlanish darajasini ajratishda elektr shovqini xatolar keltirib chiqarar edi.",
      "3-qadam: Faqat «bor (1)» va «yo'q (0)» holatlari maksimal tezlik va aniqlikni ta'minlaydi.",
    ],
  },

  // ================= ASTRONOMIYA (5 ta) =================
  {
    id: 'p-astro-1',
    subjectId: 'astronomy',
    subjectName: 'Astronomiya',
    type: 'numeric',
    title: 'Oydagi vazningizni hisoblang',
    scenario:
      "Oyda gravitatsiya Yerdagidan taxminan 6 baravar kichik (g_Oy ≈ 0,165 × g_Yer).",
    question: "Agar kosmonavtning skafandrsiz Yerdagi vazni 60 kg bo'lsa, Oyda uning vazni taxminan necha kg seziladi?",
    correctNumber: 10,
    numericTolerance: 0.4,
    numericUnit: 'kg',
    numericPlaceholder: 'Masalan: 10',
    shortExplanation:
      "To'g'ri! 60 × 0,165 = 9,9 kg (taxminan 10 kg). Shuning uchun astronavtlar Oyda og'ir skafandrda ham yengil sakrab yurishgan!",
    stepByStepSolution: [
      "1-qadam: Oyda tortishish koeffitsiyenti Yerning taxminan 1/6 qismi (0,165).",
      "2-qadam: Yerdagi vaznni ko'paytiramiz: 60 kg × 0,165 = 9,9 kg.",
      "3-qadam: Taxminan 10 kg (9,9 kg ham to'g'ri qabul qilinadi).",
    ],
  },
  {
    id: 'p-astro-2',
    subjectId: 'astronomy',
    subjectName: 'Astronomiya',
    type: 'mcq',
    title: 'Marsda nega yoshimiz kichikroq?',
    scenario:
      "Yerda 15 yoshga to'lgan o'quvchi Marsga ko'chib o'tsa, Mars yillari bo'yicha atigi ~8 yoshda bo'ladi.",
    question: "Buning ilmiy sababi nimada?",
    options: [
      "Mars Quyosh atrofini 1 marta aylanib chiqishi uchun 1,88 Yer yili (687 kun) ketadi",
      "Marsda inson tanasi sekinroq ulg'ayadi",
      "Mars Quyoshga Yerdan yaqinroq joylashgan",
      "Marsda atmosfera yupqa bo'lgani uchun",
    ],
    correctIndex: 0,
    shortExplanation:
      "Barakalla! Bir sayyora yili — uning Quyosh atrofida bir marta to'liq aylanish davridir: 15 ÷ 1,88 ≈ 8 Mars yili.",
    stepByStepSolution: [
      "1-qadam: Sayyoradagi 1 yil = Quyosh atrofida 1 marta to'liq aylanish muddati (orbital davr).",
      "2-qadam: Mars Quyoshdan uzoqroq bo'lgani uchun orbitasi uzun: 1 Mars yili = 687 Yer kuni (1,88 Yer yili).",
      "3-qadam: 15 Yer yilini 1,88 ga bo'lsak ≈ 7,98 (deyarli 8 Mars yili) chiqadi.",
    ],
  },
  {
    id: 'p-astro-3',
    subjectId: 'astronomy',
    subjectName: 'Astronomiya',
    type: 'mcq',
    title: 'Yupiterda og‘irlik kuchi',
    scenario:
      "Quyosh tizimidagi eng katta sayyora Yupiterda gravitatsiya Yernikidan 2,53 baravar kuchli.",
    question: "Yerdagi vazni 50 kg bo'lgan jism Yupiterda taxminan qancha og'irlik beradi?",
    options: ['Taxminan 20 kg', 'Taxminan 50 kg', 'Taxminan 126,5 kg', 'Taxminan 250 kg'],
    correctIndex: 2,
    shortExplanation:
      "To'g'ri! 50 × 2,53 = 126,5 kg — Yupiterda oddiy ryukzak ham ulkan toshdek og'ir tuyuladi.",
    stepByStepSolution: [
      "1-qadam: Sayyoradagi vazn = Yerdagi vazn × gravitatsiya nisbati.",
      "2-qadam: Yupiter uchun koeffitsiyent 2,53 ga teng.",
      "3-qadam: 50 kg × 2,53 = 126,5 kg.",
    ],
  },
  {
    id: 'p-astro-4',
    subjectId: 'astronomy',
    subjectName: 'Astronomiya',
    type: 'mcq',
    title: 'Quyosh nuri Yerga qanchada yetadi?',
    scenario:
      "Quyoshdan Yergacha bo'lgan o'rtacha masofa 150 000 000 km, yorug'lik tezligi esa 300 000 km/s.",
    question: "Quyoshdan chiqqan yorug'lik nuri Yerga taxminan qancha vaqtda yetib keladi?",
    options: [
      'Taxminan 8 daqiqa 20 soniyada (500 soniya)',
      '1 soniyada',
      '1 soatda',
      '1 kunda',
    ],
    correctIndex: 0,
    shortExplanation:
      "Ajoyib! 150 000 000 ÷ 300 000 = 500 soniya = 8 daqiqa 20 soniya!",
    stepByStepSolution: [
      "1-qadam: Vaqt formulasi: t = Masofa ÷ Tezlik.",
      "2-qadam: t = 150 000 000 km ÷ 300 000 km/s = 500 soniya.",
      "3-qadam: 500 soniyani daqiqaga aylantiramiz: 500 ÷ 60 = 8 daqiqa 20 soniya.",
    ],
  },
  {
    id: 'p-astro-5',
    subjectId: 'astronomy',
    subjectName: 'Astronomiya',
    type: 'mcq',
    title: 'Marsga yuborilgan radio buyruq',
    scenario:
      "NASA muhandislari Yerdan Marsdagi roverga «O'ngga buril» degan signal yubordi. Radio to'lqinlar yorug'lik tezligida tarqaladi.",
    question: "Nega roverni xuddi o'yinchoq mashinadek pult bilan jonli boshqarib bo'lmaydi?",
    options: [
      "Signal Yerdan Marsgacha yorug'lik tezligida ham 4 dan 20 daqiqagacha kechikib boradi",
      "Kosmosda radio to'lqinlar tarqalmaydi",
      "Marsda elektr energiyasi ishlamaydi",
      "Signal Yerdan Marsga bir yilda boradi",
    ],
    correctIndex: 0,
    shortExplanation:
      "To'g'ri! Kosmik masofalar ulkan bo'lgani uchun hatto yorug'lik tezligida ham aloqa daqiqalar davomida kechikadi.",
    stepByStepSolution: [
      "1-qadam: Radio to'lqinlar elektromagnit to'lqin bo'lib, vakuumda yorug'lik tezligida (~300 000 km/s) yuradi.",
      "2-qadam: Yer va Mars orasidagi masofa orbitaga qarab 55 mln dan 400 mln km gacha o'zgaradi.",
      "3-qadam: Natijada signal yetib borishiga 3–22 daqiqa ketadi, shuning uchun roverlar sun'iy intellekt bilan mustaqil harakatlanadi.",
    ],
  },
];
