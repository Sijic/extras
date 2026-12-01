import React, { useState, useEffect } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, Quote } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';
import { UILang } from './PromoPlayerModal';
import { SHOW_B2B_SPOILERS } from '../config/siteConfig';

interface LookbookFrame {
  id: string;
  frameNum: string;
  act: 'act1' | 'act2' | 'act3';
  actLabel: Record<UILang, string>;
  image: string;
  lens: Record<UILang, string>;
  title: Record<UILang, string>;
  caption: Record<UILang, string>;
}

const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'fr01',
    frameNum: '01',
    act: 'act1',
    actLabel: { en: 'ACT I', zh: '第一幕', ru: 'АКТ I', kk: 'I АКТ' },
    image: './stills/still_bridge_rasul.webp',
    lens: {
      en: '35MM ANAMORPHIC · DAY',
      zh: '35毫米宽银幕 · 日景',
      ru: '35ММ АНАМОРФОТ · ДЕНЬ',
      kk: '35ММ АНАМОРФОТ · КҮНДІЗ',
    },
    title: {
      ru: 'Мост через Ишим · Пролог-грёза',
      en: 'Astana Bridge · The Mirage Prologue',
      zh: '伊希姆河大桥 · 幻境序幕',
      kk: 'Есіл көпірі · Арман прологы',
    },
    caption: {
      ru: 'Мираж лёгкого бега над рекой обрывается удушьем 207-килограммового тела.',
      en: 'A sunlit dream of effortless running fractures into the reality of 207 kg.',
      zh: '阳光下轻盈奔跑的幻梦瞬间破碎，坠回207公斤的沉重现实。',
      kk: 'Өзен үстімен жеңіл жүгірген қиял 207 келі дененің ауыр шындығымен үзіледі.',
    },
  },
  {
    id: 'fr02',
    frameNum: '02',
    act: 'act1',
    actLabel: { en: 'ACT I', zh: '第一幕', ru: 'АКТ I', kk: 'I АКТ' },
    image: './stills/still_room_posters_80s.webp',
    lens: {
      en: '35MM T2.0 · INTERIOR',
      zh: '35毫米 · 室内暖光',
      ru: '35ММ T2.0 · ИНТЕРЬЕР',
      kk: '35ММ T2.0 · ИНТЕРЬЕР',
    },
    title: {
      ru: 'Каморка стадиона · Постеры Джеки Чана и VHS',
      en: 'Stadium Room · 1980s Jackie Chan Posters & VHS',
      zh: '看台储物间 · 80年代成龙与李小龙海报',
      kk: 'Стадион бөлмесі · Джеки Чан постерлері мен VHS',
    },
    caption: {
      ru: 'Подтрибунный мир Расула: старый телевизор и герои гонконгского кино 80-х.',
      en: 'Rasul’s secret refuge lined with classic 1980s Hong Kong martial arts posters.',
      zh: '拉苏尔的精神庇护所：旧显像管电视与贴满墙面的黄金港片海报。',
      kk: 'Расулдың жасырын әлемі: ескі теледидар және 80-жылдардағы гонконг киносының батырлары.',
    },
  },
  {
    id: 'fr03',
    frameNum: '03',
    act: 'act1',
    actLabel: { en: 'ACT I', zh: '第一幕', ru: 'АКТ I', kk: 'I АКТ' },
    image: './stills/still_stadium_vest.webp',
    lens: {
      en: '50MM · NIGHT STADIUM',
      zh: '50毫米 · 夜间球场',
      ru: '50ММ · НОЧНОЙ СТАДИОН',
      kk: '50ММ · ТҮНГІ СТАДИОН',
    },
    title: {
      ru: 'Оранжевый жилет · «Невидимка» на стадионе',
      en: 'The Orange Vest · Invisible Stadium Janitor',
      zh: '橙色背心 · 体育场的“透明人”',
      kk: 'Қызғылт-сары жилет · Стадиондағы «көрінбейтін» жан',
    },
    caption: {
      ru: 'Сигнальный жилет уборщика — единственный яркий цвет в холодном бетоне.',
      en: 'Safety-orange janitor vest cutting through the cold night concrete.',
      zh: '冰冷黑夜中唯一耀眼的色彩——球场清洁工拉苏尔的橙色背心。',
      kk: 'Суық түнгі бетон арасындағы жалғыз жарқын түс — тазалаушының жилеті.',
    },
  },
  {
    id: 'fr04',
    frameNum: '04',
    act: 'act1',
    actLabel: { en: 'ACT I', zh: '第一幕', ru: 'АКТ I', kk: 'I АКТ' },
    image: './stills/still_track_night.webp',
    lens: {
      en: '28MM WIDE · NIGHT TRACK',
      zh: '28毫米广角 · 深夜跑道',
      ru: '28ММ · НОЧНАЯ ДОРОЖКА',
      kk: '28ММ · ТҮНГІ ЖҮГІРУ ЖОЛЫ',
    },
    title: {
      ru: 'Ночная дорожка · Гибель Артёма и рюкзак с марафонкой',
      en: 'The Night Track · Artyom’s Collapse & Backpack',
      zh: '深夜跑道 · 命运转折与遗留的背包',
      kk: 'Түнгі жолақ · Артёмның қазасы және рюкзагы',
    },
    caption: {
      ru: 'От остановки сердца погибает Артём — бывший детдомовец и зэк, похудевший с 200 до 110 кг ради дочери Юли. В панике Расул забирает его рюкзак с марафонкой и дневником.',
      en: 'Ex-orphan and former convict Artyom (200 → 110 kg for his daughter Yulia) suffers fatal cardiac arrest. In panic, Rasul takes his backpack, marathon jersey, and diary.',
      zh: '曾从200公斤减至110公斤的阿尔乔姆突发心脏骤停倒下，拉苏尔慌乱中带走了他的背包、马拉松战袍与日记。',
      kk: 'Қызы Юля үшін 200 келіден 110 келіге дейін арықтаған Артём түнгі жолақта көз жұмады. Расул оның рюкзагын, марафон жейдесін және күнделігін алып кетеді.',
    },
  },
  {
    id: 'fr05',
    frameNum: '05',
    act: 'act1',
    actLabel: { en: 'ACT I', zh: '第一幕', ru: 'АКТ I', kk: 'I АКТ' },
    image: './stills/still_diary_watch.webp',
    lens: {
      en: '85MM MACRO · PROP',
      zh: '85毫米特写 · 日记道具',
      ru: '85ММ МАКРО · РЕКВИЗИТ',
      kk: '85ММ МАКРО · РЕКВИЗИТ',
    },
    title: {
      ru: 'Рюкзак Артёма · Дневник, марафонка и пульсометр',
      en: 'Artyom’s Backpack · Diary, Jersey & Heart-Rate Watch',
      zh: '阿尔乔姆的背包 · 日记、马拉松战袍与心率表',
      kk: 'Артёмның рюкзагы · Күнделік, марафонка және сағат',
    },
    caption: {
      ru: 'В рюкзаке Артёма — серая тетрадь со штампом «ДОСМОТРЕНО», зарисовками Джеки Чана и картой финишной арки, смарт-часы с зарядкой и синяя марафонка.',
      en: 'Inside Artyom’s backpack: the prison-stamped diary with Jackie Chan sketches and finish-arch map, smartwatch with charger, and blue marathon jersey.',
      zh: '背包里装着盖有审查印章、画满成龙招式与终点地图的灰色日记本、带充电器的心率表以及蓝色马拉松战袍。',
      kk: 'Рюкзак ішінде «ДОСМОТРЕНО» мөрі мен Джеки Чан суреттері салынған сұр дәптер, смарт-сағат және көк марафонка бар.',
    },
  },
  {
    id: 'fr06',
    frameNum: '06',
    act: 'act2',
    actLabel: { en: 'ACT II', zh: '第二幕', ru: 'АКТ II', kk: 'II АКТ' },
    image: './stills/still_janamen_orange_lineup.webp',
    lens: {
      en: '40MM · BACKLIT HAZE',
      zh: '40毫米 · 逆光训练馆',
      ru: '40ММ · КОНТРОВЫЙ СВЕТ',
      kk: '40ММ · ЖАТТЫҒУ ЗАЛЫ',
    },
    title: {
      ru: '12 гигантов JANA MEN · От лагеря до клетки-сетки',
      en: '12 JANA MEN Giants · Brotherhood & The Wire-Mesh Cage',
      zh: 'JANA MEN 十二巨人 · 兄弟连与铁丝网名场面',
      kk: 'JANA MEN 12 алыбы · Лагерь мен тор-қоршау сахнасы',
    },
    caption: {
      ru: '12 реальных гигантов лагеря JANA MEN — герои народной комедийной сцены, где полиция загоняет их за хлипкую клетку-сетку у генератора, а они отбивают ритм и хором поют «Я — это ты».',
      en: '12 real JANA MEN giants—including the crowd-pleasing comedy scene where police lock all 12 behind a rattling wire-mesh cage by a generator as they drum the beat and sing "Ya Eto Ty" in chorus.',
      zh: '12位 JANA MEN 真实巨人——在全片最燃喜剧名场面中，12人被警察关在发电机旁的铁丝网后，敲击节拍齐声高唱金曲《我是你》。',
      kk: 'JANA MEN лагерінің 12 алыбы — полиция оларды генератор жанындағы тор-қоршауға қамағанда, ырғақ соғып «Я — это ты» әнін хормен шырқайтын халықтық комедия сахнасы.',
    },
  },
  {
    id: 'fr07',
    frameNum: '07',
    act: 'act2',
    actLabel: { en: 'ACT II', zh: '第二幕', ru: 'АКТ II', kk: 'II АКТ' },
    image: './stills/still_aitym_mentor.webp',
    lens: {
      en: '75MM CLOSE-UP · CAMP',
      zh: '75毫米特写 · 训练营',
      ru: '75ММ КРУПНЫЙ ПЛАН',
      kk: '75ММ ІРІ ПЛАН',
    },
    title: {
      ru: 'Наставник Айтым · Хирургия духа',
      en: 'Mentor Aitym · No Self-Pity',
      zh: '导师艾特姆 · 直击灵魂的较量',
      kk: 'Тәлімгер Айтым · Рух сынағы',
    },
    caption: {
      ru: 'Основатель JANA MEN Айтым Жакупов играет самого себя — жёстко и честно.',
      en: 'Real-life movement founder Aitym Zhakupov portrays himself on screen.',
      zh: 'JANA MEN 创始人艾特姆本色出演，撕下逃避与自怜的伪装。',
      kk: 'JANA MEN негізін қалаушы Айтым Жақыпов экранда өз-өзін шынайы сомдайды.',
    },
  },
  {
    id: 'fr08',
    frameNum: '08',
    act: 'act2',
    actLabel: { en: 'ACT II', zh: '第二幕', ru: 'АКТ II', kk: 'II АКТ' },
    image: './stills/still_elvira_shoelaces.webp',
    lens: {
      en: '50MM · LOCKER ROOM',
      zh: '50毫米 · 更衣室',
      ru: '50ММ · РАЗДЕВАЛКА',
      kk: '50ММ · КИІНУ БӨЛМЕСІ',
    },
    title: {
      ru: 'Эльвира и Расул · Тихая поддержка и первое доверие',
      en: 'Elvira & Rasul · Quiet Support & Growing Trust',
      zh: '艾尔薇拉与拉苏尔 · 信任与心意相通',
      kk: 'Эльвира мен Расул · Сенім мен жылулық',
    },
    caption: {
      ru: 'Строгий администратор центра Эльвира учит неграмотного Расула читать и верить в себя — так рождается их живая любовь, которая в финале приведёт к семье с приёмным сыном из детдома.',
      en: 'Strict camp administrator Elvira teaches illiterate Rasul to read and believe in himself—sparking a deep love that leads them to build a family with an adopted son from an orphanage.',
      zh: '外冷内热的管理员艾尔薇拉教不识字的拉苏尔读书识字、重拾自信——两人在训练营渐生情愫，结局共同收养孤儿院男孩组建温暖家庭。',
      kk: 'Орталық әкімшісі Эльвира сауаты жоқ Расулға оқуды және өзіне сенуді үйретеді — екеуінің махаббаты финалда балалар үйінен ұл асырап алған бақытты отбасына ұласады.',
    },
  },
  {
    id: 'fr09',
    frameNum: '09',
    act: 'act2',
    actLabel: { en: 'ACT II', zh: '第二幕', ru: 'АКТ II', kk: 'II АКТ' },
    image: './stills/still_camp_dining.webp',
    lens: {
      en: '35MM · CAMP DINING',
      zh: '35毫米 · 营地食堂',
      ru: '35ММ · СТОЛОВАЯ ЛАГЕРЯ',
      kk: '35ММ · ЛАГЕРЬ АСХАНАСЫ',
    },
    title: {
      ru: 'Столовая лагеря · Первая дружба и юмор',
      en: 'Camp Dining Hall · Brotherhood & Warmth',
      zh: '训练营食堂 · 温情幽默的同伴情谊',
      kk: 'Лагерь асханасы · Достық пен жылулық',
    },
    caption: {
      ru: 'Человеческая теплота и юмор драмеди от сценариста блокбастера «Я худею».',
      en: 'Heartfelt humor and camaraderie penned by "I Am Losing Weight" writer Konstantin Mayer.',
      zh: '由票房喜剧大片《我是如何减肥的》编剧操刀，笑泪交织的草根温暖。',
      kk: '«Я худею» хитінің сценарисі Константин Майер жазған шынайы юмор мен бауырмалдық.',
    },
  },
  {
    id: 'fr10',
    frameNum: '10',
    act: 'act3',
    actLabel: { en: 'ACT III', zh: '第三幕', ru: 'АКТ III', kk: 'III АКТ' },
    image: './stills/still_dulyga_blinds.webp',
    lens: {
      en: '50MM · MIRROR SHOT',
      zh: '50毫米 · 镜前构图',
      ru: '50ММ · КАДР У ЗЕРКАЛА',
      kk: '50ММ · АЙНА АЛДЫНДА',
    },
    title: {
      ru: 'Синяя куртка и букет · Новое достоинство',
      en: 'Blue Jacket & Flowers · Reclaiming Dignity',
      zh: '蓝色战袍与花束 · 找回自信与体面',
      kk: 'Көк күрте мен гүл шоғы · Жаңа өмір',
    },
    caption: {
      ru: 'Расул впервые смотрит на себя в зеркало без стыда — готовый к встрече с Юлей.',
      en: 'For the first time, Rasul looks into a mirror without shame—ready to face Yulia.',
      zh: '拉苏尔第一次不再自卑地直视镜中的自己，重拾久违的尊严。',
      kk: 'Расул алғаш рет айнаға ұялмай қарап, Юлямен кездесуге дайындалады.',
    },
  },
  {
    id: 'fr11',
    frameNum: '11',
    act: 'act3',
    actLabel: { en: 'ACT III', zh: '第三幕', ru: 'АКТ III', kk: 'III АКТ' },
    image: './stills/still_rasul_bib261.webp',
    lens: {
      en: '24MM LOW ANGLE · ASTANA',
      zh: '24毫米低角度 · 阿斯塔纳',
      ru: '24ММ НИЖНИЙ РАКУРС',
      kk: '24ММ · АСТАНА АСПАНЫ',
    },
    title: {
      ru: 'Номер 261 · Свобода под небом Астаны',
      en: 'Bib 261 · Breathing Free in Astana',
      zh: '261号参赛牌 · 阿斯塔纳晴空下的蜕变',
      kk: '261-нөмір · Астана аспаны астындағы еркіндік',
    },
    caption: {
      ru: 'Синяя марафонка застёгнута на груди. Впереди — реальный марафон 42.2 км.',
      en: 'The blue marathon jacket zips shut. Ahead lies the real 42.2 km Astana Marathon.',
      zh: '蓝色战袍终于拉上拉链，261号跑者迎向真实的42.2公里阿斯塔纳赛道。',
      kk: 'Көк марафон күртесі түймеленді. Алда — 42.2 км нағыз Астана марафоны.',
    },
  },
  {
    id: 'fr12',
    frameNum: '12',
    act: 'act3',
    actLabel: { en: 'ACT III', zh: '第三幕', ru: 'АКТ III', kk: 'III АКТ' },
    image: './stills/still_finish_arch.webp',
    lens: {
      en: '85MM TELEPHOTO · MARATHON',
      zh: '85毫米长焦 · 万人马拉松',
      ru: '85ММ · ЖИВОЙ МАРАФОН',
      kk: '85ММ · НАҒЫЗ МАРАФОН',
    },
    title: {
      ru: 'Финишная арка · Победа над собой',
      en: 'The Finish Arch · Live Astana Marathon Climax',
      zh: '终点拱门 · 万人马拉松高燃瞬间',
      kk: 'Мәре аркасы · Өз-өзіңді жеңу',
    },
    caption: {
      ru: 'Снято вживую внутри официального марафона Астаны среди тысяч реальных бегунов.',
      en: 'Captured live inside the official Astana Marathon surrounded by thousands of runners.',
      zh: '在阿斯塔纳官方万人马拉松真实赛道中实景跟拍，零绿幕造假。',
      kk: 'Мыңдаған нақты желаяқтармен бірге ресми Астана марафонының ішінде түсірілген.',
    },
  },
];

