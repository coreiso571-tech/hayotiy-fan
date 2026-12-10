import { SubjectId } from '../types/app';

export type ModuleLabType =
  | 'math-compound'
  | 'physics-braking'
  | 'english-airport'
  | 'english-interview'
  | 'english-cafe'
  | 'cs-password'
  | 'cs-binary'
  | 'astronomy-space'
  | 'quick-check';

export interface ModuleInteractiveCheck {
  title: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonModule {
  id: string;
  order: number;
  title: string;
  shortSubtitle: string;
  whyNeededQuestion: string;
  simpleExplanation: string;
  realLifeExamples: {
    title: string;
    detail: string;
  }[];
  formulaCard: {
    label: string;
    expression: string;
    breakdown: string;
  };
  labType: ModuleLabType;
  quickCheck?: ModuleInteractiveCheck;
}

export interface SubjectLessonContent {
  subjectId: SubjectId;
  name: string;
  accentHex: string;
  accentTextClass: string;
  accentBorderHover: string;
  accentGlowHover: string;
  activeTabClass: string;
  activeBadgeClass: string;
  formulaBorderClass: string;
  tagline: string;
  labName: string;
  modules: LessonModule[];
}

export const SUBJECT_LESSONS: Record<SubjectId, SubjectLessonContent> = {
  math: {
    subjectId: 'math',
    name: 'Matematika',
    accentHex: '#6366F1',
    accentTextClass: 'text-indigo-400',
    accentBorderHover: 'hover:border-indigo-500/60',
    accentGlowHover: 'hover:shadow-[0_0_32px_rgba(99,102,241,0.2)]',
    activeTabClass:
      'bg-indigo-500/15 border-indigo-400/70 text-indigo-100 shadow-[0_0_24px_rgba(99,102,241,0.25)]',
    activeBadgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40',
    formulaBorderClass: 'border-indigo-500/35 bg-indigo-500/10',
    tagline: 'Moliyaviy savodxonlik, geometriya, ehtimollar va tahlil',
    labName: "5 ta bo'lim · Murakkab foiz simulyatori",
    modules: [
      {
        id: 'math-1',
        order: 1,
        title: "Foizlar va Jamg'arma",
        shortSubtitle: 'Murakkab foiz simulyatori',
        whyNeededQuestion: "Foizlar va murakkab jamg'arma hayotda nima uchun kerak?",
        simpleExplanation:
          "Oddiy foizda foyda faqat boshlang'ich summadan hisoblanadi. Murakkab foizda esa har yili topilgan foyda asosiy pulga qo'shilib, keyingi yili o'zi ham foyda keltiradi — xuddi tepalikdan dumalab kattalashayotgan qor to'pi kabi.",
        realLifeExamples: [
          {
            title: "Bank omonatlari va shaxsiy jamg'arma",
            detail:
              "Yoshlikdan boshlab oz-ozdan jamg'arilgan mablag' murakkab foiz tufayli 10–15 yilda bir necha baravar o'sadi.",
          },
          {
            title: "Do'kon chegirmalari va bo'lib to'lash",
            detail:
              "Ketma-ket chegirmalar (masalan, -20% va yana -10%) hamda kredit ustamalarini to'g'ri hisoblash ortiqcha xarajatdan asraydi.",
          },
          {
            title: 'Inflyatsiyadan himoyalanish',
            detail:
              "Narxlar oshish sur'atini foizlarda tushunish mablag'ning haqiqiy xarid qobiliyatini saqlab qolishga yordam beradi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Murakkab foiz',
          expression: 'A = P · (1 + r)ⁿ',
          breakdown:
            "P — boshlang'ich summa, r — yillik foiz stavkasi (o'nlik kasrda, masalan 18% = 0,18), n — yillar soni, A — yakuniy jamg'arma.",
        },
        labType: 'math-compound',
      },
      {
        id: 'math-2',
        order: 2,
        title: "Geometriya va Ta'mirlash",
        shortSubtitle: 'Xona yuzasi, arxitektura misollari',
        whyNeededQuestion: "Geometriya va yuza hisoblash hayotda nima uchun kerak?",
        simpleExplanation:
          "Uy ta'mirlash, mebel joylashtirish yoki bino qurishda uzunlik, perimetr va yuzani aniq bilmasdan ish boshlab bo'lmaydi. To'g'ri hisob-kitob qurilish materiallarini na kam, na ortiqcha sotib olish imkonini beradi.",
        realLifeExamples: [
          {
            title: "Xonaga gulqog'oz (oboy) va laminat olish",
            detail:
              "Devorlar yuzasidan eshik va deraza yuzasini ayirib tashlasangiz, nechta rulon oboy yoki necha kvadrat metr laminat kerakligi aniq chiqadi.",
          },
          {
            title: 'Pifagor teoremasi va tekis burchaklar',
            detail:
              "Ustalar xona burchagi roppa-rosa 90° ekanini tekshirish uchun 3-4-5 metrli uchburchak (Misr uchburchagi) qoidasidan foydalanishadi.",
          },
          {
            title: 'Pitsa o‘lchami va doira yuzasi',
            detail:
              "Diametri 40 sm pitsaning yuzasi 20 sm li pitsadan 2 baravar emas, balki 4 baravar katta bo'ladi (S = πr²).",
          },
        ],
        formulaCard: {
          label: "Asosiy formulalar · Yuza va To'g'ri burchak",
          expression: 'S_devor = 2 · (a + b) · h − S_eshik/deraza   |   a² + b² = c²',
          breakdown:
            "a va b — xonaning bo'yi va eni, h — shift balandligi. Pifagor teoremasi esa to'g'ri burchakli uchburchakning diagonalini aniq topadi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · Xona bo'yash",
          scenario:
            "Uzunligi 5 m, eni 4 m va balandligi 3 m bo'lgan xonaning devorlarida umumiy yuzasi 6 m² bo'lgan eshik va deraza bor. 1 litr bo'yoq 8 m² devorga yetadi.",
          question: "Xonaning barcha devorlarini bir qatlam bo'yash uchun necha litr bo'yoq kerak?",
          options: ['4 litr', '5 litr', '6 litr', '7 litr'],
          correctIndex: 2,
          explanation:
            "Devorlar umumiy yuzasi: 2 · (5 + 4) · 3 = 54 m². Eshik va derazani ayiramiz: 54 − 6 = 48 m². Bo'yoq sarfi: 48 / 8 = 6 litr.",
        },
      },
      {
        id: 'math-3',
        order: 3,
        title: 'Ehtimollar nazariyasi',
        shortSubtitle: "O'yinlar va kundalik qarorlar",
        whyNeededQuestion: 'Ehtimollar nazariyasi hayotda nima uchun kerak?',
        simpleExplanation:
          "Hayotdagi ko'p voqealar 100% aniq emas: ertaga yomg'ir yog'adimi, tirbandlik bo'ladimi yoki tanlovda yutish imkoni qancha? Ehtimollar nazariyasi tavakkalchilikni raqamga aylantirib, eng oqilona qaror qabul qilishni o'rgatadi.",
        realLifeExamples: [
          {
            title: 'Ob-havo prognozi va rejalashtirish',
            detail:
              "«Yomg'ir yog'ish ehtimoli 80%» degan xabar shunga o'xshash ob-havo sharoitlarining 10 tadan 8 tasida yog'in tushganini bildiradi.",
          },
          {
            title: "O'yin strategiyalari va lotereyalar",
            detail:
              "Kombinatorika va ehtimollikni bilgan odam lotereyada yutish ehtimoli milliondan bir ekanini anglab, pulini behuda sarflamaydi.",
          },
          {
            title: "Tibbiy tahlillar va sug'urta",
            detail:
              "Shifokorlar va sug'urta kompaniyalari kasallik yoki xavf darajasini baholashda ehtimollik modellariga tayanadi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Klassik ehtimollik',
          expression: 'P(A) = m / n   (0 ≤ P(A) ≤ 1)',
          breakdown:
            "m — biz kutayotgan qulay natijalar soni, n — barcha mumkin bo'lgan teng ehtimolli natijalar soni. Foizga o'tkazish uchun 100% ga ko'paytiriladi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Ikki o‘yin kubigi',
          scenario:
            "Stol o'yinida siz 6 qirrali standart kubikni bir marta tashlaysiz. Yurishingiz muvaffaqiyatli bo'lishi uchun juft son (2, 4 yoki 6) tushishi kerak.",
          question: "Kubikda 4 dan katta YOKI juft son emas, aynan 4 dan katta son (5 yoki 6) tushish ehtimoli nechaga teng?",
          options: ['1/6 (≈ 16,7%)', '1/3 (≈ 33,3%)', '1/2 (50%)', '2/3 (≈ 66,7%)'],
          correctIndex: 1,
          explanation:
            "Kubikda jami n = 6 ta natija bor (1, 2, 3, 4, 5, 6). 4 dan katta natijalar m = 2 ta (5 va 6). Demak, P = 2 / 6 = 1/3 ≈ 33,3%.",
        },
      },
      {
        id: 'math-4',
        order: 4,
        title: 'Funksiyalar va Grafiklar',
        shortSubtitle: "Narxlar va o'sishni tahlil qilish",
        whyNeededQuestion: 'Funksiyalar va grafiklar hayotda nima uchun kerak?',
        simpleExplanation:
          "Funksiya — bir kattalik o'zgarganda ikkinchisi qanday o'zgarishini ko'rsatadigan bog'liqlikdir. Grafik esa minglab sonlarni bitta nigohda tushunish va kelajakdagi tendensiyani ko'rish imkonini beradi.",
        realLifeExamples: [
          {
            title: 'Taksi narxi va chiziqli funksiya',
            detail:
              "Taksiga o'tirish to'lovi (masalan, 6 000 so'm) va har kilometr uchun to'lov (2 500 so'm) to'g'ridan-to'g'ri y = kx + b chiziqli funksiyasidir.",
          },
          {
            title: 'Valyuta kurslari va aksiyalar grafigi',
            detail:
              "Grafikning ko'tarilish burchagi (hosila/o'sish sur'ati) narx qanchalik tez oshayotgani yoki tushayotganini bir zumda ko'rsatadi.",
          },
          {
            title: "Ijtimoiy tarmoqlardagi viral o'sish",
            detail:
              "Har bir odam videoni 3 do'stiga ulashsa, ko'rishlar soni chiziqli emas, eksponensial funksiya (y = 3ˣ) bo'yicha portlab o'sadi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Chiziqli bog‘liqlik',
          expression: 'y = k · x + b',
          breakdown:
            "b — boshlang'ich qiymat (x = 0 bo'lgandagi to'lov/holat), k — o'zgarish tezligi (har bir birlik x ga y qanchaga oshishi).",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Taksi tarifi',
          scenario:
            "Shahardagi taksi ilovasida avtomobilga chiqish narxi b = 7 000 so'm, har bir kilometr yo'l uchun esa k = 2 500 so'm hisoblanadi.",
          question: "8 km masofaga borish narxi y = 2 500·x + 7 000 funksiyasi bo'yicha qancha bo'ladi?",
          options: ["20 000 so'm", "25 000 so'm", "27 000 so'm", "31 000 so'm"],
          correctIndex: 2,
          explanation:
            "x = 8 ni funksiyaga qo'yamiz: y = 2 500 · 8 + 7 000 = 20 000 + 7 000 = 27 000 so'm.",
        },
      },
      {
        id: 'math-5',
        order: 5,
        title: "Statistika va Ma'lumotlar",
        shortSubtitle: "O'rtacha qiymat, real hayotiy tahlil",
        whyNeededQuestion: "Statistika va ma'lumotlar tahlili hayotda nima uchun kerak?",
        simpleExplanation:
          "Bugungi dunyo ma'lumotlar ustiga qurilgan. Statistika alohida sonlar orasidagi shovqindan haqiqiy manzarani ajratib olishga va aldamchi «o'rtacha» raqamlarga ishonib qolmaslikka o'rgatadi.",
        realLifeExamples: [
          {
            title: "O'rtacha maosh va mediana farqi",
            detail:
              "Agar 4 kishi 4 mln so'm, 1 direktor 44 mln so'm olsa, o'rtacha qiymat 12 mln chiqadi, lekin haqiqiy o'rta holatni (mediana) 4 mln aniqroq aks ettiradi.",
          },
          {
            title: "Onlayn do'kon reytinglari",
            detail:
              "4,9 yulduzli va 3 ta izohli mahsulotdan ko'ra, 4,7 yulduzli va 1 200 ta izohli mahsulot statistik jihatdan ancha ishonchliroq.",
          },
          {
            title: 'Data Science va biznes qarorlari',
            detail:
              "Kompaniyalar qaysi soatda mijoz ko'p kirishini va qaysi mahsulot talabgirligini statistik ko'rsatkichlar orqali aniqlaydi.",
          },
        ],
        formulaCard: {
          label: "Asosiy qoida · O'rtacha arifmetik va Mediana",
          expression: "x̄ = (x₁ + x₂ + ... + xₙ) / n   |   Mediana = tartiblangan qatorning o'rtasi",
          breakdown:
            "Katta chetga chiqishlar (outlier) mavjud bo'lganda o'rtacha qiymat (x̄) chalg'itishi mumkin; shunday paytda mediana eng xolis ko'rsatkichdir.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Mediana kuchi',
          scenario:
            "5 nafar o'quvchi matematika testidan quyidagi ballarni oldi: 70, 75, 80, 85 va 90. Bitta yangi o'quvchi emas, balki 5 talik natija o'rniga: 60, 65, 70, 75, 100 bo'lsa-chi?",
          question: "60, 65, 70, 75, 100 sonlar qatorining medianasi (o'rtadagi qiymati) nechaga teng?",
          options: ['65', '70', '74', '75'],
          correctIndex: 1,
          explanation:
            "Qator o'sish tartibida turibdi: 60, 65, [70], 75, 100. 5 ta sonning roppa-rosa o'rtasida 70 turibdi (o'rtacha arifmetik esa 74 ga teng).",
        },
      },
    ],
  },

  physics: {
    subjectId: 'physics',
    name: 'Fizika',
    accentHex: '#06B6D4',
    accentTextClass: 'text-cyan-400',
    accentBorderHover: 'hover:border-cyan-400/60',
    accentGlowHover: 'hover:shadow-[0_0_32px_rgba(6,182,212,0.2)]',
    activeTabClass:
      'bg-cyan-500/15 border-cyan-400/70 text-cyan-100 shadow-[0_0_24px_rgba(6,182,212,0.25)]',
    activeBadgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    formulaBorderClass: 'border-cyan-500/35 bg-cyan-500/10',
    tagline: 'Harakat, elektr energiyasi, aerodinamika, optika va issiqlik',
    labName: "5 ta bo'lim · Tormoz yo'li simulyatori",
    modules: [
      {
        id: 'physics-1',
        order: 1,
        title: 'Mexanika va Harakat',
        shortSubtitle: "Avtomobilning tormoz yo'li simulyatori",
        whyNeededQuestion: "Mexanika va tormoz yo'li qonuni hayotda nima uchun kerak?",
        simpleExplanation:
          "Har qanday harakatdagi jism inersiya tufayli bir zumda to'xtay olmaydi. Avtomobilning kinetik energiyasi tezlik kvadratiga (v²) bog'liq bo'lgani uchun tezlik 2 marta oshsa, to'xtash yo'li 4 marta uzayadi.",
        realLifeExamples: [
          {
            title: "Yo'l harakati va xavfsiz masofa",
            detail:
              "Yomg'irli yoki muzlagan yo'lda shinalarning yo'l bilan ishqalanishi keskin tushadi va tormoz masofasi bir necha baravar cho'ziladi.",
          },
          {
            title: 'ABS tormoz va xavfsizlik kamarlari',
            detail:
              "Avtomobil muhandislari to'qnashuv kuchini kamaytirish uchun impuls va tormozlanish tezlashishi qonunlaridan foydalanadi.",
          },
          {
            title: 'Sport va sakrash texnikasi',
            detail:
              "Yuguruvchilar poyabzalining tagligi ishqalanishni oshirib, startda kuchliroq itarilish imkonini beradi.",
          },
        ],
        formulaCard: {
          label: "Asosiy formula · Tormoz yo'li",
          expression: 'S = v² / (2 · μ · g)',
          breakdown:
            "v — mashina tezligi (m/s), μ — yo'l va shina orasidagi ishqalanish koeffitsiyenti, g ≈ 9,81 m/s² — erkin tushish tezlanishi.",
        },
        labType: 'physics-braking',
      },
      {
        id: 'physics-2',
        order: 2,
        title: 'Elektr energiyasi',
        shortSubtitle: 'Uydagi jihozlar sarfi va hisob-kitob',
        whyNeededQuestion: 'Elektr energiyasi va quvvat qonunlari hayotda nima uchun kerak?',
        simpleExplanation:
          "Uydagi har bir elektr jihozi pasportida uning quvvati (Vatt — W) yozilgan bo'ladi. Elektr hisoblagichimiz aynan shu quvvat va jihoz ishlagan vaqtning ko'paytmasi — kilovatt-soatni (kVt·soat) o'lchaydi.",
        realLifeExamples: [
          {
            title: 'Oylik elektr to‘lovini tejash',
            detail:
              "2 000 Vt lik elektr choynak yoki dazmol 10 Vt lik LED lampochkadan 200 baravar ko'p quvvat sarflashini bilish energiyani tejashga yordam beradi.",
          },
          {
            title: 'Rozetka va uzaytirgich xavfsizligi',
            detail:
              "Bitta rozetkaga bir vaqtning o'zida dazmol, choynak va isitgich ulash tok kuchini (I = P / U) oshirib, simlarning qizib ketishiga olib keladi.",
          },
          {
            title: 'Telefon quvvatlagichi va tez zaryadlash',
            detail:
              "33 Vt va 67 Vt zaryadlagichlar batareyaga soniyasiga ko'proq Joul energiya uzatgani uchun telefonni tezroq to'ldiradi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formulalar · Elektr energiyasi va Quvvat',
          expression: 'E = P · t   |   P = U · I',
          breakdown:
            "E — sarflangan energiya (kVt·soat), P — jihoz quvvati (kVt; 1 kVt = 1 000 Vt), t — ishlash vaqti (soat), U = 220 V — uy tarmog'i kuchlanishi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Konditsioner sarfi',
          scenario:
            "Yoz kunida quvvati 1 500 Vt (1,5 kVt) bo'lgan konditsioner kuniga 4 soat ishlaydi. 1 kVt·soat elektr energiyasi narxi 600 so'm deb olaylik.",
          question: "Konditsioner 1 kunda qancha elektr energiyasi sarflaydi va uning narxi qancha bo'ladi?",
          options: [
            "3 kVt·soat — 1 800 so'm",
            "6 kVt·soat — 3 600 so'm",
            "8 kVt·soat — 4 800 so'm",
            "15 kVt·soat — 9 000 so'm",
          ],
          correctIndex: 1,
          explanation:
            "Energiya: E = 1,5 kVt · 4 soat = 6 kVt·soat. Kunlik xarajat: 6 · 600 = 3 600 so'm.",
        },
      },
      {
        id: 'physics-3',
        order: 3,
        title: 'Bosim va Aerodinamika',
        shortSubtitle: 'Samolyot qanoti, suv osti bosimi',
        whyNeededQuestion: 'Bosim va aerodinamika qonunlari hayotda nima uchun kerak?',
        simpleExplanation:
          "Bir xil kuch kichik yuzaga tushsa bosim ulkan bo'ladi (pichoq tig'i), katta yuzaga taqsimlansa bosim kamayadi (chang'i). Havo oqimida esa tezlik yuqori bo'lgan joyda bosim pasayadi — aynan shu effekt yuz tonnalik samolyotni osmonga ko'taradi.",
        realLifeExamples: [
          {
            title: 'Samolyot qanotining ko‘tarish kuchi',
            detail:
              "Qanotning ustki qismi qavariq bo'lgani uchun havo tepadan tezroq o'tadi, tepada bosim pasayadi va pastdagi yuqori bosim samolyotni yuqoriga ko'taradi (Bernulli qonuni).",
          },
          {
            title: "Suv osti kemalari va g'avvoslar",
            detail:
              "Suvda har 10 metr chuqurlashganda gidrostatik bosim yana 1 atmosferaga oshadi, shuning uchun chuqur suv osti kemalari qalin titan korpusdan yasaladi.",
          },
          {
            title: 'Poyga mashinalari va pichoq charxlash',
            detail:
              "Formula-1 mashinalaridagi teskari qanotlar (spoyler) mashinani asfaltga yopishtirib turadi, o'tkir pichoq esa kichik yuza tufayli oson kesadi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formulalar · Qattiq jism va Suyuqlik bosimi',
          expression: 'P = F / S   |   P_suv = ρ · g · h',
          breakdown:
            "F — bosim kuchi (Nyuton), S — tayanch yuzasi (m²), ρ — suyuqlik zichligi (suv uchun 1 000 kg/m³), h — chuqurlik (metr).",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Qorda yurish siri',
          scenario:
            "Qishda chuqur qor ustida oddiy etikda yursangiz botib ketasiz, ammo chang'i kiysangiz qor yuzasida bemalol sirpanasiz.",
          question: "Chang'i kiyganda qorga tushadigan bosim nega keskin kamayadi?",
          options: [
            "Odamning massasi kamayib qoladi",
            "Erkin tushish tezlanishi g o'zgaradi",
            "Tayanch yuzasi S bir necha baravar kattalashadi",
            "Qorning harorati tez ko'tariladi",
          ],
          correctIndex: 2,
          explanation:
            "P = F / S formulasiga ko'ra, kuch (og'irlik F) o'zgarmasa ham, chang'i yuzasi S juda katta bo'lgani uchun bosim P keskin pasayadi.",
        },
      },
      {
        id: 'physics-4',
        order: 4,
        title: "Optika va Yorug'lik",
        shortSubtitle: "Ko'zoynak, kameralar va kamalak",
        whyNeededQuestion: "Optika va yorug'lik qonunlari hayotda nima uchun kerak?",
        simpleExplanation:
          "Yorug'lik havodan shisha yoki suvga o'tganda tezligi o'zgarib, yo'nalishini buradi — bu hodisa sinish (refraksiya) deyiladi. Linza va prizmalar aynan shu qonun yordamida nurlarni jamlashi, yoyishi yoki ranglarga ajratishi mumkin.",
        realLifeExamples: [
          {
            title: "Ko'zoynak va kontakt linzalar",
            detail:
              "Yaqindan yoki uzoqdan ko'rish nuqsonida linzalar yorug'lik nurlarini aynan ko'z to'r pardasiga fokuslab, tiniq tasvir beradi.",
          },
          {
            title: 'Smartfon kameralari va optik tolali internet',
            detail:
              "Kamera obyektivi linzalar tizimi bilan tasvir chizsa, optik tolali internet kabeli «to'la ichki qaytish» qonuni orqali signalni minglab km ga uzatadi.",
          },
          {
            title: "Yomg'irdan keyingi kamalak",
            detail:
              "Oq quyosh nuri suv tomchilarida sinib va qaytib, 7 ta spektr rangiga ajraladi — bu yorug'lik dispersiyasidir.",
          },
        ],
        formulaCard: {
          label: "Asosiy qonun · Yorug'likning sinishi (Snellius qonuni)",
          expression: 'n₁ · sin(α) = n₂ · sin(β)   |   D = 1 / F',
          breakdown:
            "α — tushish burchagi, β — sinish burchagi, n — muhitning sindirish ko'rsatkichi, D — linzaning optik kuchi (dioptriya), F — fokus masofasi (metr).",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · Stakandagi «siniq» qoshiq",
          scenario:
            "Shaffof suvli stakanga choy qoshig'ini solsangiz, chetdan qaraganda qoshiq suv chegarasida sinib qolgandek ko'rinadi.",
          question: "Bu optik hodisa qaysi fizik qonun tufayli yuz beradi?",
          options: [
            "Yorug'likning suv va havo chegarasida sinishi (refraksiya)",
            "Suvning magnit maydoni ta'siri",
            "Gravitatsiya kuchining qoshiqni egishi",
            "Tovush to'lqinlarining aks sadosi",
          ],
          correctIndex: 0,
          explanation:
            "Yorug'lik suvda havoga qaraganda sekinroq tarqaladi. Shuning uchun suvdan havoga chiqayotgan nurlar yo'nalishini o'zgartirib (sinib) ko'zimizga yetib keladi.",
        },
      },
      {
        id: 'physics-5',
        order: 5,
        title: 'Issiqlik va Termodinamika',
        shortSubtitle: 'Termos va muzlatkich qanday ishlaydi',
        whyNeededQuestion: 'Issiqlik va termodinamika hayotda nima uchun kerak?',
        simpleExplanation:
          "Issiqlik tabiatda har doim issiqroq jismdan sovuqroq jismga 3 yo'l bilan o'tadi: issiqlik o'tkazuvchanlik, konveksiya (havo/suyuqlik oqimi) va nurlanish. Ularni boshqarish orqali biz choyni issiq, uyni salqin va oziq-ovqatni yangi saqlaymiz.",
        realLifeExamples: [
          {
            title: 'Termos ichidagi vakuum siri',
            detail:
              "Termosning ikki devori orasida havo yo'q (vakuum), ichi esa oynadek yaltiroq: vakuum o'tkazuvchanlik va konveksiyani, oyna esa issiqlik nurlanishini to'sadi.",
          },
          {
            title: 'Muzlatkich va konditsioner',
            detail:
              "Muzlatkich sovuq «ishlab chiqarmaydi» — u ichkaridagi maxsus suyuqlikni bug'latib issiqlikni yutadi va orqa panjarasidan xonaga chiqarib yuboradi.",
          },
          {
            title: 'Qishki kurtka va ikki qavatli romlar',
            detail:
              "Qishki kiyim matosining o'zi emas, uning tolalari orasida ushlanib qolgan harakatsiz havo qatlami issiqlikni tashqariga chiqarmaydi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Issiqlik miqdori',
          expression: 'Q = c · m · ΔT',
          breakdown:
            "Q — berilgan yoki olingan issiqlik energiyasi (Joul), c — moddaning solishtirma issiqlik sig'imi (suv uchun 4 200 J/(kg·°C)), m — massa (kg), ΔT — harorat o'zgarishi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Termos fizikasi',
          scenario:
            "Yaxshi sifatli metall termosning ichki va tashqi devorlari orasidan havo so'rib olinib, vakuum hosil qilinadi.",
          question: "Vakuum qatlami issiqlik uzatilishining qaysi turlarini samarali to'xtatadi?",
          options: [
            "Faqat yorug'lik nurlanishini",
            "Issiqlik o'tkazuvchanlik va konveksiyani",
            "Faqat gravitatsiya kuchini",
            "Elektr tokining o'tishini",
          ],
          correctIndex: 1,
          explanation:
            "Vakuumda havo molekulalari bo'lmagani uchun na molekulalar to'qnashuvi (o'tkazuvchanlik), na issiq havo aylanishi (konveksiya) sodir bo'la oladi.",
        },
      },
    ],
  },

  english: {
    subjectId: 'english',
    name: 'Ingliz tili',
    accentHex: '#F59E0B',
    accentTextClass: 'text-amber-400',
    accentBorderHover: 'hover:border-amber-400/60',
    accentGlowHover: 'hover:shadow-[0_0_32px_rgba(245,158,11,0.2)]',
    activeTabClass:
      'bg-amber-500/15 border-amber-400/70 text-amber-100 shadow-[0_0_24px_rgba(245,158,11,0.25)]',
    activeBadgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    formulaBorderClass: 'border-amber-500/35 bg-amber-500/10',
    tagline: 'Sayohat, IT-suhbat, kundalik muloqot va zamonlar',
    labName: "5 ta bo'lim · Dialoglar va Ovozli talaffuz",
    modules: [
      {
        id: 'english-1',
        order: 1,
        title: 'Sayohat va Aeroport',
        shortSubtitle: 'Real dialoglar + ovozli talaffuz',
        whyNeededQuestion: 'Aeroport va sayohat ingliz tili hayotda nima uchun kerak?',
        simpleExplanation:
          "Xorijga birinchi marta uchganingizda chipta ro'yxatidan o'tish (check-in), bagaj topshirish va darvozani topishda 10–15 ta tayyor xushmuomala qolipni bilish stressni butunlay yo'qotadi.",
        realLifeExamples: [
          {
            title: "Check-in va o'rindiq tanlash",
            detail:
              "«I would like to check in» va «Is it possible to get a window seat?» iboralari istalgan xalqaro aeroportda sizni ishonchli ko'rsatadi.",
          },
          {
            title: 'Pasport nazorati va bojxona',
            detail:
              "Sayohat maqsadi («I'm here for tourism / a conference») va qolish muddatini aniq aytish tekshiruvdan tez o'tishga yordam beradi.",
          },
          {
            title: 'Reys kechiksa yoki darvoza o‘zgarsa',
            detail:
              "E'lonlarni (boarding, delayed, gate change) tushunish samolyotga kechikib qolmaslik uchun eng zarur ko'nikmadir.",
          },
        ],
        formulaCard: {
          label: 'Asosiy qoida · Xushmuomala murojaat qoliplari',
          expression: 'I would like to + V1   |   Could I + V1..., please?',
          breakdown:
            "Rasmiy joylarda «I want» o'rniga «I would like to», «Give me» o'rniga esa «Could I have / get» ishlatish madaniyatli ingliz nutqining oltin qoidasidir.",
        },
        labType: 'english-airport',
      },
      {
        id: 'english-2',
        order: 2,
        title: 'IT va Ish suhbati',
        shortSubtitle: 'Job Interview uchun foydali iboralar',
        whyNeededQuestion: 'IT va ish suhbati ingliz tili hayotda nima uchun kerak?',
        simpleExplanation:
          "Global IT kompaniyalari va xalqaro grant suhbatlarida faqat texnik bilim emas, balki tajribangizni natija tilida («built», «optimized», «have been working») aniq tushuntira olish hal qiluvchi rol o'ynaydi.",
        realLifeExamples: [
          {
            title: "«Tell me about yourself» javobi",
            detail:
              "Present Perfect Continuous («I have been studying Data Science for two years») sizning uzluksiz rivojlanishingizni ko'rsatadi.",
          },
          {
            title: 'Loyiha natijalarini raqam bilan aytish',
            detail:
              "«I optimized the code and reduced loading time by 40%» kabi aniq harakat fe'llari intervyuerda kuchli taassurot qoldiradi.",
          },
          {
            title: 'Jamoaviy ishlash va savol berish',
            detail:
              "Suhbat oxirida «What does a typical day on the team look like?» kabi savol berish sizning haqiqiy qiziqishingizni bildiradi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy qoida · Tajriba va Natija qolipi',
          expression: 'I have been + V-ing (for/since)   |   Action Verb + Result',
          breakdown:
            "Hali ham davom etayotgan ko'nikmalar uchun Present Perfect Continuous, tugallangan loyiha yutuqlari uchun esa Past Simple (built, improved, fixed) ishlatiladi.",
        },
        labType: 'english-interview',
      },
      {
        id: 'english-3',
        order: 3,
        title: 'Kafe va Kundalik muloqot',
        shortSubtitle: 'Buyurtma berish, savol-javob',
        whyNeededQuestion: 'Kundalik muloqot iboralari hayotda nima uchun kerak?',
        simpleExplanation:
          "Kafe, restoran va do'konlarda ingliz tilida so'zlashuvchilar buyruq ohangidan qochib, yumshoq savol shakllarini afzal ko'rishadi. Bitta «Would you mind...» iborasi suhbatni darhol iliq muhitga olib kiradi.",
        realLifeExamples: [
          {
            title: 'Qahva va ovqat buyurtma qilish',
            detail:
              "«Could I have an iced latte with less sugar, please?» iborasi tabiiy va ona tilida so'zlashuvchilarnikidek jaranglaydi.",
          },
          {
            title: 'Wi-Fi, hisob yoki yordam so‘rash',
            detail:
              "«Would you mind sharing the Wi-Fi password?» va «Could we have the check, please?» kundalik hayotda eng ko'p qo'llaniladi.",
          },
          {
            title: 'Olib ketish yoki joyida ichish',
            detail:
              "Kassir «For here or to go?» (AQSh) yoki «Eat in or takeaway?» (Buyuk Britaniya) deb so'raganda darhol tushunib javob bera olasiz.",
          },
        ],
        formulaCard: {
          label: 'Asosiy qoida · Muloyim iltimos',
          expression: 'Would you mind + V-ing?   |   Could I have + Noun, please?',
          breakdown:
            "«Would you mind...» («Qarshi emasmisiz?») dan keyin doim V-ing keladi; unga ijobiy javob «Not at all!» («Hech qisi yo'q, marhamat!») bo'ladi.",
        },
        labType: 'english-cafe',
      },
      {
        id: 'english-4',
        order: 4,
        title: 'Zamonlar hayotda',
        shortSubtitle: 'Present Perfect va Past Simple farqi',
        whyNeededQuestion: 'Present Perfect va Past Simple farqi hayotda nima uchun kerak?',
        simpleExplanation:
          "O'zbek tilida ikkalasi ham ko'pincha o'tgan zamondek tarjima qilingani uchun o'quvchilar eng ko'p shu yerda adashadi. Farqi oddiy: Past Simple — tugagan aniq vaqt (kecha, 2023-yilda), Present Perfect — hozirga bog'liq natija yoki hayotiy tajriba.",
        realLifeExamples: [
          {
            title: "Aniq vaqt aytilganda — Past Simple",
            detail:
              "«I visited Samarkand last summer» — «last summer» o'tib ketgan aniq vaqt bo'lgani uchun faqat Past Simple (V2) ishlatiladi.",
          },
          {
            title: 'Hayotiy tajriba — Present Perfect',
            detail:
              "«I have been to Samarkand twice» — qachon borganingiz emas, umringiz davomida shunday tajribangiz borligi muhim.",
          },
          {
            title: 'Hozir ko‘rinib turgan natija',
            detail:
              "«I have lost my keys!» deganingizda kalit hozir ham yo'q va eshikni ocha olmayapsiz; «I lost my keys yesterday» esa shunchaki kechagi voqea.",
          },
        ],
        formulaCard: {
          label: 'Asosiy qoida · Vaqt ko‘rsatkichi hal qiladi',
          expression: 'Past Simple: V2 (yesterday, in 2024, ago)  ≠  Present Perfect: have/has + V3 (ever, just, already, yet)',
          breakdown:
            "Gapda «yesterday», «last week», «in 2022» kabi tugagan vaqt so'zi tursa, hech qachon «have/has + V3» ishlatmang — faqat Past Simple qo'llang.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · To'g'ri zamonni tanlang",
          scenario:
            "Do'stingiz sizga «Bu filmni ko'rganmisan?» deb so'radi. Siz esa uni o'tgan shanba kuni ko'rganingizni aytmoqchisiz.",
          question: "Qaysi inglizcha javob grammatik jihatdan 100% to'g'ri?",
          options: [
            'Yes, I have watched it last Saturday.',
            'Yes, I watched it last Saturday.',
            'Yes, I watch it last Saturday.',
            'Yes, I was watch it last Saturday.',
          ],
          correctIndex: 1,
          explanation:
            "«Last Saturday» aniq tugagan o'tgan vaqt bo'lgani uchun Present Perfect («have watched») emas, faqat Past Simple («watched») ishlatiladi.",
        },
      },
      {
        id: 'english-5',
        order: 5,
        title: 'Fikrni chiroyli ifodalash',
        shortSubtitle: "Bog'lovchilar va rasmiy yozish",
        whyNeededQuestion: "Bog'lovchilar va rasmiy yozish hayotda nima uchun kerak?",
        simpleExplanation:
          "Har bir gapni «and», «but», «so» bilan ulash o'rniga «However», «Therefore», «In addition» kabi bog'lovchilardan foydalanish insholaringiz (IELTS Writing), elektron xatlaringiz va taqdimotlaringizni bir daraja yuqoriga olib chiqadi.",
        realLifeExamples: [
          {
            title: 'IELTS insholari va universitet arizalari',
            detail:
              "«However» (biroq), «Furthermore» (bundan tashqari) va «Consequently» (natijada) fikrlar o'rtasida mantiqiy ko'prik yaratadi.",
          },
          {
            title: 'Professor yoki ish beruvchiga email yozish',
            detail:
              "«Hi, send me info» o'rniga «Dear Dr. Karimov, I am writing to inquire about...» deb boshlash professional hurmatni ko'rsatadi.",
          },
          {
            title: 'Munozarada qarama-qarshi fikr bildirish',
            detail:
              "«Although AI saves time, critical thinking remains essential» qolipi ikki fikrni chiroyli muvozanatda ifodalaydi.",
          },
        ],
        formulaCard: {
          label: "Asosiy qoida · Kuchli bog'lovchilar (Linking Words)",
          expression: "Qo'shish: Furthermore / Moreover  |  Zidlik: However / Although  |  Natija: Therefore / As a result",
          breakdown:
            "«However» va «Therefore» gap boshida kelsa, ulardan keyin albatta vergul qo'yiladi: «However, the experiment succeeded.»",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · To'g'ri bog'lovchi tanlash",
          scenario:
            "Rasmiy elektron xatda quyidagi ikki zid fikrni bog'lashingiz kerak: «The project deadline was very tight. ______, our team delivered the app on time.»",
          question: "Bo'sh joyga qaysi bog'lovchi eng mos keladi?",
          options: ['Therefore', 'However', 'Because', 'For example'],
          correctIndex: 1,
          explanation:
            "Ikkinchi gap birinchisiga zid (muddat juda qisqa bo'lishiga qaramay, jamoa vaqtida topshirdi), shuning uchun «However» («Biroq / Shunga qaramay») to'g'ri keladi.",
        },
      },
    ],
  },

  cs: {
    subjectId: 'cs',
    name: 'Informatika',
    accentHex: '#10B981',
    accentTextClass: 'text-emerald-400',
    accentBorderHover: 'hover:border-emerald-400/60',
    accentGlowHover: 'hover:shadow-[0_0_32px_rgba(16,185,129,0.2)]',
    activeTabClass:
      'bg-emerald-500/15 border-emerald-400/70 text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.25)]',
    activeBadgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    formulaBorderClass: 'border-emerald-500/35 bg-emerald-500/10',
    tagline: "Kiberxavfsizlik, ikkilik kod, algoritmlar, Internet va AI",
    labName: "5 ta bo'lim · Parol va 0/1 Binary laboratoriyalari",
    modules: [
      {
        id: 'cs-1',
        order: 1,
        title: 'Kiberxavfsizlik va Parollar',
        shortSubtitle: 'Parol xavfsizligi laboratoriyasi',
        whyNeededQuestion: 'Kiberxavfsizlik va kuchli parollar hayotda nima uchun kerak?',
        simpleExplanation:
          "Xakerlar parolingizni qo'lda emas, soniyasiga milliardlab kombinatsiyani tekshiradigan dasturlar (brute-force) bilan buzishga urinadi. Parolga har bitta yangi belgi qo'shish buzish vaqtini eksponensial ravishda oshiradi.",
        realLifeExamples: [
          {
            title: 'Bank ilovalari va shaxsiy akkauntlar',
            detail:
              "12+ belgili noyob parol va ikki bosqichli tasdiqlash (2FA) kartangiz va Telegram akkauntingizni 99% hujumlardan himoya qiladi.",
          },
          {
            title: 'Fishing (soxta havola) tuzoqlaridan saqlanish',
            detail:
              "Sayt manzilidagi bitta noto'g'ri harfni (masalan, g00gle.com) payqash parol o'g'irlanishining oldini oladi.",
          },
          {
            title: 'Har bir sayt uchun alohida parol',
            detail:
              "Birorta sayt ma'lumotlar bazasi sizib chiqsa ham, boshqa akkauntlaringizda boshqa parol bo'lsa xavfsiz qolasiz.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Parol kombinatsiyalari va Entropiya',
          expression: 'K = Nᴸ   |   H = L · log₂(N) bit',
          breakdown:
            "N — ishlatilgan belgilar alifbosi hajmi (raqamlar=10, harflar+raqamlar+belgilar=94), L — parol uzunligi. Uzunlik 2 taga oshsa, K deyarli 9 000 baravar ortadi.",
        },
        labType: 'cs-password',
      },
      {
        id: 'cs-2',
        order: 2,
        title: 'Ikkilik sanoq sistemasi',
        shortSubtitle: "Matnni 0 va 1 ga o'giruvchi laboratoriya",
        whyNeededQuestion: 'Ikkilik sanoq sistemasi (0 va 1) hayotda nima uchun kerak?',
        simpleExplanation:
          "Kompyuter ichidagi milliardlab tranzistorlar faqat ikki holatni biladi: tok o'chgan (0) yoki tok yoqilgan (1). Siz ko'rayotgan barcha harflar, rangli suratlar, videolar va musiqa aslida 8 bitli (1 bayt) 0 va 1 zanjirlaridan iborat.",
        realLifeExamples: [
          {
            title: 'Telegram xabarlari va Unicode/ASCII',
            detail:
              "Har bir harf standart raqamga ega: masalan, katta «A» harfi 65 soni, ikkilikda esa 01000001 ko'rinishida uzatiladi.",
          },
          {
            title: 'Ekran piksellari va ranglar',
            detail:
              "Rasmdagi har bir piksel qizil, yashil va ko'k (RGB) uchun 3 baytdan (24 bit) iborat bo'lib, 16 milliondan ortiq rang hosil qiladi.",
          },
          {
            title: 'Xotira hajmlari (KB, MB, GB)',
            detail:
              "Kompyuter ikkilik asosda (2ⁿ) ishlagani uchun operativ xotira modullari har doim 4 GB, 8 GB, 16 GB, 32 GB kabi 2 ning darajalarida chiqariladi.",
          },
        ],
        formulaCard: {
          label: "Asosiy qoida · 2 ning darajalari va 1 Bayt",
          expression: '1 Bayt = 8 bit   |   (b₇·128 + b₆·64 + b₅·32 + b₄·16 + b₃·8 + b₂·4 + b₁·2 + b₀·1)',
          breakdown:
            "Har bir bit 2 ning tegishli darajasini yoqadi (1) yoki o'chiradi (0). 8 ta bit yordamida 0 dan 255 gacha bo'lgan 256 xil qiymatni kodlash mumkin.",
        },
        labType: 'cs-binary',
      },
      {
        id: 'cs-3',
        order: 3,
        title: 'Algoritmlar hayotda',
        shortSubtitle: "Navigator eng qisqa yo'lni topishi",
        whyNeededQuestion: 'Algoritmlar kundalik hayotda nima uchun kerak?',
        simpleExplanation:
          "Algoritm — muammoni hal qilish uchun aniq va chekli qadamlar ketma-ketligidir. Xuddi osh pishirish retsepti kabi, dastur ham eng tez va eng kam xotira sarflaydigan algoritm orqali millionlab ma'lumot ichidan bir lahzada natija topadi.",
        realLifeExamples: [
          {
            title: "Google Maps va Yandex Navigator (Deykstra algoritmi)",
            detail:
              "Chorrahlar tugun, ko'chalar esa tirbandlik vaqtiga teng «og'irlikli» yo'llar sifatida ko'rilib, eng qisqa vaqtli marshrut soniyalar ichida hisoblanadi.",
          },
          {
            title: 'Kontaktlardan tezkor qidiruv (Ikkilik qidiruv)',
            detail:
              "Alifbo tartibidagi 1 000 ta kontaktdan keraklisini o'rtadan ikkiga bo'lib qidirish (Binary Search) orqali eng ko'pi bilan 10 ta urinishda topish mumkin.",
          },
          {
            title: 'YouTube va TikTok tavsiya tasmasi',
            detail:
              "Saralash va reyting algoritmlari qaysi videoni qancha vaqt ko'rganingizga qarab keyingi kontentni darhol tanlab beradi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy tushuncha · Algoritm tezligi (Big-O)',
          expression: 'O(1) < O(log n) < O(n) < O(n²)',
          breakdown:
            "Chiziqli qidiruv O(n) 1 million elementda 1 000 000 qadam talab qilsa, ikkilik qidiruv O(log₂ n) atigi ~20 qadamda natijani topadi!",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Ikkilik qidiruv kuchi',
          scenario:
            "Tartiblangan lug'atda 1 024 ta so'z bor. Siz har safar qidiruv sohasini roppa-rosa yarmiga qisqartirib (Binary Search) kerakli so'zni qidiryapsiz.",
          question: "Eng yomon holatda ham kerakli so'zni topish uchun ko'pi bilan nechta tekshiruv yetarli?",
          options: ['10 ta (chunki 2¹⁰ = 1024)', '64 ta', '512 ta', '1 024 ta'],
          correctIndex: 0,
          explanation:
            "Har qadamda ro'yxat 2 baravar kichrayadi: 1024 → 512 → 256 → 128 → 64 → 32 → 16 → 8 → 4 → 2 → 1. Atigi log₂(1024) = 10 qadam!",
        },
      },
      {
        id: 'cs-4',
        order: 4,
        title: 'Internet qanday ishlaydi?',
        shortSubtitle: 'IP, server va brauzerlar',
        whyNeededQuestion: 'Internet qanday ishlashini bilish hayotda nima uchun kerak?',
        simpleExplanation:
          "Internet — bu «bulut» emas, balki butun dunyo bo'ylab okean osti kabellari va aloqa minoralari bilan ulangan millionlab kompyuterlar (serverlar) tarmog'idir. Brauzeringiz sayt nomini kiritishingiz bilan manzilni topib, sahifani kichik paketlarda yuklab oladi.",
        realLifeExamples: [
          {
            title: 'DNS — Internetning telefon kitobi',
            detail:
              "Odamlar «google.com» ni eslab qoladi, kompyuterlarga esa IP-manzil (masalan, 142.250.190.46) kerak; DNS server bu tarjimani millisoniyalarda bajaradi.",
          },
          {
            title: 'HTTP va HTTPS (Qulf belgisi)',
            detail:
              "Manzil satridagi HTTPS va qulf belgisi brauzeringiz bilan server orasidagi barcha parol hamda karta ma'lumotlari shifrlanganini anglatadi.",
          },
          {
            title: 'Paketli uzatish (TCP/IP)',
            detail:
              "Siz yuborgan bitta rasm yuzlab kichik paketlarga bo'linib, har xil yo'llar bilan uchadi va qabul qiluvchida yana butun rasmga yig'iladi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy zanjir · Sayt ochilish bosqichlari',
          expression: 'Brauzer → DNS (IP topish) → HTTPS so‘rov → Server → HTML/JS javob',
          breakdown:
            "Siz havolani bosganingizdan sahifa ekranda chiqquncha atigi 100–300 millisoniya ichida shu 5 bosqich to'liq bajariladi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · DNS vazifasi',
          scenario:
            "Siz brauzer manzil satriga «uzbekistan.uz» deb yozdingiz va Enter tugmasini bosdingiz. Kompyuter qaysi serverga murojaat qilishni bilishi kerak.",
          question: "Saytning matnli nomini serverning raqamli IP-manziliga aylantirib beruvchi tizim qanday ataladi?",
          options: ['CPU (Protsessor)', 'DNS (Domain Name System)', 'USB port', 'PNG formati'],
          correctIndex: 1,
          explanation:
            "DNS (Domain Name System) xuddi telefon kontaktlar kitobi kabi domen nomini kerakli serverning IP-manziliga o'girib beradi.",
        },
      },
      {
        id: 'cs-5',
        order: 5,
        title: "Sun'iy intellekt asoslari",
        shortSubtitle: "AI qanday o'rganadi va ishlaydi",
        whyNeededQuestion: "Sun'iy intellekt (AI) qanday ishlashini bilish nima uchun kerak?",
        simpleExplanation:
          "Oddiy dasturda dasturchi har bir qoidani qo'lda yozadi. Mashinali o'rganishda (Machine Learning) esa kompyuterga minglab misollar (ma'lumotlar) beriladi va model ularning ichidagi qonuniyatlarni (pattern) o'zi topib o'rganadi.",
        realLifeExamples: [
          {
            title: "Tarjimon va ovozli yordamchilar",
            detail:
              "Neyron tarmoqlar millionlab jumlalar asosida kontekstni tushunib, matnni tarjima qiladi, nutqni taniydi va savollarga javob beradi.",
          },
          {
            title: 'Tibbiyotda rentgen va MRT tahlili',
            detail:
              "Kompyuter ko'rishi (Computer Vision) modellari shifokorlarga kasallik belgilarini erta bosqichda aniqlashga ko'maklashadi.",
          },
          {
            title: 'AI bilan to‘g‘ri ishlash va tanqidiy fikrlash',
            detail:
              "AI ehtimollik asosida javob yaratgani uchun ba'zan adashishi (gallyutsinatsiya) mumkin — shuning uchun faktlarni tekshirish juda muhim.",
          },
        ],
        formulaCard: {
          label: "Asosiy tamoyil · Mashinali o'rganish sikli",
          expression: "Ma'lumotlar (Data) + Model (Weights) → O'qitish (Loss ↓) → Bashorat (Inference)",
          breakdown:
            "Model o'qitish jarayonida har safar xato darajasini (Loss) hisoblab, ichki vaznlarini (parametrlarini) matematika yordamida aniqroq qilib sozlaydi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · AI va oddiy dastur farqi",
          scenario:
            "Siz mushuk va it rasmlarini ajratadigan dastur yaratmoqchisiz. Barcha mushuklarning rangi, burchagi va shakli turlicha.",
          question: "Zamonaviy sun'iy intellekt (Machine Learning) bu vazifani qanday hal qiladi?",
          options: [
            "Dasturchi har bir piksel uchun millionlab if-else qoidalarini qo'lda yozadi",
            "Modelga minglab belgilangan rasmlar ko'rsatilib, u xususiyatlarni o'zi o'rganadi",
            "Kompyuter internetdan bitta rasm qidirib taqqoslaydi",
            "Tasodifiy 50/50 taxmin qiladi",
          ],
          correctIndex: 1,
          explanation:
            "Mashinali o'rganishda model ko'plab misollar (dataset) orqali quloq, ko'z va kontur kabi qonuniyatlarni mustaqil o'rganib, yangi rasmlarni taniydi.",
        },
      },
    ],
  },

  astronomy: {
    subjectId: 'astronomy',
    name: 'Astronomiya',
    accentHex: '#A855F7',
    accentTextClass: 'text-purple-400',
    accentBorderHover: 'hover:border-purple-400/60',
    accentGlowHover: 'hover:shadow-[0_0_32px_rgba(168,85,247,0.22)]',
    activeTabClass:
      'bg-purple-500/15 border-purple-400/70 text-purple-100 shadow-[0_0_24px_rgba(168,85,247,0.28)]',
    activeBadgeClass: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
    formulaBorderClass: 'border-purple-500/35 bg-purple-500/10',
    tagline: "Gravitatsiya, orbitlar, yorug'lik tezligi, qora tuynuklar va GPS",
    labName: "5 ta bo'lim · Kosmosdagi vazn va yosh simulyatori",
    modules: [
      {
        id: 'astronomy-1',
        order: 1,
        title: 'Gravitatsiya va Sayyoralar',
        shortSubtitle: 'Kosmosdagi vazn va yosh simulyatori',
        whyNeededQuestion: 'Gravitatsiya va sayyoralar harakati hayotda nima uchun kerak?',
        simpleExplanation:
          "Sizning massangiz (taningizdagi modda miqdori) Oyda ham, Yupiterda ham bir xil qoladi. Lekin har bir sayyoraning tortishish kuchi har xil bo'lgani uchun vazningiz keskin o'zgaradi: Oyda 6 baravar yengil, Yupiterda esa 2,5 baravar og'ir bo'lasiz.",
        realLifeExamples: [
          {
            title: 'Okeanlardagi suv ko‘tarilishi va pasayishi',
            detail:
              "Oyning gravitatsiya kuchi Yer okeanlarini tortib, kuniga ikki marta suv sathi ko'tarilishi (qalqish) hodisasini keltirib chiqaradi.",
          },
          {
            title: 'Kosmonavtlar salomatligi va mashg‘ulotlari',
            detail:
              "Xalqaro kosmik stansiyada vaznsizlik tufayli suyak va mushaklar zaiflashmasligi uchun astronavtlar kuniga 2 soat maxsus trenajyorlarda shug'ullanadi.",
          },
          {
            title: 'Raketalar va birinchi kosmik tezlik',
            detail:
              "Yer tortishishini yengib orbitaga chiqish uchun raketa kamida 7,9 km/s (soatiga 28 400 km) tezlikka erishishi shart.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Sayyoradagi og‘irlik va Tortishish',
          expression: 'P = m · g_sayyora   |   F = G · (M · m) / R²',
          breakdown:
            "m — o'zgarmas massa (kg), g_sayyora — sayyora sirtidagi erkin tushish tezlanishi (Yerda 9,81; Oyda 1,62; Marsda 3,72; Yupiterda 24,79 m/s²).",
        },
        labType: 'astronomy-space',
      },
      {
        id: 'astronomy-2',
        order: 2,
        title: 'Quyosh tizimi va Orbitlar',
        shortSubtitle: 'Yil, kun va fasllar almashishi',
        whyNeededQuestion: 'Orbitlar va fasllar mexanikasi hayotda nima uchun kerak?',
        simpleExplanation:
          "Ko'pchilik qishda Yer Quyoshdan uzoqlashadi deb o'ylaydi, ammo asl sabab boshqa! Yer o'z aylanish o'qida 23,5° qiyshaygan holda Quyosh atrofida aylanadi — qaysi yarimshar Quyoshga og'sa, o'sha yerda yoz bo'ladi.",
        realLifeExamples: [
          {
            title: 'Kalendar va kabisa yili (29-fevral)',
            detail:
              "Yer Quyosh atrofini roppa-rosa 365 emas, 365,242 kunda aylanadi; har 4 yilda qo'shiladigan 1 kun fasllarning siljib ketishini to'xtatadi.",
          },
          {
            title: 'Shimoliy va Janubiy yarimshar fasllari',
            detail:
              "O'zbekistonda yanvar oyida qish bo'lib qor yog'ayotganda, Avstraliyada yozning eng issiq mavsumi hukm suradi.",
          },
          {
            title: 'Quyosh panellarini to‘g‘ri burchakda o‘rnatish',
            detail:
              "Quyoshning yil davomidagi balandligini bilish quyosh elektr stansiyalaridan maksimal energiya olish imkonini beradi.",
          },
        ],
        formulaCard: {
          label: "Asosiy fakt · Yer o'qining og'ishi va Kepler qonuni",
          expression: 'θ_Yer = 23,5°   |   T² ∝ a³',
          breakdown:
            "Sayyora Quyoshdan qanchalik uzoqda (a) bo'lsa, uning aylanish davri (T — yil uzunligi) shunchalik katta bo'ladi: Mars yili 687 Yer kuniga teng.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Fasllarning haqiqiy sababi',
          scenario:
            "Qizig'i shundaki, Yer Quyoshga eng yaqin nuqtasiga (perigeliy) aynan yanvar oyida keladi, lekin O'zbekistonda yanvarda qish bo'ladi.",
          question: "Yerda fasllar almashishining asosiy sababi nima?",
          options: [
            "Yerning Quyoshdan uzoqlashib-yaqinlashishi",
            "Yer aylanish o'qining orbita tekisligiga nisbatan 23,5° og'ganligi",
            "Oyning Quyosh nurini har qishda to'sib qo'yishi",
            "Quyosh haroratining har 6 oyda pasayishi",
          ],
          correctIndex: 1,
          explanation:
            "23,5° og'ish tufayli yozda Quyosh nurlari yerga tikroq tushadi va kunlar uzun bo'ladi, qishda esa nurlar qiyaroq tushib kamroq isitadi.",
        },
      },
      {
        id: 'astronomy-3',
        order: 3,
        title: "Yorug'lik tezligi va Masofalar",
        shortSubtitle: "Yulduzlarning o'tmishini ko'rish",
        whyNeededQuestion: "Yorug'lik tezligi va yorug'lik yili hayotda nima uchun kerak?",
        simpleExplanation:
          "Koinot shu qadar ulkanki, kilometrlar bilan o'lchash noqulay. Yorug'lik soniyasiga 300 000 km uchadi — lekin shunda ham Quyosh nuri bizga 8,3 daqiqada, eng yaqin yulduz nuri esa 4,2 yilda yetib keladi. Demak, tungi osmonga qaraganda biz doim o'tmishni ko'ramiz!",
        realLifeExamples: [
          {
            title: 'Marsdagi roverlarni boshqarish kechikishi',
            detail:
              "Yerdan Marsga radio signal (yorug'lik tezligida) borib-qaytishi 6 dan 44 daqiqagacha vaqt oladi, shuning uchun marsxodlar ko'p qarorlarni avtonom qabul qiladi.",
          },
          {
            title: 'Jeyms Uebb (JWST) va koinotning yoshligi',
            detail:
              "13 milliard yorug'lik yili uzoqlikdagi galaktikalarni suratga olish orqali astronomlar koinotning ilk davrlarini jonli o'rganishadi.",
          },
          {
            title: "Optik aloqa va ping (kechikish) chegarasi",
            detail:
              "Hatto eng tezkor internet signali ham yorug'lik tezligidan tez yura olmaydi — Toshkentdan AQSh serveriga signal borib-qaytishida fizik minimal kechikish bor.",
          },
        ],
        formulaCard: {
          label: "Asosiy konstantalar · Yorug'lik tezligi va Yorug'lik yili",
          expression: 'c ≈ 300 000 km/s   |   1 yorug‘lik yili ≈ 9,46 · 10¹² km',
          breakdown:
            "Yorug'lik yili vaqt emas, MASOFA birligidir — u yorug'lik nuri vakuumda roppa-rosa 1 Yer yili davomida bosib o'tadigan ulkan yo'lni bildiradi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · Oydan kelayotgan signal",
          scenario:
            "Yer bilan Oy orasidagi o'rtacha masofa taxminan 384 000 km. Yorug'lik va radio to'lqinlar tezligi 300 000 km/s.",
          question: "Oydagi astronavt «Salom!» deganida radio signal Yerga taxminan qancha vaqtda yetib keladi?",
          options: ['0,01 soniyada', '1,28 soniyada', '8,3 daqiqada', '1 soatda'],
          correctIndex: 1,
          explanation:
            "Vaqt t = S / c = 384 000 / 300 000 ≈ 1,28 soniya. Shuning uchun Oy bilan jonli muloqotda 2,5 soniyalik borib-qaytish pauzasi seziladi.",
        },
      },
      {
        id: 'astronomy-4',
        order: 4,
        title: 'Qora tuynuklar va Vaqt',
        shortSubtitle: 'Nisbiylik nazariyasi oddiy tilda',
        whyNeededQuestion: 'Nisbiylik nazariyasi va qora tuynuklar nima uchun muhim?',
        simpleExplanation:
          "Eynshteyn isbotlaganidek, fazo va vaqt qattiq devor emas, balki cho'ziladigan «mato»dir. Qora tuynuk — gravitatsiyasi shu qadar kuchli fazo hududiki, uning hodisalar ufqidan hatto yorug'lik ham qochib chiqa olmaydi va uning yaqinida vaqt sekinlashadi.",
        realLifeExamples: [
          {
            title: 'Gravitatsiyaviy vaqt sekinlashuvi',
            detail:
              "«Interstellar» filmidagi kabi kuchli tortishish maydonida soatlar sekinroq yuradi — bu fantaziya emas, atom soatlari bilan tajribada isbotlangan fizik fakt.",
          },
          {
            title: 'Birinchi qora tuynuk surati (Event Horizon Telescope)',
            detail:
              "Olimlar butun Yer sharidagi radioteleskoplarni yagona tarmoqqa birlashtirib, M87* va Somon Yo'li markazidagi Sagittarius A* qora tuynuklarining soyasini suratga olishdi.",
          },
          {
            title: 'Gravitatsiya to‘lqinlarini tutish (LIGO)',
            detail:
              "Ikki qora tuynuk to'qnashganda fazo-vaqtda tarqalgan to'lqinlar lazer interferometrlari orqali koinotni yangicha «eshitish» imkonini berdi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · Shvartsshild radiusi (Hodisalar ufqi)',
          expression: 'R_s = (2 · G · M) / c²',
          breakdown:
            "M — jism massasi, G — gravitatsiya doimiysi, c — yorug'lik tezligi. Agar Yer shu radiusgacha (atigi ~9 mm — yong'oqdek!) siqilsa, qora tuynukka aylanar edi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: 'Tezkor amaliy misol · Qora tuynuk va Quyosh',
          scenario:
            "Tasavvur qiling, Quyoshimiz massasi o'zgarmagan holda birdaniga xuddi shu massadagi qora tuynukka aylanib qoldi.",
          question: "Yerning Quyosh atrofidagi orbitasi bilan nima sodir bo'lar edi?",
          options: [
            "Yer darhol qora tuynuk ichiga so'rilib ketardi",
            "Yer orbitasini o'zgartirmay aylanishda davom etardi (faqat yorug'lik va issiqlik yo'qolardi)",
            "Yer koinotga uchib chiqib ketardi",
            "Yerning aylanishi 100 baravar tezlashardi",
          ],
          correctIndex: 1,
          explanation:
            "Qora tuynuk «changyutgich» emas: uzoq masofada tortishish kuchi faqat massaga bog'liq. Quyosh massasi o'zgarmagani uchun Yer orbitasi o'sha-o'sha qolardi!",
        },
      },
      {
        id: 'astronomy-5',
        order: 5,
        title: "Sun'iy yo'ldoshlar va GPS",
        shortSubtitle: 'Koinot texnologiyalari telefonimizda',
        whyNeededQuestion: "Sun'iy yo'ldoshlar va GPS kundalik hayotda nima uchun kerak?",
        simpleExplanation:
          "Taksi chaqirganingizda yoki xaritada joylashuvingizni ko'rganingizda telefoningiz Yerdan 20 200 km balandlikda uchayotgan kamida 4 ta GPS sun'iy yo'ldoshining atom soatlaridan signal qabul qilib, masofani hisoblaydi.",
        realLifeExamples: [
          {
            title: "Taksi, yetkazib berish va xarita navigatsiyasi",
            detail:
              "Trilateratsiya usuli orqali 4 ta yo'ldoshdan kelgan signallarning nanosekundlik vaqt farqi sizning koordinatangizni 2–5 metr aniqlikda topadi.",
          },
          {
            title: 'Eynshteyn tuzatishi bo‘lmasa GPS ishlamaydi!',
            detail:
              "Orbital tezlik va pastroq gravitatsiya tufayli yo'ldosh soatlari Yer soatidan kuniga +38 mikrosoniya oldinga ketadi; nisbiylik tuzatishi bo'lmasa xarita kuniga 10 km adashar edi.",
          },
          {
            title: 'Ob-havo, qishloq xo‘jaligi va sun’iy yo‘ldosh interneti',
            detail:
              "Meteorologiya yo'ldoshlari bo'ronlarni oldindan aniqlasa, past orbitadagi yo'ldosh tarmoqlari eng olis hududlarga ham internet yetkazadi.",
          },
        ],
        formulaCard: {
          label: 'Asosiy formula · GPS masofa hisoblash (Trilateratsiya)',
          expression: 'd = c · Δt   (kamida 4 ta yo‘ldosh: x, y, z va vaqt t)',
          breakdown:
            "c — yorug'lik tezligi (~30 sm / nanosekund), Δt — signalning yo'ldoshdan telefoningizgacha yetib kelish vaqti. Atigi 10 nanosekund xato 3 metr siljish beradi.",
        },
        labType: 'quick-check',
        quickCheck: {
          title: "Tezkor amaliy misol · GPS aniqligi va Eynshteyn",
          scenario:
            "GPS yo'ldoshlari bortida o'ta aniq atom soatlari o'rnatilgan bo'lib, ular doimiy ravishda Eynshteyn nisbiylik nazariyasi bo'yicha kuniga 38 mikrosoniyaga tuzatilib turiladi.",
          question: "Agar muhandislar nisbiylik nazariyasini hisobga olmaganida nima bo'lar edi?",
          options: [
            "GPS hech qanday o'zgarishsiz ishlardi",
            "Joylashuv aniqligi har kuni taxminan 10–11 km ga xato qilib ketardi",
            "Sun'iy yo'ldoshlar Yerga qulab tushardi",
            "Telefon batareyasi 1 daqiqada tugardi",
          ],
          correctIndex: 1,
          explanation:
            "Yorug'lik 38 mikrosoniyada (38 × 10⁻⁶ s × 300 000 km/s) taxminan 11,4 km masofa bosadi — shuning uchun nisbiylik tuzatishisiz navigatsiya bir kundayoq yaroqsiz bo'lardi!",
        },
      },
    ],
  },
};
