import React, { useEffect, useRef, useState } from 'react';
import { UILang } from './PromoPlayerModal';
import { SHOW_B2B_SPOILERS } from '../config/siteConfig';

interface AstanaMarathonJourneyProps {
  lang: UILang;
}

interface MilestoneCopy {
  km: string;
  kg: string;
  landmark: string;
  title: string;
  body: string;
  image: string;
  caption: string;
}

const JOURNEY_COPY: Record<
  UILang,
  {
    eyebrow: string;
    heading: string;
    sub: string;
    kmUnit: string;
    kgUnit: string;
    finishLabel: string;
    milestones: MilestoneCopy[];
  }
> = {
  ru: {
    eyebrow: 'МАРШРУТ ТРАНСФОРМАЦИИ · 42.2 КМ ПО АСТАНЕ',
    heading: 'Листайте вниз — пройдите дистанцию вместе с Расулом',
    sub: 'От ночного стадиона с весом 207 кг через лагерь JANA MEN и знаковые силуэты Астаны — к финишной арке реального марафона.',
    kmUnit: 'КМ',
    kgUnit: 'КГ',
    finishLabel: 'ФИНИШ 42.2',
    milestones: [
      {
        km: '00.0 КМ',
        kg: '207 КГ',
        landmark: 'АСТАНА АРЕНА · СТАРТ',
        title: 'Невидимка в оранжевом жилете',
        body: 'Подтрибунная каморка, постеры Джеки Чана и тяжёлое дыхание. После ночной гибели Артёма (бывшего детдомовца и зэка, похудевшего с 200 до 110 кг ради дочери Юли) Расул в панике забирает его рюкзак — с марафонкой, дневником и пульсометром.',
        image: './stills/still_stadium_vest.webp',
        caption: 'Акт I · Ночной стадион Астаны',
      },
      {
        km: '14.5 КМ',
        kg: '182 КГ',
        landmark: 'МОСТ ЧЕРЕЗ ЕСИЛЬ · ЛАГЕРЬ JANA MEN',
        title: '12 гигантов, клетка-сетка и живая любовь',
        body: 'Надев марафонку Артёма под именем «Султан», Расул попадает в лагерь Айтыма среди 12 гигантов — чья комедия взрывается за клеткой-сеткой у генератора хоровым пением «Я — это ты». Эльвира учит его читать и верить в себя, и между ними рождается любовь.',
        image: './stills/still_janamen_orange_lineup.webp',
        caption: 'Акт II · 12 гигантов лагеря JANA MEN',
      },
      {
        km: '28.0 КМ',
        kg: '158 КГ',
        landmark: 'БАЙТЕРЕК · ХАН ШАТЫР · ПИРАМИДА',
        title: 'Новое дыхание и правда о дневнике',
        body: 'Килограммы уходят вместе со страхом. Впервые без стыда глядя в зеркало, Расул узнаёт правду о прошлом Артёма — и решает бежать уже не за чужую легенду, а ради живых.',
        image: './stills/still_dulyga_blinds.webp',
        caption: 'Акт III · Достоинство и выбор',
      },
      {
        km: '42.2 КМ',
        kg: '135 КГ',
        landmark: 'EXPO «НУР АЛЕМ» · ФИНИШНАЯ АРКА',
        title: SHOW_B2B_SPOILERS
          ? 'Разворот за 10 метров до финиша и новая семья'
          : 'Финишная прямая: выбор длиною в жизнь',
        body: SHOW_B2B_SPOILERS
          ? 'Реальный марафон Астаны среди тысяч бегунов. За 10 метров до арки Расул побеждает детский страх и спасает чужую жизнь — а в солнечном финале они с Эльвирой воспитывают приёмного сына из детдома.'
          : 'Реальный марафон Астаны среди тысяч бегунов. На последних метрах дистанции Расул делает главный выбор жизни, обретая своё имя и настоящую семью.',
        image: './stills/still_finish_arch.webp',
        caption: 'Финал · Живая съёмка Астана Марафона',
      },
    ],
  },
  kk: {
    eyebrow: 'ӨЗГЕРІС МАРШРУТЫ · АСТАНА БОЙЫМЕН 42.2 КМ',
    heading: 'Төмен жылжытыңыз — Расулмен бірге 42.2 шақырымды өтіңіз',
    sub: '207 келі салмақпен түнгі стадионнан бастап, JANA MEN лагері мен Астананың басты нысандары арқылы нағыз марафон мәресіне дейін.',
    kmUnit: 'КМ',
    kgUnit: 'КГ',
    finishLabel: 'МӘРЕ 42.2',
    milestones: [
      {
        km: '00.0 КМ',
        kg: '207 КГ',
        landmark: 'АСТАНА АРЕНА · БАСТАУ',
        title: 'Қызғылт-сары жилеттегі «көрінбейтін» жан',
        body: 'Стадион астындағы бөлме мен Джеки Чан постерлері. Түнгі жолақта Артём көз жұмған соң, Расул оның рюкзагын (ішінде марафонка, күнделік және пульсометр) алып кетеді.',
        image: './stills/still_stadium_vest.webp',
        caption: 'I Акт · Түнгі стадион',
      },
      {
        km: '14.5 КМ',
        kg: '182 КГ',
        landmark: 'ЕСІЛ КӨПІРІ · JANA MEN ЛАГЕРІ',
        title: 'Тор-қоршаудағы 12 алып және махаббат',
        body: 'Артёмның марафонкасын киіп «Сұлтан» атымен 12 алыптың ортасына түскен Расул тор-қоршауда «Я — это ты» әнін бірге шырқайды. Эльвира оған оқуды және өзіне сенуді үйретіп, екеуінің арасында махаббат туады.',
        image: './stills/still_janamen_orange_lineup.webp',
        caption: 'II Акт · JANA MEN лагерінің 12 алыбы',
      },
      {
        km: '28.0 КМ',
        kg: '158 КГ',
        landmark: 'БӘЙТЕРЕК · ХАН ШАТЫР · ПИРАМИДА',
        title: 'Жаңа тыныс және күнделік шындығы',
        body: 'Артық салмақпен бірге қорқыныш та кетеді. Айнаға алғаш рет ұялмай қараған Расул Артём туралы ащы шындықты біліп, өз таңдауын жасайды.',
        image: './stills/still_dulyga_blinds.webp',
        caption: 'III Акт · Абырой мен таңдау',
      },
      {
        km: '42.2 КМ',
        kg: '135 КГ',
        landmark: 'EXPO «НҰР ӘЛЕМ» · МӘРЕ АРКАСЫ',
        title: SHOW_B2B_SPOILERS
          ? 'Мәреге 10 метр қалғандағы шешім және жаңа отбасы'
          : 'Мәре сызығындағы шешуші таңдау',
        body: SHOW_B2B_SPOILERS
          ? 'Мыңдаған желаяқ қатысқан нағыз Астана марафоны. Мәреге 10 метр қалғанда Расул өзге адамның өмірін құтқарып, финалда Эльвира екеуі балалар үйінен ұл асырап алады.'
          : 'Мыңдаған желаяқ қатысқан нағыз Астана марафоны. Қашықтықтың соңғы метрлерінде Расул өз есімі мен шынайы отбасына апарар шешім қабылдайды.',
        image: './stills/still_finish_arch.webp',
        caption: 'Финал · Нағыз Астана марафонындағы түсірілім',
      },
    ],
  },
  en: {
    eyebrow: 'THE 42.2 KM TRANSFORMATION ROUTE · ASTANA',
    heading: 'Scroll down to run the distance with Rasul',
    sub: 'Follow his physical and emotional transformation from 207 kg at the night stadium past Astana’s iconic skyline to the live marathon finish arch.',
    kmUnit: 'KM',
    kgUnit: 'KG',
    finishLabel: 'FINISH 42.2',
    milestones: [
      {
        km: '00.0 KM',
        kg: '207 KG',
        landmark: 'ASTANA ARENA · START LINE',
        title: 'The Invisible Man & Artyom’s Backpack',
        body: 'A basement room lined with Jackie Chan posters. After former convict Artyom dies on the night track, Rasul panics and grabs his backpack—containing his marathon jersey, diary, and smartwatch.',
        image: './stills/still_stadium_vest.webp',
        caption: 'Act I · Night Stadium, Astana',
      },
      {
        km: '14.5 KM',
        kg: '182 KG',
        landmark: 'ISHIM BRIDGE · JANA MEN CAMP',
        title: '12 Giants, The Wire-Mesh Cage & Love',
        body: 'Wearing Artyom’s jersey as "Sultan," Rasul joins 12 JANA MEN giants—who rattle a police wire-mesh cage by a generator singing "Ya Eto Ty" together—while Elvira teaches him to read and believe in himself, sparking true love.',
        image: './stills/still_janamen_orange_lineup.webp',
        caption: 'Act II · 12 Giants of JANA MEN Camp',
      },
      {
        km: '28.0 KM',
        kg: '158 KG',
        landmark: 'BAITEREK · KHAN SHATYR · PYRAMID',
        title: 'Reclaiming Dignity & Facing the Truth',
        body: 'As the weight drops, so does the shame. Seeing himself in a mirror with pride for the first time, Rasul uncovers Artyom’s real past—and chooses to run for the living.',
        image: './stills/still_dulyga_blinds.webp',
        caption: 'Act III · Pride and Choice',
      },
      {
        km: '42.2 KM',
        kg: '135 KG',
        landmark: 'EXPO NUR ALEM · FINISH ARCH',
        title: SHOW_B2B_SPOILERS
          ? '10 Meters From Glory & A New Family'
          : 'The Final Stretch: What Truly Matters',
        body: SHOW_B2B_SPOILERS
          ? 'Shot live inside the real Astana Marathon. Ten meters from the finish arch, Rasul conquers his childhood fear and saves Yulia—leading to a sunlit finale where he and Elvira raise their adopted son from an orphanage.'
          : 'Shot live inside the real Astana Marathon surrounded by thousands of runners. In the final heartbeat before the finish arch, Rasul makes a choice that earns his true name and a real family.',
        image: './stills/still_finish_arch.webp',
        caption: 'Finale · Live Astana Marathon Capture',
      },
    ],
  },
  zh: {
    eyebrow: '阿斯塔纳 42.2 公里蜕变路线 · 随滚动奔跑',
    heading: '向下滑动，陪拉苏尔一起跑完 42.2 公里',
    sub: '从207公斤的深夜体育场出发，穿越 JANA MEN 减重营与阿斯塔纳地标天际线，一路蜕变奔向万人马拉松终点拱门。',
    kmUnit: '公里',
    kgUnit: '公斤',
    finishLabel: '终点 42.2',
    milestones: [
      {
        km: '00.0 公里',
        kg: '207 公斤',
        landmark: '阿斯塔纳竞技场 · 起点',
        title: '身着橙色背心的“透明人”与背包',
        body: '贴满成龙海报的看台储物间。深夜跑道上阿尔乔姆意外离世后，拉苏尔慌乱中带走他的背包——内装马拉松战袍、日记本与心率表。',
        image: './stills/still_stadium_vest.webp',
        caption: '第一幕 · 深夜体育场',
      },
      {
        km: '14.5 公里',
        kg: '182 公斤',
        landmark: '伊希姆河大桥 · JANA MEN 训练营',
        title: '十二巨人铁丝网合唱与真爱觉醒',
        body: '穿上马拉松战袍化名“苏丹”加入12位 JANA MEN 巨人，被警察关进发电机旁铁丝网后齐唱《我是你》笑泪交织；艾尔薇拉教他读书与自信，两人萌生真爱。',
        image: './stills/still_janamen_orange_lineup.webp',
        caption: '第二幕 · JANA MEN 十二巨人兄弟连',
      },
      {
        km: '28.0 公里',
        kg: '158 公斤',
        landmark: '巴伊杰列克观景塔 · 可汗之帐 · 和平宫',
        title: '轻盈呼吸与日记背后的真相',
        body: '随着体重一层层褪去，拉苏尔第一次自信地直视镜中的自己。在得知阿尔乔姆的真实过去后，他决定不再为虚幻传说而跑。',
        image: './stills/still_dulyga_blinds.webp',
        caption: '第三幕 · 尊严与觉醒',
      },
      {
        km: '42.2 公里',
        kg: '135 公斤',
        landmark: '世博球形馆 · 万人马拉松终点拱门',
        title: SHOW_B2B_SPOILERS ? '距离终点10米的逆转与温暖新家' : '终点线前的终极抉择',
        body: SHOW_B2B_SPOILERS
          ? '阿斯塔纳官方万人马拉松实景拍摄。终点前10米拉苏尔战胜童年恐惧挺身救人；阳光结局中他与艾尔薇拉收养孤儿院男孩，组建真正的家。'
          : '阿斯塔纳官方万人马拉松实景拍摄。在触手可及的终点拱门前，拉苏尔迎来改写命运的终极一战——赢回真名与真正的家。',
        image: './stills/still_finish_arch.webp',
        caption: '高潮终章 · 万人马拉松真实赛场跟拍',
      },
    ],
  },
};