const DI_SWATCHES: Array<{ hex: string; label: Record<UILang, string> }> = [
  {
    hex: '#060B14',
    label: {
      en: 'ACT I · ASTANA NIGHT',
      zh: '第一幕 · 阿斯塔纳夜幕蓝',
      ru: 'АКТ I · НОЧНОЕ НЕБО АСТАНЫ',
      kk: 'I АКТ · АСТАНА ТҮНІ',
    },
  },
  {
    hex: '#E61E2A',
    label: {
      en: 'SIGNATURE · “NOT” RED',
      zh: '品牌主色 · 热血赤红',
      ru: 'АКЦЕНТ · ФИРМЕННЫЙ АЛЫЙ',
      kk: 'АКЦЕНТ · ФИРМАЛЫҚ ҚЫЗЫЛ',
    },
  },
  {
    hex: '#1E56A0',
    label: {
      en: 'ACT III · MARATHON SKY',
      zh: '第三幕 · 马拉松晴空蓝',
      ru: 'АКТ III · НЕБО МАРАФОНА',
      kk: 'III АКТ · МАРАФОН АСПАНЫ',
    },
  },
  {
    hex: '#F59E0B',
    label: {
      en: 'ACT II · JANA MEN VEST',
      zh: '第二幕 · 逆光安全橙金',
      ru: 'АКТ II · ЖИЛЕТ И ЗАКАТ',
      kk: 'II АКТ · ЖИЛЕТ ПЕН ШАПАҚ',
    },
  },
];

const LOOKBOOK_COPY: Record<
  UILang,
  {
    visionTag: string;
    quote: string;
    authors: string;
    act1Tag: string;
    act1Min: string;
    act1Title: string;
    act1Body: string;
    act2Tag: string;
    act2Min: string;
    act2Title: string;
    act2Body: string;
    act3Tag: string;
    act3Min: string;
    act3Title: string;
    act3Body: string;
    sheetTag: string;
    sheetTitle: string;
    tabAll: string;
    tab1: string;
    tab2: string;
    tab3: string;
    lightboxHint: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  }
> = {
  en: {
    visionTag: 'CREATIVE VISION · DIRECTOR & SHOWRUNNER STATEMENT',
    quote:
      '“We refused to put an actor in a latex fat suit to fake struggle. We brought our cameras inside the real JANA MEN weight-loss camp and the live Astana Marathon—every drop of sweat and every trembling breath on screen is real.”',
    authors: 'SERGEY BONDAREV · RASUL SHARAFEDDINOV · AITYM ZHAKUPOV',
    act1Tag: 'ACT I · 207 KG',
    act1Min: '00 — 30 MIN',
    act1Title: 'The Night Track, Backpack & Stolen Name',
    act1Body:
      'When former convict Artyom dies of cardiac arrest on the night track, 207-kg illiterate janitor Rasul takes his backpack—holding his marathon jersey, Jackie Chan-filled diary, and smartwatch—and enters Aitym’s camp under a borrowed name.',
    act2Tag: 'ACT II · JANA MEN',
    act2Min: '30 — 75 MIN',
    act2Title: '12 Giants, The Wire-Mesh Cage & Love',
    act2Body:
      'Among 12 JANA MEN giants—who rattle a police wire-mesh cage by a generator singing "Ya Eto Ty" in chorus—strict administrator Elvira teaches Rasul to read and believe in himself, sparking a genuine love.',
    act3Tag: 'ACT III · 42.2 KM',
    act3Min: '188 BPM CLIMAX',
    act3Title: SHOW_B2B_SPOILERS ? '10 Meters From Finish & New Family' : 'The Final Stretch in Astana',
    act3Body: SHOW_B2B_SPOILERS
      ? 'Ten meters from the Astana Marathon finish arch at 188 BPM, Rasul overcomes his childhood fear and saves Yulia’s life—leading to a sunlit finale where Rasul and Elvira raise their adopted son from an orphanage.'
      : 'At 188 BPM on the live Astana Marathon course, Rasul faces a defining choice at the finish line that gives him a new life and a real family.',
    sheetTag: '35MM CINEMATOGRAPHY CONTACT SHEET · 12 ACTUAL FILM STILLS',
    sheetTitle: 'Visual Lookbook & Cinematography',
    tabAll: 'ALL (12)',
    tab1: 'ACT I',
    tab2: 'ACT II',
    tab3: 'ACT III',
    lightboxHint: '← / → NAVIGATE · ESC CLOSE',
    closeLabel: 'Close',
    prevLabel: 'Previous frame',
    nextLabel: 'Next frame',
  },
  zh: {
    visionTag: '导演与主创阐述 · 为什么这部电影无法被复制',
    quote:
      '“我们没有给演员套上硅胶胖服去假装挣扎。我们把摄影机架进了真实的 JANA MEN 减重营和阿斯塔纳万人马拉松赛道——镜头里的每一滴汗水和每一次呼吸都是真的。”',
    authors: '谢尔盖·邦达列夫 · 拉苏尔·沙拉费丁诺夫 · 艾特姆·贾库波夫',
    act1Tag: '第一幕 · 207 公斤',
    act1Min: '00 — 30 分钟',
    act1Title: '深夜跑道、背包与马拉松战袍',
    act1Body:
      '曾从200公斤减至110公斤的阿尔乔姆在深夜跑道突发心脏骤停身亡。207公斤清洁工拉苏尔慌乱中带走他的背包（内装马拉松战袍、画满成龙招式的日记本与心率表），化名“苏丹”闯入 JANA MEN 训练营。',
    act2Tag: '第二幕 · 减重营',
    act2Min: '30 — 75 分钟',
    act2Title: '十二巨人铁丝网合唱与真爱觉醒',
    act2Body:
      '在12位 JANA MEN 巨人（被警方关进发电机旁铁丝网后齐声高唱《我是你》的爆笑名场面）之间，管理员艾尔薇拉教不识字的拉苏尔读书识字、重拾自信，两人萌生真挚爱情。',
    act3Tag: '第三幕 · 42.2 公里',
    act3Min: '188 次/分 高潮',
    act3Title: SHOW_B2B_SPOILERS ? '终点前10米逆转与温暖新家' : '阿斯塔纳赛道终点决战',
    act3Body: SHOW_B2B_SPOILERS
      ? '在阿斯塔纳万人马拉松终点前10米，拉苏尔彻底战胜童年阴影并挺身救人；最终在阳光庭院里，拉苏尔与艾尔薇拉携手抚养从孤儿院收养的儿子，开启新生。'
      : '在阿斯塔纳万人马拉松赛道终点前，心率飙升至188 BPM，拉苏尔迎来改写命运的终极抉择，赢得尊严与真正的家。',
    sheetTag: '35毫米实拍剧照接触印相 · 12帧真实电影画面',
    sheetTitle: '影片视觉风格与实拍剧照集',
    tabAll: '全部 (12)',
    tab1: '第一幕',
    tab2: '第二幕',
    tab3: '第三幕',
    lightboxHint: '← / → 切换 · ESC 关闭',
    closeLabel: '关闭',
    prevLabel: '上一帧',
    nextLabel: '下一帧',
  },
  ru: {
    visionTag: 'ВИДЕНИЕ АВТОРОВ · МАНИФЕСТ РЕЖИССЁРА И ШОУРАННЕРА',
    quote:
      '«Мы отказались надевать на актёра силиконовую толщинку, чтобы имитировать боль. Мы зашли с камерой внутрь реального лагеря JANA MEN и в живую толпу марафона Астаны — каждая капля пота и каждый сбой дыхания в кадре настоящие.»',
    authors: 'СЕРГЕЙ БОНДАРЕВ · РАСУЛ ШАРАФЕДДИНОВ · АЙТЫМ ЖАКУПОВ',
    act1Tag: 'АКТ I · 207 КГ',
    act1Min: '00 — 30 МИН',
    act1Title: 'Ночная дорожка, рюкзак и марафонка',
    act1Body:
      'После гибели Артёма (бывшего детдомовца и зэка, похудевшего с 200 до 110 кг ради дочери Юли) 207-килограммовый уборщик Расул в панике забирает его рюкзак с марафонкой, серой тетрадью-дневником и пульсометром — и под именем «Султан» попадает в лагерь Айтыма.',
    act2Tag: 'АКТ II · ЛАГЕРЬ',
    act2Min: '30 — 75 МИН',
    act2Title: '12 гигантов за клеткой-сеткой и любовь',
    act2Body:
      'Среди 12 гигантов JANA MEN — чья народная комедия взрывается за хлипкой клеткой-сеткой у генератора хоровым пением «Я — это ты» — строгий администратор Эльвира учит неграмотного Расула читать и верить в себя, и между ними рождается живая любовь.',
    act3Tag: 'АКТ III · 42.2 КМ',
    act3Min: '188 УД/М ФИНАЛ',
    act3Title: SHOW_B2B_SPOILERS ? 'Разворот за 10 метров до финиша и семья' : 'Финишная прямая в Астане',
    act3Body: SHOW_B2B_SPOILERS
      ? 'За 10 метров до арки марафона Астаны Расул побеждает детский страх и спасает чужую жизнь (линия Юли). В солнечном финале они с Эльвирой воспитывают приёмного сына из детдома.'
      : 'На реальной трассе марафона Астаны при пульсе 188 уд/мин Расул оказывается перед главным выбором своей жизни, который подарит ему собственное имя и настоящую семью.',
    sheetTag: '35ММ КОНТАКТ-ЛИСТ ФИЛЬМА · 12 РЕАЛЬНЫХ СТОП-КАДРОВ',
    sheetTitle: 'Визуальный лукбук и операторская работа',
    tabAll: 'ВСЕ (12)',
    tab1: 'АКТ I',
    tab2: 'АКТ II',
    tab3: 'АКТ III',
    lightboxHint: '← / → ЛИСТАТЬ · ESC ЗАКРЫТЬ',
    closeLabel: 'Закрыть',
    prevLabel: 'Предыдущий кадр',
    nextLabel: 'Следующий кадр',
  },
  kk: {
    visionTag: 'АВТОРЛАР КӨЗҚАРАСЫ · РЕЖИССЁР ЖӘНЕ ШОУРАННЕР МАНИФЕСТІ',
    quote:
      '«Біз ауырлықты өтірік ойнау үшін актёрге силикон кигізуден бас тарттық. Камерамен нағыз JANA MEN лагерінің ішіне және мыңдаған адам қатысқан Астана марафонына кірдік — кадрдағы әрбір тер тамшысы мен тыныс шынайы.»',
    authors: 'СЕРГЕЙ БОНДАРЕВ · РАСУЛ ШАРАФЕДДИНОВ · АЙТЫМ ЖАҚЫПОВ',
    act1Tag: 'I АКТ · 207 КГ',
    act1Min: '00 — 30 МИН',
    act1Title: 'Түнгі жолақ, рюкзак және марафонка',
    act1Body:
      'Түнгі жолақта қызы Юля үшін 200-ден 110 келіге арықтаған Артём көз жұмады. 207 келі тазалаушы Расул оның рюкзагын (ішінде марафонка, күнделік және пульсометр) алып, «Сұлтан» есімімен Айтым лагеріне түседі.',
    act2Tag: 'II АКТ · JANA MEN',
    act2Min: '30 — 75 МИН',
    act2Title: 'Тор-қоршаудағы 12 алып және махаббат',
    act2Body:
      'Полиция 12 алыпты генератор жанындағы тор-қоршауға қамап, олар хормен «Я — это ты» әнін шырқайтын халықтық комедия ортасында Эльвира Расулға оқуды және өзіне сенуді үйретіп, екеуінің арасында шынайы махаббат туады.',
    act3Tag: 'III АКТ · 42.2 КМ',
    act3Min: '188 СОҚ/М ФИНАЛ',
    act3Title: SHOW_B2B_SPOILERS ? 'Мәреге 10 метр қалғанда және жаңа отбасы' : 'Астана марафонының шешуші сәті',
    act3Body: SHOW_B2B_SPOILERS
      ? 'Астана марафонының мәресіне 10 метр қалғанда Расул балалық қорқынышын жеңіп, өзге адамның өмірін құтқарады. Финалда Эльвира екеуі балалар үйінен ұл асырап алып, бақытты отбасы құрады.'
      : 'Астана марафонының шешуші шақырымдарында Расул өміріндегі ең маңызды таңдаудың алдында тұрып, өз есімі мен отбасын табады.',
    sheetTag: '35ММ КИНО КАДРЛАРЫ · 12 НАҚТЫ СТОП-КАДР',
    sheetTitle: 'Фильмнің визуалды стилі мен кадрлары',
    tabAll: 'БАРЛЫҒЫ (12)',
    tab1: 'I АКТ',
    tab2: 'II АКТ',
    tab3: 'III АКТ',
    lightboxHint: '← / → АУЫСТЫРУ · ESC ЖАБУ',
    closeLabel: 'Жабу',
    prevLabel: 'Алдыңғы кадр',
    nextLabel: 'Келесі кадр',
  },
};