/* Architectural Line-Art Landmarks of Astana (Editorial Thin-Line Ink Style) */
const LandmarkIllustration: React.FC<{ index: number; active: boolean }> = ({ index, active }) => {
  const stroke = active ? '#0F2342' : '#94A3B8';
  const accent = active ? '#E61E2A' : '#CBD5E1';
  const sky = active ? '#2563EB' : '#CBD5E1';

  if (index === 0) {
    // Astana Arena Stadium + Night Floodlights + Running Track
    return (
      <svg viewBox="0 0 220 96" className="w-44 sm:w-52 h-auto transition-all duration-500" fill="none">
        {/* Floodlight towers */}
        <path d="M26 78 L32 22 M22 22 L42 22 M25 27 L39 27" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M194 78 L188 22 M178 22 L198 22 M181 27 L195 27" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="32" cy="18" r="3" fill={accent} />
        <circle cx="188" cy="18" r="3" fill={accent} />
        {/* Astana Arena iconic curved roof */}
        <path
          d="M42 74 C52 34, 168 34, 178 74 Z"
          stroke={stroke}
          strokeWidth="2"
          fill={active ? 'rgba(37, 99, 235, 0.06)' : 'none'}
        />
        <path d="M58 74 C68 44, 152 44, 162 74" stroke={sky} strokeWidth="1.3" strokeDasharray="4 3" />
        <path d="M84 52 L84 74 M110 46 L110 74 M136 52 L136 74" stroke={stroke} strokeWidth="1.2" opacity="0.65" />
        {/* Track lanes */}
        <path d="M12 82 Q110 74 208 82" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M18 89 Q110 81 202 89" stroke={stroke} strokeWidth="1.1" strokeDasharray="5 4" opacity="0.5" />
      </svg>
    );
  }

  if (index === 1) {
    // Ishim River Arch Bridge + JANA MEN Camp
    return (
      <svg viewBox="0 0 220 96" className="w-44 sm:w-52 h-auto transition-all duration-500" fill="none">
        {/* Iconic Astana pedestrian bridge arch */}
        <path d="M14 66 L206 66" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        <path d="M30 66 Q110 12 190 66" stroke={stroke} strokeWidth="2.2" />
        <path d="M52 66 Q110 26 168 66" stroke={sky} strokeWidth="1.3" />
        {/* Suspension cables */}
        <path
          d="M66 47 L66 66 M88 37 L88 66 M110 34 L110 66 M132 37 L132 66 M154 47 L154 66"
          stroke={stroke}
          strokeWidth="1.1"
          opacity="0.7"
        />
        <circle cx="110" cy="34" r="3.5" fill={accent} />
        {/* Ishim River waves */}
        <path d="M22 77 Q52 71 82 77 T142 77 T202 77" stroke={sky} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M38 86 Q68 81 98 86 T158 86 T194 86" stroke={sky} strokeWidth="1.1" opacity="0.55" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 2) {
    // Baiterek Tower + Khan Shatyr Tent + Pyramid of Peace
    return (
      <svg viewBox="0 0 240 104" className="w-48 sm:w-56 h-auto transition-all duration-500" fill="none">
        {/* Khan Shatyr tilted spire (left) */}
        <path
          d="M14 90 L46 36 L82 90 Z"
          stroke={stroke}
          strokeWidth="1.7"
          fill={active ? 'rgba(37, 99, 235, 0.05)' : 'none'}
        />
        <path d="M46 36 L58 22 M34 90 L46 36 M58 90 L46 36" stroke={sky} strokeWidth="1.1" opacity="0.75" />

        {/* Baiterek Monument (center) */}
        <path d="M108 90 L114 42 M132 90 L126 42 M120 90 L120 44" stroke={stroke} strokeWidth="1.8" />
        <path d="M102 36 C106 44, 134 44, 138 36" stroke={stroke} strokeWidth="1.6" />
        <path d="M100 28 C108 42, 132 42, 140 28" stroke={stroke} strokeWidth="1.5" />
        <circle
          cx="120"
          cy="24"
          r="10"
          stroke={accent}
          strokeWidth="2"
          fill={active ? 'rgba(245, 158, 11, 0.22)' : 'none'}
        />

        {/* Pyramid — Palace of Peace (right) */}
        <path
          d="M164 90 L196 44 L228 90 Z"
          stroke={stroke}
          strokeWidth="1.7"
          fill={active ? 'rgba(15, 35, 66, 0.05)' : 'none'}
        />
        <path d="M180 67 L212 67 M172 78 L220 78 M196 44 L196 90" stroke={sky} strokeWidth="1" opacity="0.65" />
        <line x1="8" y1="90" x2="232" y2="90" stroke={stroke} strokeWidth="1.4" opacity="0.45" />
      </svg>
    );
  }

  // EXPO Sphere "Nur Alem" + Astana Marathon 42.2 Finish Arch
  return (
    <svg viewBox="0 0 230 100" className="w-48 sm:w-56 h-auto transition-all duration-500" fill="none">
      {/* EXPO Nur Alem Glass Sphere (left) */}
      <circle
        cx="60"
        cy="54"
        r="28"
        stroke={stroke}
        strokeWidth="1.8"
        fill={active ? 'rgba(37, 99, 235, 0.06)' : 'none'}
      />
      <ellipse cx="60" cy="54" rx="12" ry="28" stroke={sky} strokeWidth="1.1" opacity="0.7" />
      <path d="M33 46 L87 46 M33 62 L87 62" stroke={sky} strokeWidth="1.1" opacity="0.6" />
      <path d="M44 82 L76 82" stroke={stroke} strokeWidth="2" />

      {/* Marathon Finish Arch 42.2 (right) */}
      <path d="M116 86 L116 32 Q164 16 212 32 L212 86" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M116 40 Q164 26 212 40" stroke={accent} strokeWidth="2.2" />
      {/* Ribbon across finish line */}
      <path d="M122 68 Q164 62 206 68" stroke={accent} strokeWidth="2.4" strokeDasharray="6 3" />
      <text x="164" y="34" textAnchor="middle" fill={stroke} fontSize="10" fontFamily="monospace" fontWeight="700">
        42.2 KM
      </text>
      <line x1="16" y1="86" x2="220" y2="86" stroke={stroke} strokeWidth="1.4" opacity="0.45" />
    </svg>
  );
};

/* Minimalist Sports Broadcast GPS Beacon (Clean pulsing radar pin + dark telemetry badge) */
const BroadcastGpsBeacon: React.FC<{
  km: string;
  kmUnit: string;
  kg: number;
  kgUnit: string;
  compact?: boolean;
}> = ({ km, kmUnit, kg, kgUnit, compact = false }) => {
  return (
    <div className="flex flex-col items-center select-none">
      {/* Live Pulsing GPS Broadcast Pin */}
      <div className="relative flex items-center justify-center w-9 h-9">
        <span className="absolute inset-0 rounded-full bg-[#E61E2A]/25 animate-ping" style={{ animationDuration: '2.2s' }} />
        <span className="absolute w-6 h-6 rounded-full bg-[#E61E2A]/20 border border-[#E61E2A]/45" />
        <span className="relative w-3.5 h-3.5 rounded-full bg-[#E61E2A] ring-[3px] ring-white shadow-[0_4px_14px_rgba(230,30,42,0.55)]" />
      </div>

      {/* Crisp Dark Telemetry Pill */}
      {compact ? (
        <div className="mt-1 px-2 py-0.5 rounded-md bg-[#060B14] border border-white/15 text-white font-mono text-[9px] font-bold tracking-wider shadow-lg whitespace-nowrap">
          <span className="text-[#E61E2A]">{km}</span>
          <span className="text-white/30 mx-1">·</span>
          <span className="text-sky-300">{kg}{kgUnit}</span>
        </div>
      ) : (
        <div className="mt-1.5 px-3.5 py-1.5 rounded-full bg-[#060B14] border border-white/15 text-white font-mono text-[11px] font-bold tracking-[0.08em] shadow-[0_10px_28px_rgba(6,11,20,0.34)] whitespace-nowrap flex items-center gap-2">
          <span className="text-white tabular-nums">
            {km} <span className="text-slate-400 text-[10px]">{kmUnit}</span>
          </span>
          <span className="text-white/25">·</span>
          <span className="text-[#38BDF8] tabular-nums">
            {kg} <span className="text-slate-400 text-[10px]">{kgUnit}</span>
          </span>
        </div>
      )}
    </div>
  );
};

export const AstanaMarathonJourney: React.FC<AstanaMarathonJourneyProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [runnerPt, setRunnerPt] = useState<{ x: number; y: number }>({ x: 100, y: 20 });
  const [pathLen, setPathLen] = useState<number>(1200);

  const copy = JOURNEY_COPY[lang];

  useEffect(() => {
    if (pathRef.current) {
      setPathLen(pathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Keep the slimming runner right around viewport eye-level from Start (0 km) to Finish (42.2 km)
      const startOffset = vh * 0.22;
      const totalScrollable = Math.max(1, rect.height - vh * 0.78);
      const passed = startOffset - rect.top;
      const next = Math.max(0, Math.min(1, passed / totalScrollable));
      setProgress(next);

      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        const pt = pathRef.current.getPointAtLength(next * len);
        setRunnerPt({ x: pt.x, y: pt.y });
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentKm = (progress * 42.2).toFixed(1);
  const currentKg = Math.round(207 - progress * 72); // 207 KG -> 135 KG

  return (
    <section
      id="journey"
      ref={sectionRef}
      data-testid="astana-marathon-journey"
      className="relative bg-[#F5F7FB] text-[#0B172A] pt-24 sm:pt-32 pb-24 sm:pb-32 scroll-mt-24 overflow-x-clip"
    >
      {/* Subtle Architectural Blueprint Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 35, 66, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 35, 66, 0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Section Editorial Header (Generous top air under fixed header) */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24 space-y-4 pt-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#E61E2A]">
            <span className="w-2 h-2 rounded-full bg-[#E61E2A]" />
            <span>{copy.eyebrow}</span>
          </div>
          <h2 className="font-unbounded font-black text-2xl sm:text-4xl lg:text-[42px] text-[#0B172A] leading-[1.12] tracking-[-0.02em]">
            {copy.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {copy.sub}
          </p>
          {/* Non-overlapping Static Route Summary Telemetry */}
          <div className="pt-2 flex justify-center">
            <div
              data-testid="marathon-live-meter"
              className="inline-flex items-center gap-3 sm:gap-5 px-4 sm:px-6 py-2 rounded-full bg-[#060B14] text-white shadow-[0_10px_28px_rgba(6,11,20,0.22)] border border-white/15 font-mono text-[11px] sm:text-xs"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#E61E2A]" />
                <strong className="text-white tabular-nums">{currentKm}</strong>
                <span className="text-slate-400">/ 42.2 {copy.kmUnit}</span>
              </span>
              <span className="text-white/20">|</span>
              <span className="flex items-center gap-1.5">
                <strong className="text-[#38BDF8] tabular-nums">{currentKg}</strong>
                <span className="text-slate-400">{copy.kgUnit}</span>
              </span>
              <span className="hidden sm:inline-block w-24 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <span
                  className="block h-full bg-[#E61E2A] rounded-full"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </span>
            </div>
          </div>
        </div>

        {/* ==================== VERTICAL ILLUSTRATED ASTANA MARATHON ROUTE ==================== */}
        <div className="relative pt-4">
          {/* Desktop Center Winding Marathon Route SVG + Broadcast GPS Beacon */}
          <div
            className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[200px] z-20"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 200 1000"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <path
                d="M 100 16 C 175 150, 25 320, 100 490 C 175 660, 25 830, 100 984"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="4"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <path
                ref={pathRef}
                d="M 100 16 C 175 150, 25 320, 100 490 C 175 660, 25 830, 100 984"
                fill="none"
                stroke="#E61E2A"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={pathLen}
                strokeDashoffset={Math.max(0, pathLen * (1 - progress))}
              />
              <circle cx="100" cy="16" r="6.5" fill="#0F2342" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="100" cy="984" r="7.5" fill="#E61E2A" stroke="#FFFFFF" strokeWidth="2.5" />
            </svg>

            {/* Minimalist Sports Broadcast GPS Beacon Tracking Along the Curve */}
            <div className="absolute inset-0 flex justify-center">
              <div
                data-testid="marathon-gps-beacon"
                className="sticky top-[44vh] h-fit will-change-transform"
                style={{
                  transform: `translateX(${((runnerPt.x - 100) / 200) * 140}px)`,
                }}
              >
                <BroadcastGpsBeacon
                  km={currentKm}
                  kmUnit={copy.kmUnit}
                  kg={currentKg}
                  kgUnit={copy.kgUnit}
                />
              </div>
            </div>
          </div>

          {/* Mobile Left-Rail Marathon Track + Compact Broadcast GPS Beacon */}
          <div
            className="lg:hidden pointer-events-none absolute top-4 bottom-4 left-1.5 w-14 z-20"
            aria-hidden="true"
          >
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-300" />
            <div
              className="absolute left-6 top-0 w-1 bg-[#E61E2A] rounded-full"
              style={{ height: `${Math.round(progress * 100)}%` }}
            />
            <div className="sticky top-[46vh] flex justify-center pl-1">
              <BroadcastGpsBeacon
                km={currentKm}
                kmUnit={copy.kmUnit}
                kg={currentKg}
                kgUnit={copy.kgUnit}
                compact
              />
            </div>
          </div>

          {/* 4 Editorial Story Stops Along Astana's Iconic Landmarks (Extra Top Air so Fixed Header Never Clips!) */}
          <div className="space-y-20 sm:space-y-32 lg:space-y-36 pl-16 lg:pl-0">
            {copy.milestones.map((m, idx) => {
              const isReached = progress >= idx * 0.27 - 0.04;
              const isLeftText = idx % 2 === 0;

              return (
                <div
                  key={m.km}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center relative pt-6 sm:pt-8"
                >
                  {/* Story & Astana Landmark Side */}
                  <div
                    className={`lg:col-span-5 space-y-4 ${
                      isLeftText ? 'lg:order-1 lg:pr-8' : 'lg:order-3 lg:pl-8'
                    }`}
                  >
                    {/* Hand-drawn Architectural Landmark of Astana */}
                    <div className="inline-block">
                      <LandmarkIllustration index={idx} active={isReached} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E61E2A] text-white">
                        {m.km}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0F2342] text-white">
                        {m.kg}
                      </span>
                      <span className="text-slate-500">{m.landmark}</span>
                    </div>

                    <h3 className="font-unbounded font-bold text-xl sm:text-2xl lg:text-[26px] text-[#0B172A] leading-snug">
                      {m.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {m.body}
                    </p>
                  </div>

                  {/* Center Route Spacer (Desktop) */}
                  <div className="hidden lg:block lg:col-span-2 lg:order-2" />

                  {/* Clean Cinema Film Still Side (Borderless Editorial Photo!) */}
                  <div
                    className={`lg:col-span-5 ${
                      isLeftText ? 'lg:order-3 lg:pl-8' : 'lg:order-1 lg:pr-8'
                    }`}
                  >
                    <figure className="group">
                      <div className="overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(11,23,42,0.16)] bg-[#060B14]">
                        <img
                          src={m.image}
                          alt={m.title}
                          className="w-full aspect-[16/10] object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <figcaption className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 flex items-center justify-between">
                        <span>{m.caption}</span>
                        <span className="text-[#E61E2A] font-semibold">35MM</span>
                      </figcaption>
                    </figure>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