export const CinemaLookbookSection: React.FC<{ lang: UILang }> = ({ lang }) => {
  const [actFilter, setActFilter] = useState<'all' | 'act1' | 'act2' | 'act3'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const t = LOOKBOOK_COPY[lang];

  const visibleFrames =
    actFilter === 'all'
      ? LOOKBOOK_FRAMES
      : LOOKBOOK_FRAMES.filter((f) => f.act === actFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        soundEngine.playUiTick();
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % LOOKBOOK_FRAMES.length));
      }
      if (e.key === 'ArrowLeft') {
        soundEngine.playUiTick();
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activeLightboxFrame = lightboxIdx !== null ? LOOKBOOK_FRAMES[lightboxIdx] : null;

  return (
    <section
      id="lookbook"
      className="py-24 sm:py-32 scroll-mt-24 hairline-dashed bg-gradient-to-b from-[#060B14] via-[#091221] to-[#050911]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 space-y-20">
        {/* PART 1: DIRECTOR'S STATEMENT + 3-ACT SYNOPSIS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#E61E2A]">
              <Quote className="w-3.5 h-3.5" />
              <span>{t.visionTag}</span>
            </div>

            <blockquote className="font-editorial italic text-2xl sm:text-4xl lg:text-[40px] text-[#F8FAFC] leading-[1.22] tracking-[-0.01em]">
              {t.quote}
            </blockquote>

            <div className="pt-4 hairline-dashed flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em]">
              <span className="text-[#38BDF8]">{t.authors}</span>
              <span className="text-[#64748B]">BIG MOVIE STUDIO × JANA MEN</span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0B1424] border border-[#38BDF8]/16 overflow-hidden divide-y divide-[#38BDF8]/12">
            <div className="p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] mb-1.5">
                <span className="text-[#E61E2A] font-semibold">{t.act1Tag}</span>
                <span className="text-[#64748B]">{t.act1Min}</span>
              </div>
              <div className="font-unbounded font-bold text-xs sm:text-sm text-[#F8FAFC] mb-1">
                {t.act1Title}
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{t.act1Body}</p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] mb-1.5">
                <span className="text-[#38BDF8] font-semibold">{t.act2Tag}</span>
                <span className="text-[#64748B]">{t.act2Min}</span>
              </div>
              <div className="font-unbounded font-bold text-xs sm:text-sm text-[#F8FAFC] mb-1">
                {t.act2Title}
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{t.act2Body}</p>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] mb-1.5">
                <span className="text-[#F8FAFC] font-semibold">{t.act3Tag}</span>
                <span className="text-[#E61E2A]">{t.act3Min}</span>
              </div>
              <div className="font-unbounded font-bold text-xs sm:text-sm text-[#F8FAFC] mb-1">
                {t.act3Title}
              </div>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{t.act3Body}</p>
            </div>
          </div>
        </div>

        {/* PART 2: 35MM CONTACT-SHEET LOOKBOOK + DI COLOR PALETTE */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 hairline-dashed-b">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#38BDF8] mb-2">
                <Camera className="w-3.5 h-3.5 text-[#E61E2A]" />
                <span>{t.sheetTag}</span>
              </div>
              <h2 className="font-unbounded font-bold text-2xl sm:text-4xl text-[#F8FAFC]">
                {t.sheetTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1 rounded-full border border-[#38BDF8]/18 bg-[#0B1424] p-1 self-start lg:self-auto flex-shrink-0 whitespace-nowrap">
              {(
                [
                  { id: 'all', label: t.tabAll },
                  { id: 'act1', label: t.tab1 },
                  { id: 'act2', label: t.tab2 },
                  { id: 'act3', label: t.tab3 },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playUiTick();
                    setActFilter(tab.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-all ${
                    actFilter === tab.id
                      ? 'bg-[#F8FAFC] text-[#060B14]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Act DI Color Palette Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#38BDF8]/14 border border-[#38BDF8]/14 rounded-xl overflow-hidden">
            {DI_SWATCHES.map((sw) => (
              <div key={sw.hex} className="bg-[#091221] px-4 py-3 flex items-center gap-3">
                <span
                  className="w-7 h-7 rounded-lg border border-white/20 flex-shrink-0"
                  style={{ backgroundColor: sw.hex }}
                />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] font-bold text-[#F8FAFC]">{sw.hex}</div>
                  <div className="font-mono text-[9px] text-[#94A3B8] truncate uppercase">
                    {sw.label[lang]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 35mm Contact-Sheet Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleFrames.map((frame) => {
              const globalIdx = LOOKBOOK_FRAMES.findIndex((f) => f.id === frame.id);
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playUiTick();
                    setLightboxIdx(globalIdx);
                  }}
                  className="group text-left rounded-xl overflow-hidden bg-[#0B1424] border border-[#38BDF8]/14 hover:border-[#E61E2A]/80 transition-all flex flex-col"
                >
                  <div className="px-3 py-1.5 bg-[#070D19] border-b border-white/8 flex items-center justify-between font-mono text-[9px] tracking-[0.16em]">
                    <span className="text-[#E61E2A] font-semibold">
                      #{frame.frameNum} · {frame.actLabel[lang]}
                    </span>
                    <span className="text-[#64748B] inline-flex items-center gap-1 group-hover:text-white transition-colors">
                      <Maximize2 className="w-2.5 h-2.5" /> 1080P
                    </span>
                  </div>

                  <div className="aspect-video w-full bg-[#040810] overflow-hidden relative">
                    <img
                      src={frame.image}
                      alt={frame.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div className="font-unbounded font-semibold text-xs text-[#F8FAFC] leading-snug mb-1">
                      {frame.title[lang]}
                    </div>
                    <p className="text-[11px] text-[#94A3B8] leading-relaxed line-clamp-2">
                      {frame.caption[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* FULLSCREEN 35MM CINEMA LIGHTBOX */}
      {activeLightboxFrame && lightboxIdx !== null && (
        <div
          key={`lb-${lang}-${lightboxIdx}`}
          data-testid="lookbook-lightbox"
          className="fixed inset-0 z-50 bg-[#03060C]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="max-w-5xl w-full bg-[#0A1322] border border-[#38BDF8]/20 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#060B14] border-b border-white/10 flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.18em]">
              <div className="flex items-center gap-3">
                <span className="text-[#E61E2A] font-bold">#{activeLightboxFrame.frameNum}</span>
                <span className="text-white/20">|</span>
                <span className="text-[#38BDF8]">{activeLightboxFrame.lens[lang]}</span>
                <span className="text-[#64748B] hidden sm:inline">
                  ({lightboxIdx + 1} / {LOOKBOOK_FRAMES.length})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-1.5 rounded-full bg-[#111F36] text-[#94A3B8] hover:text-white"
                aria-label={t.closeLabel}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-black aspect-video flex items-center justify-center">
              <img
                src={activeLightboxFrame.image}
                alt={activeLightboxFrame.title[lang]}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiTick();
                  setLightboxIdx((lightboxIdx - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length);
                }}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#060B14]/85 border border-white/20 hover:border-[#E61E2A] text-white flex items-center justify-center transition-colors"
                aria-label={t.prevLabel}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playUiTick();
                  setLightboxIdx((lightboxIdx + 1) % LOOKBOOK_FRAMES.length);
                }}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#060B14]/85 border border-white/20 hover:border-[#E61E2A] text-white flex items-center justify-center transition-colors"
                aria-label={t.nextLabel}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 bg-[#070E1B] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="font-unbounded font-bold text-sm sm:text-base text-[#F8FAFC]">
                  {activeLightboxFrame.title[lang]}
                </div>
                <div className="text-xs text-[#94A3B8] mt-0.5">{activeLightboxFrame.caption[lang]}</div>
              </div>
              <div className="font-mono text-[10px] text-[#64748B] whitespace-nowrap">
                {t.lightboxHint}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
