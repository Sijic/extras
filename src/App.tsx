import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Sparkles,
  FileDown,
  Copy,
  Check,
  Mail,
  Phone,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Disc,
  Award,
  CheckCircle2,
  Clock,
  Ticket,
} from 'lucide-react';
import {
  CAST_DATA,
  ENSEMBLE_CAST_DATA,
  KEY_CREW_DATA,
  FULL_CREDITS_DATA,
} from './data/filmData';
import { SITE_MODE, SHOW_B2B_SPOILERS, CONTACT_CONFIG } from './config/siteConfig';
import { soundEngine } from './utils/soundEngine';
import { AstanaMarathonJourney } from './components/AstanaMarathonJourney';
import { CinemaLookbookSection } from './components/CinemaLookbookSection';
import { PromoPlayerModal, UILang } from './components/PromoPlayerModal';
import { JanaMenLogo } from './components/JanaMenLogo';

const LANG_OPTIONS: Array<{ code: UILang; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ru', label: 'RU' },
  { code: 'kk', label: 'ҚАЗ' },
];

interface PageCopy {
  docTitle: string;
  filmTitle: string;
  studioLine: string;
  genre: string;
  slateMeta: string;
  statusText: string;
  releaseText: string;
  headerPromoBtn: string;
  headerDeckBtn: string;
  headerTicketsBtn: string;
  heroPitch: string;
  heroHook: string;
  heroPromoBtn: string;
  heroDeckBtn: string;
  heroTicketsBtn: string;
  heroBridgeTag: string;
  heroBridgeBody: string;
  laceTag: string;
  laceTitle: string;
  laceDesc: string;
  scalesTag: string;
  scalesTitle: string;
  scalesDesc: string;
  panLeftWeight: string;
  panLeftSub: string;
  panLeftTitle: string;
  panLeftBody: string;
  panRightWeight: string;
  panRightSub: string;
  panRightTitle: string;
  panRightBody: string;
  castTag: string;
  castTitle: string;
  castSub: string;
  ensembleTag: string;
  ensembleTitle: string;
  expandCredits: string;
  collapseCredits: string;
  salesTag: string;
  salesTitle: string;
  salesSub: string;
  specsHeading: string;
  specs: Array<{ k: string; v: string; sub: string; accent?: boolean }>;
  compsHeading: string;
  comps: Array<{ tag: string; metric: string; title: string; body: string }>;
  roadmapHeading: string;
  roadmap: Array<{ phase: string; badge: string; active?: boolean; title: string; body: string }>;
  dealTag: string;
  dealTitle: string;
  dealBody: string;
  dealPills: string[];
  musicTag: string;
  musicTitle: string;
  musicBody: string;
  musicHighlight: string;
  contactRole: string;
  contactLocation: string;
  contactWechatNote: string;
  contactCopy: string;
  contactCopied: string;
  contactDomainLabel: string;
  contactChainLabel: string;
  deckGalleryTag: string;
  deckGalleryTitle: string;
  deckPrimaryBtn: string;
  deckSecondaryBtn: string;
  deckSlideLabel: string;
  footerRights: string;
  chapters: Array<{ id: string; num: string; label: string }>;
}

const COPY: Record<UILang, PageCopy> = {
  en: {
    docTitle: 'NOT EXTRA — Official International Sales & Distribution Website (March 4, 2027 · ASCAR Cinema)',
    filmTitle: 'NOT EXTRA',
    studioLine: 'BIG MOVIE STUDIO · JANA MEN · ASCAR CINEMA',
    genre: 'INSPIRATIONAL SPORTS DRAMEDY · FEATURE FILM',
    slateMeta: '2.39:1 SCOPE · 105 MIN · 4K DCP',
    statusText: 'POST-PRODUCTION · DISTRIBUTOR: ASCAR CINEMA',
    releaseText: 'IN CINEMAS: MARCH 4, 2027',
    headerPromoBtn: 'Watch 3-Min Promo',
    headerDeckBtn: 'Pitch Deck PDF',
    headerTicketsBtn: 'Buy Tickets',
    heroPitch: 'The most unlikely man against the hardest distance.',
    heroHook: SHOW_B2B_SPOILERS
      ? 'A 207-kg invisible stadium janitor takes deceased runner Artyom’s backpack, marathon jersey, and diary, enters Aitym’s camp among 12 giants, and runs the 42.2 km Astana Marathon—turning back 10 meters from the finish line to save a life and build a family with Elvira and their adopted son.'
      : 'A 207-kg invisible stadium janitor takes deceased runner Artyom’s backpack, marathon jersey, and diary, survives a brutal weight-loss camp among 12 giants, and enters the real 42.2 km Astana Marathon—where the final meters demand the hardest choice of his life.',
    heroPromoBtn: 'Watch 3-Min Official Promo',
    heroDeckBtn: 'Pitch Deck EN / 中文 (PDF)',
    heroTicketsBtn: 'Book Cinema Tickets (March 4, 2027)',
    heroBridgeTag: 'ASIAN & GLOBAL AUDIENCE HOOK',
    heroBridgeBody:
      'Authentic physical weight-loss transformation inspired by the massive wave of “YOLO” meets the emotional redemption of “The Whale” and the warm underdog spirit of classic 1980s Hong Kong action cinema.',
    laceTag: 'SCENE 02 · TACTILE METAPHOR',
    laceTitle: 'The Finale Bow & 10 Meters of Eternity',
    laceDesc:
      'In the camp, strict administrator Elvira teaches illiterate Rasul to read and believe in himself—leading to a sunlit finale where Rasul easily bends down to tie a neat bow on the shoelace of their adopted son from an orphanage.',
    scalesTag: 'SCENE 03 · BRASS SCALES & X-RAY DIARY',
    scalesTitle: '“Your fear and resentment weigh more than your 200 kilograms.”',
    scalesDesc:
      'Mentor Aitym Zhakupov confronts Rasul with antique apothecary scales: 207 kg of childhood trauma versus 1 gram of pure honesty.',
    panLeftWeight: '207 KG',
    panLeftSub: 'TRAUMA & FEAR',
    panLeftTitle: 'PAN I · ARMOR OF FEAR',
    panLeftBody: 'Childhood shame, sleep apnea, a stolen identity, and running away from reality.',
    panRightWeight: '1 GRAM',
    panRightSub: 'PURE HONESTY',
    panRightTitle: 'PAN II · HONESTY OF SPIRIT',
    panRightBody: 'Camp discipline, real physical endurance, and turning back to save a life.',
    castTag: 'CAST & CREATIVE POWERHOUSE',
    castTitle: 'Screen Stars & Filmmakers',
    castSub: 'Confirmed lead cast, 23 real faces from the film, and full verified crew departments.',
    ensembleTag: 'FULL ENSEMBLE CAST',
    ensembleTitle: 'Supporting Cast, Champion Cameos & Real JANA MEN Alumni',
    expandCredits: 'Expand Full Official Crew Credits Roll',
    collapseCredits: 'Collapse Full Crew Credits',
    salesTag: 'INTERNATIONAL SALES & GREATER CHINA BUYERS ROOM',
    salesTitle: 'Distribution Rights, Specs & Direct Producer Desk',
    salesSub:
      'All Greater China and international theatrical, VOD, TV, and festival rights held directly by Big Movie Studio. Clean chain of title.',
    specsHeading: 'TECHNICAL & MARKET PASSPORT',
    specs: [
      { k: 'TITLES', v: 'NOT EXTRA', sub: 'Original: Ne Lishniye' },
      { k: 'GENRE & RATING', v: 'Sports Dramedy · 14+', sub: '105 min · Big Movie Studio × JANA MEN', accent: true },
      { k: 'MASTER FORMAT', v: '4K / 2D DCP · 2.39:1', sub: '4096 × 1716 · 24 fps DI' },
      { k: 'AUDIO & STEMS', v: '5.1 & Dolby Atmos', sub: 'Full M&E for Dubbing' },
      { k: 'KZ DISTRIBUTOR', v: 'ASCAR Cinema', sub: '~44% KZ share · 113 cinemas / 43 cities' },
      { k: 'THEATRICAL RELEASE', v: 'March 4, 2027', sub: 'KZ Premiere · Global & China Open', accent: true },
    ],
    compsHeading: 'MARKET COMPARABLES & BOX-OFFICE PROOF',
    comps: [
      {
        tag: 'COMP 01 · ASIA HIT',
        metric: '$480M+ CHINA BO',
        title: 'YOLO (2024)',
        body: 'Proves real actor weight-loss transformation and “win once for yourself” redemption drives blockbuster theatrical word-of-mouth.',
      },
      {
        tag: 'COMP 02 · A24 PRESTIGE',
        metric: '2× OSCARS · $55M+',
        title: 'THE WHALE (2022)',
        body: 'Deep psychological gravity of a 200-kg recluse seeking forgiveness—elevated here with a warm, uplifting marathon climax.',
      },
      {
        tag: 'COMP 03 · SAME WRITER',
        metric: '#1 CIS BOX OFFICE',
        title: 'I AM LOSING WEIGHT',
        body: 'Written by the exact same screenwriter Konstantin Mayer—bringing proven crowd-pleasing humor and commercial pacing.',
      },
    ],
    roadmapHeading: 'POST-PRODUCTION & DELIVERY ROADMAP',
    roadmap: [
      {
        phase: 'PHASE 01 · AUG–OCT 2026',
        badge: 'WRAPPED',
        title: 'Principal Photography & Live Astana Marathon',
        body: '100% live-action shooting completed in Astana, including real JANA MEN weight-loss camp capture and live marathon crowds.',
      },
      {
        phase: 'PHASE 02 · NOV 2026 – WINTER',
        badge: 'ACTIVE NOW',
        active: true,
        title: 'Rough Cut Review → VFX, Score, 5.1 Mix & DI',
        body: 'Rough Cut assembly review open for acquisition executives. Winter 2026/27: bridge VFX, orchestral score, 5.1/Atmos mix & DI color.',
      },
      {
        phase: 'PHASE 03 · MARCH 4, 2027',
        badge: '4 MARCH 2027',
        title: 'Theatrical Premiere with ASCAR Cinema & Global Rollout',
        body: 'Wide theatrical launch on March 4, 2027 via ASCAR Cinema (113 cinemas across 43 KZ cities), 4K DCP with EN/ZH/KZ subtitles, and international release.',
      },
    ],
    dealTag: 'COMMERCIAL PARTNERSHIP & RIGHTS',
    dealTitle: 'Greater China & International Rights Open',
    dealBody:
      'All rights available for Mainland China, Hong Kong, Macau, Taiwan, and global territories (Theatrical, SVOD/VOD, TV, In-Flight). Flexible Early Pre-Buy, Co-Distribution, and MOU structures open now.',
    dealPills: ['MAINLAND CHINA', 'HONG KONG & MACAU', 'TAIWAN', 'PRE-BUY / MOU READY'],
    musicTag: 'FLAGSHIP OST CO-MARKETING',
    musicTitle: '“Ya Eto Ty” (“I Am You”) — Murat Nasyrov',
    musicBody:
      'Official adaptation rights cleared with Murat Nasyrov’s heirs. Exclusive co-marketing opportunity for China and international partners to co-produce a localized Mandarin or bilingual theme song with a leading vocal star.',
    musicHighlight:
      'Official music rights cleared — ready for localized OST single & viral theatrical campaign.',
    contactRole: 'Showrunner & Lead Producer · Direct Acquisition Desk',
    contactLocation: 'BIG MOVIE STUDIO · ASTANA, KAZAKHSTAN',
    contactWechatNote: 'Direct Phone & WeChat ID Available upon Request',
    contactCopy: 'COPY',
    contactCopied: 'COPIED',
    contactDomainLabel: 'DOMAIN: EXTRAS.SIJICBOND.SITE',
    contactChainLabel: 'CHAIN OF TITLE: CLEAN',
    deckGalleryTag: 'OFFICIAL ACQUISITION DECK PREVIEWS',
    deckGalleryTitle: 'Greater China Pitch Deck (12 Slides)',
    deckPrimaryBtn: 'Download Greater China Deck (PDF)',
    deckSecondaryBtn: 'Visual Cast Deck (RU PDF)',
    deckSlideLabel: 'SLIDE',
    footerRights: '© 2026–2027 Big Movie Studio & JANA MEN Movement (Astana, Kazakhstan). All Rights Reserved.',
    chapters: [
      { id: 'hero', num: '01', label: 'PROLOGUE' },
      { id: 'journey', num: '02', label: '42.2 KM' },
      { id: 'lookbook', num: '03', label: 'STILLS' },
      { id: 'cast', num: '04', label: 'CAST' },
      { id: 'sales', num: '05', label: 'BUYERS' },
    ],
  },

  zh: {
    docTitle: '《绝不多余》 / 《并非多余》 — 官方大中华区发行与审片平台 (2027年3月4日公映 · ASCAR Cinema)',
    filmTitle: '《绝不多余》',
    studioLine: 'BIG MOVIE STUDIO · JANA MEN · ASCAR CINEMA',
    genre: '励志体育轻喜剧 / 剧情片 · 院线长片',
    slateMeta: '2.39:1 宽银幕 · 105分钟 · 4K DCP',
    statusText: '后期制作 · 哈国发行方：ASCAR CINEMA',
    releaseText: '院线公映：2027年3月4日',
    headerPromoBtn: '观看3分钟推介片',
    headerDeckBtn: '下载推介手册',
    headerTicketsBtn: '预订影票',
    heroPitch: '200公斤。42.2公里。你无法逃避过去，但你可以选择背负怎样的重量前行。',
    heroHook: SHOW_B2B_SPOILERS
      ? '一名207公斤的体育场清洁工带走逝者阿尔乔姆装有马拉松战袍与日记的背包，化名闯入12位巨人的 JANA MEN 减重营，踏上阿斯塔纳42.2公里赛道——终点前10米毅然救人，结局与艾尔薇拉收养孤儿院男孩组建温暖新家。'
      : '一名207公斤的体育场清洁工带走逝者阿尔乔姆装有马拉松战袍与日记的背包，进入12位巨人的减重营，踏上阿斯塔纳42.2公里全程马拉松赛道，在终点线前迎来改写命运的终极抉择。',
    heroPromoBtn: '播放3分钟中文字幕推介片',
    heroDeckBtn: '推介手册 EN / 中文 (PDF)',
    heroTicketsBtn: '预订2027年3月4日影院观影票',
    heroBridgeTag: '中哈文化共鸣 · 院线破圈基因',
    heroBridgeBody:
      '兼具《热辣滚烫》真实燃魂的减重蜕变共鸣、《鲸》直击人心的父女救赎深度，以及80年代成龙、李小龙黄金香港动作电影的草根逆袭热血精神。',
    laceTag: '第二幕 · 触觉意象与真实物理',
    laceTitle: '从训练营觉醒到阳光庭院的新家',
    laceDesc:
      '在训练营里，外冷内热的艾尔薇拉教不识字的拉苏尔读书与重拾自信；阳光结局中，拉苏尔轻松弯腰为他们从孤儿院收养的儿子系紧鞋带，迎来新生。',
    scalesTag: '第三幕 · 黄铜天平与日记X光透视',
    scalesTitle: '“你的恐惧与自卑，比你身上的200公斤更沉重。”',
    scalesDesc:
      'JANA MEN 创始人艾特姆用古老的黄铜天平直击拉苏尔的内心：一边是207公斤的童年创伤，另一边是1克直面自我的诚实。',
    panLeftWeight: '207 公斤',
    panLeftSub: '恐惧与童年创伤',
    panLeftTitle: '左盘 · 207公斤的心理盔甲',
    panLeftBody: '童年阴影、夜间窒息、借用他人的名字，以及用脂肪筑起的逃避高墙。',
    panRightWeight: '1 克',
    panRightSub: '直面自我的诚实',
    panRightTitle: '右盘 · 1克纯粹的勇气',
    panRightBody: '减重营的铁血自律、真实的汗水与泪水，以及终点前10米的转身救人。',
    castTag: '全明星演员阵容与核心主创',
    castTitle: '银幕主演与金牌制作团队',
    castSub: '男主角真实医学减重 × 票房大片王牌编剧 × 哈萨克斯坦国宝级老戏骨与23位实拍演员。',
    ensembleTag: '完整演员群像',
    ensembleTitle: '实力派配角、奥运冠军客串与 JANA MEN 真实学员',
    expandCredits: '展开官方完整演职员表',
    collapseCredits: '收起演职员表',
    salesTag: '大中华区及国际买方专属商务中心',
    salesTitle: '版权合作、技术规格与出品方直联',
    salesSub:
      '大中华区（中国大陆、港澳台）院线、流媒体及电视全媒体版权清晰无瑕疵，由出品方 Big Movie Studio 直接洽谈授权。',
    specsHeading: '影片技术参数与交付标准',
    specs: [
      { k: '中文片名', v: '《绝不多余》 / 《并非多余》', sub: '英文片名：NOT EXTRA' },
      { k: '类型与片长', v: '体育轻喜剧 · 105分钟', sub: 'Big Movie Studio × JANA MEN', accent: true },
      { k: '母带规格', v: '4K / 2D DCP · 2.39:1', sub: '4096 × 1716 · 全流程DI调色' },
      { k: '音频分轨', v: '5.1 & 杜比全景声', sub: '完整国际声道 (M&E) 便于译制' },
      { k: '哈国院线发行', v: 'ASCAR Cinema', sub: '哈萨克斯坦43城113家影院（~44%份额）' },
      { k: '公映档期', v: '2027年3月4日', sub: '哈国首映 · 大中华区及全球开放', accent: true },
    ],
    compsHeading: '市场对标影片与票房验证',
    comps: [
      {
        tag: '对标 01 · 华语现象级大片',
        metric: '34亿+ 人民币票房',
        title: '《热辣滚烫》(YOLO, 2024)',
        body: '充分验证了“演员真实减重蜕变 + 为自己赢一次”在华语院线市场拥有极强的情感破圈爆发力。',
      },
      {
        tag: '对标 02 · 奥斯卡口碑佳作',
        metric: '2项奥斯卡大奖',
        title: '《鲸》(The Whale, 2022)',
        body: '具备200公斤主角心理救赎的深沉戏剧张力，同时赋予中国观众更加明亮、温暖、振奋的院线情感出口。',
      },
      {
        tag: '对标 03 · 同款王牌编剧',
        metric: '独联体票房冠军',
        title: '《我是如何减肥的》',
        body: '由同一位票房爆款编剧康斯坦丁·迈耶执笔，精准把控喜剧节奏、观众笑点与催泪高潮。',
      },
    ],
    roadmapHeading: '后期制作与母带交付进度表',
    roadmap: [
      {
        phase: '第一阶段 · 2026年8–10月',
        badge: '已杀青',
        title: '实景拍摄与阿斯塔纳万人马拉松杀青',
        body: '完成全部体育场内景、JANA MEN 真实减重训练营拍摄以及阿斯塔纳官方万人马拉松实景跟拍。',
      },
      {
        phase: '第二阶段 · 2026年11月 – 冬季',
        badge: '当前阶段',
        active: true,
        title: '粗剪进行中 → 视效、配乐、混音与DI调色',
        body: '现阶段开放3分钟中字推介片与内部审片通道；冬季完成大桥视效、原创配乐、杜比混音与全片调色。',
      },
      {
        phase: '第三阶段 · 2027年3月4日',
        badge: '2027.03.04',
        title: 'ASCAR Cinema 哈国公映与全球母带交付',
        body: '2027年3月4日由 ASCAR Cinema 登陆哈国113家影院，同步交付4K DCP、中英字幕、完整国际分轨（M&E）及海外引进文件。',
      },
    ],
    dealTag: '大中华区版权开放与合作模式',
    dealTitle: '全面开放中国大陆及港澳台全媒体版权',
    dealBody:
      '支持早期预购（Pre-Buy）、联合发行（Co-Distribution）或签署优先合作备忘录（MOU）。涵括院线发行、流媒体（爱奇艺/腾讯/优酷/B站）、电视及航空版权，并支持主创团队来华路演。',
    dealPills: ['中国大陆', '中国香港 / 澳门', '中国台湾', '支持 MOU / 早期预购'],
    musicTag: '旗舰中文主题曲联合宣发权益',
    musicTitle: '经典金曲《我是你》（Ya Eto Ty）— 穆拉特·纳西罗夫',
    musicBody:
      '剧组已正式获得传奇音乐人穆拉特·纳西罗夫（Murat Nasyrov）经典金曲《我是你》（Ya Eto Ty / I Am You）的官方改编授权。发行伙伴享有独家联合宣发权益，可特邀一线实力歌手录制专属中文版或双语主题曲。',
    musicHighlight: '已获官方正版改编授权——非常适合抖音、微博及院线全网音乐宣发破圈。',
    contactRole: '剧集总监与领衔制片人 · 大中华区版权直联',
    contactLocation: 'BIG MOVIE STUDIO · 哈萨克斯坦阿斯塔纳',
    contactWechatNote: '电话与微信号 (WeChat ID) 欢迎邮件索取直联',
    contactCopy: '复制邮箱',
    contactCopied: '已复制',
    contactDomainLabel: '官方域名：EXTRAS.SIJICBOND.SITE',
    contactChainLabel: '全版权链清晰完整',
    deckGalleryTag: '大中华区官方推介手册预览',
    deckGalleryTitle: '《绝不多余》 / 《并非多余》推介手册（12页）',
    deckPrimaryBtn: '下载大中华区推介手册 (PDF)',
    deckSecondaryBtn: '查看原版视觉画册 (PDF)',
    deckSlideLabel: '第',
    footerRights: '© 2026–2027 Big Movie Studio & JANA MEN Movement（哈萨克斯坦阿斯塔纳）保留所有权利。',
    chapters: [
      { id: 'hero', num: '01', label: '序幕' },
      { id: 'journey', num: '02', label: '42.2公里' },
      { id: 'lookbook', num: '03', label: '剧照' },
      { id: 'cast', num: '04', label: '阵容' },
      { id: 'sales', num: '05', label: '发行合作' },
    ],
  },

  ru: {
    docTitle: 'НЕ ЛИШНИЕ — Официальный сайт фильма (Премьера 4 марта 2027 · ASCAR Cinema)',
    filmTitle: 'НЕ ЛИШНИЕ',
    studioLine: 'BIG MOVIE STUDIO · JANA MEN · ASCAR CINEMA',
    genre: 'НАРОДНОЕ СПОРТИВНОЕ ДРАМЕДИ · ПОЛНЫЙ МЕТР · 14+',
    slateMeta: '2.39:1 ШИРОКИЙ ЭКРАН · 105 МИН · 4K DCP',
    statusText: 'ПРОКАТЧИК: ASCAR CINEMA',
    releaseText: 'В КИНО С 4 МАРТА 2027',
    headerPromoBtn: 'Промо 3 мин',
    headerDeckBtn: 'Питч-дек PDF',
    headerTicketsBtn: 'Купить билеты',
    heroPitch: 'Самый неподходящий человек против самой тяжёлой дистанции.',
    heroHook: SHOW_B2B_SPOILERS
      ? '207-килограммовый уборщик стадиона забирает рюкзак погибшего Артёма с марафонкой и дневником, попадает под именем «Султан» в лагерь среди 12 гигантов и выходит на 42.2 км — чтобы за 10 метров до финиша спасти чужую жизнь и в финале обрести с Эльвирой семью и приёмного сына из детдома.'
      : '207-килограммовый уборщик стадиона забирает рюкзак погибшего Артёма с марафонкой и дневником, проходит жёсткий лагерь среди 12 гигантов и выходит на реальную трассу 42.2 км — где на финише его ждёт главный выбор жизни.',
    heroPromoBtn: 'Смотреть 3-минутный промо-ролик',
    heroDeckBtn: 'Pitch Deck EN / 中文 (PDF)',
    heroTicketsBtn: 'Купить билеты на премьеру (4 марта 2027)',
    heroBridgeTag: 'ПОТЕНЦИАЛ ДЛЯ КАЗАХСТАНА, КИТАЯ И МИРА',
    heroBridgeBody:
      'Реальная физическая трансформация в духе кассового феномена «YOLO» («Горячий и пряный») встречает психологическую глубину «Кита» и душевный драйв гонконгского кино 80-х с Джеки Чаном.',
    laceTag: 'СЦЕНА 02 · ЭМОЦИОНАЛЬНАЯ АРКА',
    laceTitle: 'От 207 кг до финала с приёмным сыном',
    laceDesc:
      'В лагере строгий администратор Эльвира учит неграмотного Расула читать и верить в себя, а в солнечном финале Расул уже легко завязывает бантик на шнурке их приёмного сына из детдома.',
    scalesTag: 'СЦЕНА 03 · ЛАТУННЫЕ ВЕСЫ И РЕНТГЕН ДНЕВНИКА',
    scalesTitle: '«Твой страх и обиды весят больше твоих 200 килограммов»',
    scalesDesc:
      'Наставник Айтым Жакупов ставит перед Расулом аптекарские весы: на одной чаше — 207 кг детской травмы, на другой — 1 грамм кристальной честности перед собой.',
    panLeftWeight: '207 КГ',
    panLeftSub: 'ТРАВМА И СТРАХ',
    panLeftTitle: 'ЧАША I · БРОНЯ ИЗ СТРАХА',
    panLeftBody: 'Детские обиды, ночное апноэ, чужое имя и бегство от реальности.',
    panRightWeight: '1 ГРАММ',
    panRightSub: 'ЧЕСТНОСТЬ ДУХА',
    panRightTitle: 'ЧАША II · ЧЕСТНОСТЬ И ВОЛЯ',
    panRightBody: 'Дисциплина лагеря JANA MEN, настоящий марафон и спасение чужой жизни.',
    castTag: 'АКТЁРСКИЙ СОСТАВ И СОЗДАТЕЛИ',
    castTitle: 'Звёзды экрана и команда фильма',
    castSub: 'Подтверждённый актёрский ансамбль из 23 лиц и все департаменты съёмочной группы.',
    ensembleTag: 'ПОЛНЫЙ АКТЁРСКИЙ АНСАМБЛЬ',
    ensembleTitle: 'Актёры второго плана, камео чемпионов и участники JANA MEN',
    expandCredits: 'Открыть полный список всех цехов из титров',
    collapseCredits: 'Скрыть полный список титров',
    salesTag: 'ЗАКРЫТЫЙ РАЗДЕЛ ДЛЯ ДИСТРИБЬЮТОРОВ И ФЕСТИВАЛЕЙ',
    salesTitle: 'Права на прокат, спецификации и прямые контакты',
    salesSub:
      'Все права на Большой Китай и международный прокат (кинотеатры, онлайн-платформы, ТВ) принадлежат напрямую студии Big Movie Studio.',
    specsHeading: 'ТЕХНИЧЕСКИЙ И РЫНОЧНЫЙ ПАСПОРТ ФИЛЬМА',
    specs: [
      { k: 'НАЗВАНИЯ', v: 'НЕ ЛИШНИЕ / NOT EXTRA', sub: 'КНР: 《绝不多余》 / 《并非多余》' },
      { k: 'ЖАНР И ХРОНОМЕТРАЖ', v: 'Драмеди · 105 мин · 14+', sub: 'Big Movie Studio × JANA MEN', accent: true },
      { k: 'МАСТЕР-ФОРМАТ', v: '4K / 2D DCP · 2.39:1', sub: '4096 × 1716 · 24 кадр/с, полный DI' },
      { k: 'ЗВУК И ДОРОЖКИ', v: '5.1 и Dolby Atmos', sub: 'Чистая M&E дорожка для дубляжа' },
      { k: 'ПРОКАТЧИК В РК', v: 'ASCAR Cinema', sub: '~44% рынка · 113 к/т в 43 городах' },
      { k: 'ПРЕМЬЕРА В КИНО', v: '4 марта 2027', sub: 'Старт в РК · Мир и КНР открыты', accent: true },
    ],
    compsHeading: 'КАССОВЫЕ РЕФЕРЕНСЫ И ДОКАЗАТЕЛЬСТВО СПРОСА',
    comps: [
      {
        tag: 'РЕФЕРЕНС 01 · ХИТ КИТАЯ',
        metric: '$480М+ В КНР',
        title: '«YOLO» / 《热辣滚烫》 (2024)',
        body: 'Доказал, что реальная трансформация актёра и тема «победить ради себя» собирают рекордную кассу в Китае и Азии.',
      },
      {
        tag: 'РЕФЕРЕНС 02 · ПРЕСТИЖ A24',
        metric: '2 «ОСКАРА» · $55М+',
        title: '«Кит» / The Whale (2022)',
        body: 'Глубокая психология 200-килограммового героя и прощения дочери — но с тёплым зрительским финалом марафона.',
      },
      {
        tag: 'РЕФЕРЕНС 03 · ТОТ ЖЕ АВТОР',
        metric: '№1 ПРОКАТА СНГ',
        title: '«Я худею»',
        body: 'Написано тем же сценаристом Константином Майером — проверенный баланс народного юмора, правды и катарсиса.',
      },
    ],
    roadmapHeading: 'ДОРОЖНАЯ КАРТА ПОСТПРОДАКШНА',
    roadmap: [
      {
        phase: 'ЭТАП 01 · АВГ–ОКТ 2026',
        badge: 'ЗАВЕРШЕНО',
        title: 'Съёмки и живой марафон в Астане',
        body: '100% натурных съёмок завершено, включая реальную трансформацию в лагере JANA MEN и живую трассу марафона.',
      },
      {
        phase: 'ЭТАП 02 · НОЯ 2026 – ЗИМА',
        badge: 'В РАБОТЕ',
        active: true,
        title: 'Черновой монтаж → Графика, музыка, 5.1 и DI',
        body: 'Открыт просмотр 3-минутного промо-ролика и рабочего монтажа; зимой завершаются VFX, саундтрек и цветокоррекция.',
      },
      {
        phase: 'ЭТАП 03 · 4 МАРТА 2027',
        badge: '4 МАРТА 2027',
        title: 'Старт в кино с ASCAR Cinema и мировой прокат',
        body: 'Четверг, 4 марта 2027 — старт в 113 кинотеатрах 43 городов РК с прокатчиком ASCAR Cinema, сдача 4K DCP с субтитрами KZ/EN/ZH и выход на зарубежные рынки.',
      },
    ],
    dealTag: 'ОТКРЫТЫЕ ТЕРРИТОРИИ И ФОРМАТ СДЕЛКИ',
    dealTitle: 'Права на Большой Китай и мир свободны',
    dealBody:
      'Открыты права на материковый Китай, Гонконг, Макао, Тайвань и международные рынки (кинотеатры, стриминг, ТВ, авиа). Доступны ранняя предпродажа, ко-дистрибуция и подписание меморандума (MOU).',
    dealPills: ['МАТЕРИКОВЫЙ КИТАЙ', 'ГОНКОНГ И МАКАО', 'ТАЙВАНЬ', 'ПРЕДПРОДАЖА / MOU'],
    musicTag: 'МУЗЫКАЛЬНЫЙ КО-МАРКЕТИНГ',
    musicTitle: 'Хит «Я — это ты» — Мурат Насыров',
    musicBody:
      'Права на легендарную песню Мурата Насырова официально очищены у наследников. Для международных и китайских партнёров открыта эксклюзивная опция записи локализованной версии заглавного саундтрека.',
    musicHighlight: 'Официальная лицензия получена — сильный музыкальный драйвер для промо в кинотеатрах и соцсетях.',
    contactRole: 'Шоураннер и ведущий продюсер · Прямые переговоры',
    contactLocation: 'BIG MOVIE STUDIO · АСТАНА, КАЗАХСТАН',
    contactWechatNote: 'Телефон и WeChat ID предоставляются по запросу',
    contactCopy: 'КОПИРОВАТЬ',
    contactCopied: 'СКОПИРОВАНО',
    contactDomainLabel: 'ДОМЕН: EXTRAS.SIJICBOND.SITE',
    contactChainLabel: 'ПРАВА ОЧИЩЕНЫ НА 100%',
    deckGalleryTag: 'ПРЕВЬЮ ОФИЦИАЛЬНЫХ ПРЕЗЕНТАЦИЙ',
    deckGalleryTitle: 'Презентация для Большого Китая (12 слайдов)',
    deckPrimaryBtn: 'Скачать презентацию для Китая (PDF)',
    deckSecondaryBtn: 'Каст-презентация «НЕ ЛИШНИЕ» (PDF)',
    deckSlideLabel: 'СЛАЙД',
    footerRights: '© 2026–2027 Big Movie Studio и движение JANA MEN (Астана, Казахстан). Все права защищены.',
    chapters: [
      { id: 'hero', num: '01', label: 'ПРОЛОГ' },
      { id: 'journey', num: '02', label: '42.2 КМ' },
      { id: 'lookbook', num: '03', label: 'КАДРЫ' },
      { id: 'cast', num: '04', label: 'АКТЁРЫ' },
      { id: 'sales', num: '05', label: 'ПРАВА' },
    ],
  },

  kk: {
    docTitle: 'АРТЫҚ ЕМЕС — Фильмнің ресми сайты (Премьера 4 наурыз 2027 · ASCAR Cinema)',
    filmTitle: 'АРТЫҚ ЕМЕС',
    studioLine: 'BIG MOVIE STUDIO · JANA MEN · ASCAR CINEMA',
    genre: 'ХАЛЫҚТЫҚ СПОРТТЫҚ ДРАМЕДИ · ТОЛЫҚ МЕТР · 14+',
    slateMeta: '2.39:1 КЕҢ ЭКРАН · 105 МИН · 4K DCP',
    statusText: 'ПРОКАТШЫ: ASCAR CINEMA',
    releaseText: 'КИНОДА 4 НАУРЫЗ 2027',
    headerPromoBtn: 'Промо 3 мин',
    headerDeckBtn: 'Питч-дек PDF',
    headerTicketsBtn: 'Билет алу',
    heroPitch: 'Ең ауыр қашықтыққа қарсы шыққан ең күтпеген кейіпкер.',
    heroHook: SHOW_B2B_SPOILERS
      ? '207 келі стадион тазалаушысы қаза тапқан Артёмның рюкзагын (марафонкасы мен күнделігін) алып, 12 алыптың лагеріне түседі және 42.2 шақырымдық Астана марафонында өзге адамның өмірін құтқарып, финалда Эльвирамен бірге балалар үйінен ұл асырап алады.'
      : '207 келі стадион тазалаушысы қаза тапқан Артёмның рюкзагын (марафонкасы мен күнделігін) алып, 12 алыптың лагерінен өтеді және 42.2 шақырымдық нағыз Астана марафонында өмірінің басты таңдауымен бетпе-бет келеді.',
    heroPromoBtn: '3 минуттық промо-роликті көру',
    heroDeckBtn: 'Pitch Deck EN / 中文 (PDF)',
    heroTicketsBtn: 'Премьераға билет алу (4 наурыз 2027)',
    heroBridgeTag: 'ҚЫТАЙ ЖӘНЕ ХАЛЫҚАРАЛЫҚ НАРЫҚ ӘЛЕУЕТІ',
    heroBridgeBody:
      '«YOLO» феномені рухындағы шынайы физикалық өзгеріс, «Кит» фильмінің терең психологиясы және 80-жылдардағы Джеки Чан киносының жанды драйвы бір экранда тоғысады.',
    laceTag: '',
    laceTitle: '',
    laceDesc: '',
    scalesTag: '',
    scalesTitle: '',
    scalesDesc: '',
    panLeftWeight: '',
    panLeftSub: '',
    panLeftTitle: '',
    panLeftBody: '',
    panRightWeight: '',
    panRightSub: '',
    panRightTitle: '',
    panRightBody: '',
    castTag: 'БАСТЫ РӨЛДЕР ЖӘНЕ ШЫНАЙЫ ӨЗГЕРІС',
    castTitle: 'Актёрлік құрам мен шығармашылық топ',
    castSub:
      'Ешқандай силикон мен жасанды грим жоқ — басты рөлдегі Ерсұлтан Уаис пен JANA MEN қозғалысының нақты қатысушылары.',
    ensembleTag: 'ФИЛЬМНІҢ ТОЛЫҚ АКТЁРЛІК АНСАМБЛІ',
    ensembleTitle: 'Екінші пландағы актёрлер, чемпиондар және JANA MEN',
    expandCredits: 'Барлық 150+ шығармашылық топ титрін ашу',
    collapseCredits: 'Толық титрлерді жасыру',
    salesTag: 'ХАЛЫҚАРАЛЫҚ ДИСТРИБУЦИЯ ЖӘНЕ ҚҰҚЫҚТАР',
    salesTitle: 'Дистрибьюторлар мен фестивальдарға арналған материалдар',
    salesSub:
      'Фильмнің техникалық паспорты, кассалық референстері, 4K DCP кестесі және продюсермен тікелей байланыс.',
    specsHeading: 'ТЕХНИКАЛЫҚ ПАСПОРТ ЖӘНЕ СТАТУС',
    specs: [
      { k: 'ҰЗАҚТЫҒЫ', v: '105 мин · 14+', sub: 'Толық метражды көркем фильм' },
      { k: 'ФОРМАТ', v: '4K / 2D DCP · 2.39:1', sub: '24 кадр/с · 5.1 / Atmos' },
      { k: 'ПРОКАТШЫ (ҚР)', v: 'ASCAR Cinema', sub: '43 қаладағы 113 кинотеатр', accent: true },
      { k: 'ТІЛДЕРІ', v: 'RU / KK', sub: 'KK/EN/ZH субтитрлері мен дубляж' },
      { k: 'ӨНДІРІС', v: 'Қазақстан', sub: 'Big Movie Studio × JANA MEN' },
      { k: 'ПРЕМЬЕРА', v: '4 наурыз 2027', sub: 'ҚР прокаты · Әлемдік сатылым', accent: true },
    ],
    compsHeading: 'НАРЫҚТЫҚ РЕФЕРЕНСТЕР ЖӘНЕ КАССАЛЫҚ ДӘЛЕЛ',
    comps: [
      {
        tag: 'АНАЛОГ 01 · АЗИЯ ХИТІ',
        metric: '$480M+ ҚЫТАЙ КАССАСЫ',
        title: 'YOLO (2024)',
        body: 'Актёрдің шынайы салмақ тастауы мен «өзің үшін бір рет жеңу» тақырыбы Азияда орасан зор аудитория жинайтынын дәлелдеді.',
      },
      {
        tag: 'АНАЛОГ 02 · ФЕСТИВАЛЬДІК ДЕҢГЕЙ',
        metric: '2× ОСКАР · $55M+',
        title: 'КИТ (THE WHALE)',
        body: '200 келі кейіпкердің терең драмасы — бірақ біздің фильмде ол жарық әрі шабыттандыратын марафон финалымен ұштасады.',
      },
      {
        tag: 'АНАЛОГ 03 · БІР СЦЕНАРИСТ',
        metric: '№1 ТМД ПРОКАТЫНДА',
        title: '«Я ХУДЕЮ»',
        body: 'Сценарий авторы Константин Майер көрерменді баурайтын шынайы юмор мен коммерциялық ырғақты қалыптастырды.',
      },
    ],
    roadmapHeading: 'ПОСТПРОДАКШН ЖӘНЕ 4K DCP ДАЙЫНДАУ КЕСТЕСІ',
    roadmap: [
      {
        phase: '1-КЕЗЕҢ · ТАМ–ҚАЗ 2026',
        badge: 'ТҮСІРІЛДІ',
        title: 'Негізгі түсірілім және Астана марафоны',
        body: 'Астанадағы барлық сахналар, JANA MEN лагері және мыңдаған адам қатысқан марафон 100% нақты локацияларда түсірілді.',
      },
      {
        phase: '2-КЕЗЕҢ · ҚАР 2026 – ҚЫС',
        badge: 'ДӘЛ ҚАЗІР',
        active: true,
        title: 'Алдын ала монтаж → VFX, музыка, 5.1 және DI',
        body: 'Дистрибьюторлар үшін 3 минуттық промо және толық скринер ашық. Қыста — VFX, оркестрлік музыка және түс коррекциясы.',
      },
      {
        phase: '3-КЕЗЕҢ · 4 НАУРЫЗ 2027',
        badge: '4 НАУРЫЗ 2027',
        title: 'ASCAR Cinema прокат старты және әлемдік премьера',
        body: '2027 жылғы 4 наурызда ASCAR Cinema арқылы ҚР 113 кинотеатрында старт, 4K DCP (KK/EN/ZH субтитрлері) және халықаралық M&E жолақтарын тапсыру.',
      },
    ],
    dealTag: 'ҚҰҚЫҚТАР ЖӘНЕ СЕРІКТЕСТІК ФОРМАТТАРЫ',
    dealTitle: 'Үлкен Қытай және әлемдік прокат құқықтары ашық',
    dealBody:
      'Құрлықтық Қытай, Гонконг, Макао, Тайвань және әлемдік аумақтар бойынша барлық құқықтар ашық (Кинотеатр, SVOD/VOD, ТВ, Әуе). Pre-Buy, бірлескен дистрибуция және MOU мүмкіндігі бар.',
    dealPills: ['ҚҰРЛЫҚТЫҚ ҚЫТАЙ', 'ГОНКОНГ ЖӘНЕ МАКАО', 'ТАЙВАНЬ', 'PRE-BUY / MOU ДАЙЫН'],
    musicTag: 'БАСТЫ САУНДТРЕК ЖӘНЕ КО-МАРКЕТИНГ',
    musicTitle: '«Я — это ты» — Мұрат Насыров',
    musicBody:
      'Мұрат Насыровтың мұрагерлерінен әнді бейімдеуге ресми құқық алынды. Халықаралық және қытайлық серіктестер үшін саундтректің жергілікті нұсқасын бірлесіп жазу мүмкіндігі ашық.',
    musicHighlight:
      'Музыкалық құқықтар толық тазартылған — кинотеатрлық және цифрлық промоға дайын.',
    contactRole: 'Шоураннер және продюсер · Дистрибуция бойынша тікелей байланыс',
    contactLocation: 'BIG MOVIE STUDIO · АСТАНА, ҚАЗАҚСТАН',
    contactWechatNote: 'Тікелей телефон және WeChat ID сұраныс бойынша беріледі',
    contactCopy: 'КӨШІРУ',
    contactCopied: 'КӨШІРІЛДІ',
    contactDomainLabel: 'ДОМЕН: EXTRAS.SIJICBOND.SITE',
    contactChainLabel: 'ҚҰҚЫҚТАР ТІЗБЕГІ: ТАЗА',
    deckGalleryTag: 'РЕСМИ ПРЕЗЕНТАЦИЯ СЛАЙДТАРЫ',
    deckGalleryTitle: 'Үлкен Қытайға арналған питч-дек (12 слайд)',
    deckPrimaryBtn: 'Презентацияны жүктеу (PDF)',
    deckSecondaryBtn: 'Актёрлік питч-дек (RU PDF)',
    deckSlideLabel: 'СЛАЙД',
    footerRights: '© 2026–2027 Big Movie Studio және JANA MEN қозғалысы (Астана, Қазақстан). Барлық құқықтар қорғалған.',
    chapters: [
      { id: 'hero', num: '01', label: 'ПРОЛОГ' },
      { id: 'journey', num: '02', label: '42.2 КМ' },
      { id: 'lookbook', num: '03', label: 'КАДРЛАР' },
      { id: 'cast', num: '04', label: 'АКТЁРЛЕР' },
      { id: 'sales', num: '05', label: 'ҚҰҚЫҚТАР' },
    ],
  },
};

function detectInitialLang(): UILang {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('market') === 'cn' || params.get('lang') === 'zh') return 'zh';
    if (params.get('lang') === 'kk' || params.get('lang') === 'kz') return 'kk';
    if (params.get('lang') === 'ru') return 'ru';
    if (params.get('lang') === 'en') return 'en';

    const saved = localStorage.getItem('not_extra_v3_lang');
    if (saved === 'en' || saved === 'zh' || saved === 'ru' || saved === 'kk') return saved;

    const navLang = (navigator.language || '').toLowerCase();
    if (navLang.startsWith('zh')) return 'zh';
    if (navLang.startsWith('kk') || navLang.startsWith('kz')) return 'kk';
    if (navLang.startsWith('ru')) return 'ru';
  } catch {
    // fallback
  }
  return 'en';
}

export default function App() {
  const [isChinaMarketUrl, setIsChinaMarketUrl] = useState<boolean>(false);
  const [lang, setLang] = useState<UILang>(() => detectInitialLang());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [showFullCredits, setShowFullCredits] = useState<boolean>(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState<boolean>(false);
  const [isPreviewPlaying, setIsPreviewPlaying] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedWechat, setCopiedWechat] = useState<boolean>(false);

  const heroBgRef = useRef<HTMLDivElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);

  const hideWesternSocials = lang === 'zh' || isChinaMarketUrl;
  const showRussianDeck = lang === 'ru' || lang === 'kk';
  const c = COPY[lang];

  // Pause the tiny Hero preview loop while the full 3-min Promo Modal is open (zero decoder contention)
  useEffect(() => {
    if (isPromoModalOpen) {
      setIsPreviewPlaying(false);
    }
    const pv = previewVideoRef.current;
    if (!pv) return;
    if (isPromoModalOpen) {
      pv.pause();
    } else {
      pv.play().catch(() => {});
    }
  }, [isPromoModalOpen]);

  const handleHeroParallax = (e: React.MouseEvent<HTMLElement>) => {
    const img = heroBgRef.current;
    if (!img) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    img.style.transform = `scale(1.05) translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`;
  };

  const resetHeroParallax = () => {
    if (heroBgRef.current) {
      heroBgRef.current.style.transform = 'scale(1.03) translate3d(0px, 0px, 0)';
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('market') === 'cn') {
      setIsChinaMarketUrl(true);
      setLang('zh');
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('not_extra_v3_lang', lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
    document.title = c.docTitle;
  }, [lang, c.docTitle]);

  useEffect(() => {
    const unsub = soundEngine.subscribe(setSoundEnabled);
    const onFirstGesture = () => {
      soundEngine.unlockOnFirstGesture();
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    return () => {
      unsub();
      window.removeEventListener('pointerdown', onFirstGesture);
    };
  }, []);

  const handleToggleSound = () => {
    soundEngine.toggle(!soundEnabled);
  };

  const handleJumpToSection = (sectionId: string) => {
    soundEngine.playUiTick();
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenPromo = () => {
    soundEngine.playUiTick();
    setIsPromoModalOpen(true);
  };

  const handleCopyEmail = () => {
    soundEngine.playUiTick();
    navigator.clipboard?.writeText(CONTACT_CONFIG.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleCopyWechat = () => {
    soundEngine.playUiTick();
    navigator.clipboard?.writeText(CONTACT_CONFIG.phone).catch(() => {});
    setCopiedWechat(true);
    setTimeout(() => setCopiedWechat(false), 2200);
  };

  return (
    <div className="min-h-screen bg-[#060B14] text-[#F8FAFC] overflow-x-clip relative selection:bg-[#E61E2A] selection:text-white">

      {/* ==================== CLEAN EDITORIAL TOP BAR (ROYAL SKY NAVY — MATCHES BLUE SKY HERO) ==================== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#07336B]/95 backdrop-blur-md border-b border-white/15">
        <div className="max-w-[1380px] mx-auto px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo Title in Official Film Red + White Palette */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleJumpToSection('hero');
            }}
            className="flex items-center gap-2.5 group min-w-0"
          >
            <div className="hidden sm:flex w-8 h-8 rounded-full border border-[#38BDF8]/30 group-hover:border-[#E61E2A] items-center justify-center font-mono font-bold text-[10px] text-[#F8FAFC] group-hover:text-[#E61E2A] transition-colors flex-shrink-0">
              42.2
            </div>
            <div className="min-w-0">
              <div className="font-unbounded font-black text-xs sm:text-sm tracking-[0.06em] uppercase whitespace-nowrap flex items-center">
                {lang === 'ru' ? (
                  <img
                    src="./brand/ne_lishnie_logo_header.webp"
                    alt="НЕ ЛИШНИЕ"
                    width={1226}
                    height={388}
                    className="h-7 sm:h-8 w-auto object-contain select-none mb-0.5"
                  />
                ) : lang === 'kk' ? (
                  <>
                    <span className="text-[#F8FAFC]">АРТЫҚ</span>
                    <span className="text-[#E61E2A] inline-block -skew-x-6 ml-1">ЕМЕС</span>
                  </>
                ) : lang === 'zh' ? (
                  <>
                    <span className="text-[#E61E2A]">《绝不</span>
                    <span className="text-[#F8FAFC]">多余》</span>
                  </>
                ) : (
                  <>
                    <span className="text-[#E61E2A] inline-block -skew-x-6 mr-1">NOT</span>
                    <span className="text-[#F8FAFC]">EXTRA</span>
                  </>
                )}
              </div>
              <div className="font-mono text-[9px] text-[#94A3B8] tracking-[0.16em] uppercase hidden xl:block truncate">
                {c.studioLine}
              </div>
            </div>
            <div className="hidden md:flex items-center pl-2.5 ml-1 border-l border-white/20">
              <JanaMenLogo size="sm" />
            </div>
          </a>

          {/* Quiet Editorial Section Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {c.chapters.slice(1).map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleJumpToSection(ch.id);
                }}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                {ch.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Pure 4-Language Switcher (EN | 中文 | RU | ҚАЗ) + Mute */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            <div
              className="flex items-center rounded-full border border-[#38BDF8]/20 bg-[#0B1424] p-0.5"
              role="group"
              aria-label="Language Switcher"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    onClick={(e) => {
                      soundEngine.playUiTick();
                      setLang(opt.code);
                      e.currentTarget.blur();
                    }}
                    data-testid={`lang-btn-${opt.code}`}
                    className={`px-2 sm:px-2.5 py-1 rounded-full font-mono text-[10px] sm:text-[11px] font-bold tracking-wider transition-colors touch-manipulation select-none focus:outline-none ${
                      active
                        ? 'bg-[#E61E2A] text-white'
                        : 'bg-transparent text-[#94A3B8] sm:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleSound}
              data-testid="sound-toggle-btn"
              aria-label={soundEnabled ? 'Mute' : 'Unmute'}
              className={`p-2 rounded-full border transition-all ${
                soundEnabled
                  ? 'bg-[#E61E2A]/15 border-[#E61E2A] text-[#E61E2A]'
                  : 'bg-transparent border-[#38BDF8]/20 text-[#94A3B8] hover:text-white'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ==================== SCENE 1 (HERO): LIVE ASTANA STADIUM UNDER BLUE SKY + PARALLAX + VIDEO LOOP ==================== */}
      <section
        id="hero"
        onMouseMove={handleHeroParallax}
        onMouseLeave={resetHeroParallax}
        className="relative min-h-[92vh] flex flex-col justify-between pt-20 pb-16 sm:pb-24 overflow-hidden bg-[#0E7AE0]"
      >
        {/* Authentic 35mm Astana Stadium + Baiterek Skyline + Clear Blue Sky (94KB WebP) with Mouse 3D Parallax */}
        <div
          ref={heroBgRef}
          role="presentation"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full bg-cover bg-bottom pointer-events-none select-none transition-transform duration-300 ease-out"
          style={{
            backgroundImage: 'url(./stills/hero_stadium_sky.webp)',
            transform: 'scale(1.03) translate3d(0px, 0px, 0)',
          }}
        />

        {/* Delicate Editorial Contrast Scrim ONLY Behind Left Text (Lighter sunlit upper sky on RU so original blue cracked title pops naturally!) */}
        <div
          className="absolute inset-0 pointer-events-none z-[5]"
          style={{
            background:
              lang === 'ru'
                ? 'radial-gradient(ellipse 56% 42% at 24% 34%, rgba(226,244,255,0.42) 0%, rgba(190,228,255,0.16) 52%, transparent 82%), linear-gradient(115deg, rgba(4,44,98,0.22) 0%, rgba(7,64,136,0.18) 42%, transparent 72%), linear-gradient(180deg, rgba(4,40,88,0.34) 0%, transparent 18%, transparent 46%, rgba(4,36,84,0.62) 72%, rgba(245,247,251,0.92) 100%)'
                : 'linear-gradient(100deg, rgba(4,44,98,0.68) 0%, rgba(7,64,136,0.38) 46%, rgba(7,64,136,0.06) 76%, transparent 100%), linear-gradient(180deg, rgba(4,40,88,0.42) 0%, transparent 24%, transparent 86%, rgba(245,247,251,0.92) 100%)',
          }}
        />

        <div className="relative z-20 max-w-[1340px] mx-auto px-4 sm:px-8 w-full flex-1 flex flex-col justify-between gap-8">
          {/* Minimal Top Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-6 pb-3 border-b border-white/25 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em]">
            <div className="flex items-center gap-2 text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E61E2A]" />
              <span>{c.slateMeta}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-white/95">
              <span className="text-amber-200 font-semibold">{c.statusText}</span>
              <span className="text-white/40">·</span>
              <span className="text-white font-bold">{c.releaseText}</span>
            </div>
          </div>

          {/* Main 12-Col Hero Grid */}
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-4 sm:py-8">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7 space-y-5">
              <div className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.24em] text-white/95 drop-shadow-[0_1px_8px_rgba(7,51,107,0.35)]">
                {c.genre}
              </div>

              <div>
                {lang === 'ru' ? (
                  <h1 className="relative inline-block max-w-full">
                    <span className="sr-only">НЕ ЛИШНИЕ</span>
                    <img
                      src="./brand/ne_lishnie_logo.webp"
                      alt="НЕ ЛИШНИЕ"
                      width={1226}
                      height={388}
                      fetchPriority="high"
                      className="relative z-10 h-[92px] sm:h-[126px] lg:h-[152px] xl:h-[168px] w-auto max-w-full object-contain select-none -ml-1.5 sm:-ml-2.5"
                      style={{
                        filter:
                          'drop-shadow(0 0 18px rgba(230,245,255,0.62)) drop-shadow(0 4px 14px rgba(5,28,68,0.22)) contrast(1.05)',
                      }}
                    />
                  </h1>
                ) : (
                  <h1 className="font-unbounded font-black text-4xl sm:text-6xl lg:text-[5.5rem] uppercase leading-[0.96] tracking-[-0.025em]">
                    {lang === 'kk' ? (
                      <>
                        <span className="text-white drop-shadow-[0_4px_20px_rgba(7,51,107,0.45)]">АРТЫҚ</span>
                        <span className="text-[#E61E2A] inline-block -skew-x-6 ml-3 drop-shadow-[0_4px_18px_rgba(0,0,0,0.38)]">
                          ЕМЕС
                        </span>
                      </>
                    ) : lang === 'zh' ? (
                      <>
                        <span className="text-[#E61E2A] drop-shadow-[0_4px_18px_rgba(0,0,0,0.38)]">《绝不</span>
                        <span className="text-white drop-shadow-[0_4px_20px_rgba(7,51,107,0.45)]">多余》</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[#E61E2A] inline-block -skew-x-6 mr-3 drop-shadow-[0_4px_18px_rgba(0,0,0,0.38)]">
                          NOT
                        </span>
                        <span className="text-white drop-shadow-[0_4px_20px_rgba(7,51,107,0.45)]">EXTRA</span>
                      </>
                    )}
                  </h1>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-3.5">
                  <JanaMenLogo size="md" data-testid="hero-janamen-logo" />
                  <div className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-white drop-shadow-[0_1px_10px_rgba(7,51,107,0.4)]">
                    {lang === 'ru'
                      ? 'ФИЛЬМ АЙТЫМА ЖАКУПОВА'
                      : lang === 'kk'
                      ? 'АЙТЫМ ЖАҚЫПОВТЫҢ ФИЛЬМІ'
                      : lang === 'zh'
                      ? '艾特姆·扎库波夫作品 · BIG MOVIE STUDIO'
                      : 'A FILM BY AITYM ZHAKUPOV'}
                  </div>
                </div>
              </div>

              <p className="text-lg sm:text-2xl font-bold text-white leading-snug max-w-2xl drop-shadow-[0_2px_12px_rgba(7,51,107,0.35)]">
                {c.heroPitch}
              </p>

              <p className="text-sm sm:text-[15px] text-white/95 font-medium leading-relaxed max-w-2xl drop-shadow-[0_1px_8px_rgba(7,51,107,0.3)]">
                {c.heroHook}
              </p>

              {/* Clean Document Actions (RU & KK also include original Russian Deck; EN & ZH show ONLY International/China Deck) */}
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                {SITE_MODE === 'DISTRIBUTOR' ? (
                  <>
                    <a
                      href={CONTACT_CONFIG.pitchDeckUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="hero-download-deck-btn"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#E61E2A] text-[#07336B] hover:text-white font-mono font-bold text-xs uppercase tracking-[0.14em] shadow-[0_12px_28px_rgba(7,51,107,0.28)] transition-all"
                    >
                      <FileDown className="w-4 h-4" />
                      <span>{c.heroDeckBtn}</span>
                    </a>

                    {showRussianDeck && (
                      <a
                        href={CONTACT_CONFIG.ruDeckUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="hero-ru-deck-btn"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#07336B]/75 hover:bg-[#07336B] border border-white/45 text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] backdrop-blur-sm transition-all"
                      >
                        <FileDown className="w-4 h-4 text-sky-300" />
                        <span>Презентация RU (PDF)</span>
                      </a>
                    )}
                  </>
                ) : (
                  <a
                    href={CONTACT_CONFIG.ticketsUrl}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E61E2A] hover:bg-white text-white hover:text-[#07336B] font-mono font-bold text-xs uppercase tracking-[0.14em] shadow-lg transition-all"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{c.heroTicketsBtn}</span>
                  </a>
                )}

                <a
                  href="#journey"
                  onClick={(e) => {
                    e.preventDefault();
                    handleJumpToSection('journey');
                  }}
                  className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-white hover:text-amber-200 drop-shadow-[0_1px_6px_rgba(7,51,107,0.4)] transition-colors"
                >
                  {lang === 'zh'
                    ? '跟随 42.2 公里蜕变路线 ↓'
                    : lang === 'kk'
                    ? '42.2 км марафон жолы ↓'
                    : lang === 'ru'
                    ? 'Пройти марафон 42.2 км ↓'
                    : 'Run the 42.2 km Journey ↓'}
                </a>
              </div>
            </div>

            {/* Right 5 Cols: THE Single Live Silent Cinema Teaser Card (151KB Loop -> Click for Full 3-Min Audio Promo) */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={handleOpenPromo}
                data-testid="hero-video-poster-card"
                aria-label={c.heroPromoBtn}
                className="group relative block w-full rounded-2xl overflow-hidden border-2 border-white/60 hover:border-[#E61E2A] bg-[#060B14] text-left shadow-[0_28px_70px_rgba(4,24,58,0.48)] transition-all"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1424]">
                  {/* Always-visible bright base still (24KB WebP) so Hero promo button NEVER renders a black box */}
                  <img
                    src="./stills/hero_vest_web.webp"
                    alt={c.filmTitle}
                    fetchPriority="high"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  {!isPromoModalOpen && (
                    <video
                      ref={previewVideoRef}
                      src="./hero_preview_loop.mp4?v=clean4"
                      poster="./stills/hero_vest_web.webp"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onPlaying={() => setIsPreviewPlaying(true)}
                      onError={() => setIsPreviewPlaying(false)}
                      className={`absolute inset-0 w-full h-full object-cover group-hover:scale-[1.04] transition-all duration-700 ${
                        isPreviewPlaying ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                  {/* Solid Dark Frosted Bottom Scrim (84px) Keeps Controls Crisp Over Cinema Frame */}
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-16"
                    style={{
                      background: 'linear-gradient(180deg, rgba(6,11,20,0.62) 0%, transparent 100%)',
                    }}
                  />
                  <div
                    data-testid="promo-card-bottom-scrim"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[84px] backdrop-blur-[4px]"
                    style={{
                      background:
                        'linear-gradient(0deg, rgba(6,11,20,0.98) 0%, rgba(6,11,20,0.88) 54%, rgba(6,11,20,0.0) 100%)',
                    }}
                  />

                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#060B14]/85 text-white">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E61E2A]" />
                      {lang === 'zh'
                        ? '中文字幕 · 03:00'
                        : lang === 'kk'
                        ? 'ПРОМО · 03:00'
                        : lang === 'ru'
                        ? 'ПРОМО · 03:00'
                        : 'PROMO · 03:00'}
                    </span>
                    <span className="px-2 py-1 rounded-full bg-[#060B14]/80 text-sky-300">
                      2.39:1
                    </span>
                  </div>

                  {/* Single Signature Red Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center pb-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E61E2A] group-hover:scale-110 border-2 border-white/45 flex items-center justify-center shadow-[0_0_40px_rgba(230,30,42,0.55)] transition-transform duration-300">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-current ml-1" />
                    </div>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 z-10 flex items-center justify-between font-mono text-[10px] font-semibold text-white tracking-[0.14em] uppercase">
                    <span>{c.heroPromoBtn}</span>
                    <span className="text-sky-300">HD STREAM</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SCENE 2: ILLUSTRATED ASTANA 42.2 KM MARATHON JOURNEY (SLIMMING RUNNER!) ==================== */}
      <AstanaMarathonJourney lang={lang} />

      {/* ==================== SCENE 4: DIRECTOR'S STATEMENT & 35MM LOOKBOOK ==================== */}
      <CinemaLookbookSection lang={lang} />

      {/* ==================== SCENE 4: EDITORIAL LIGHT CAST & CREW EXHIBITION (23 VERIFIED FACES) ==================== */}
      <section id="cast" className="py-24 sm:py-32 scroll-mt-24 bg-white text-[#0B172A]">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-8">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#E61E2A] mb-3">
              <Award className="w-3.5 h-3.5" />
              <span>{c.castTag}</span>
            </div>
            <h2 className="font-unbounded font-black text-2xl sm:text-4xl text-[#0B172A] mb-3">
              {c.castTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{c.castSub}</p>
          </div>

          {/* 3x2 Lead Cast Cards (Magazine Portrait Style) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {CAST_DATA.map((actor) => (
              <div
                key={actor.id}
                className="group rounded-2xl bg-[#F8FAFC] border border-slate-200/80 shadow-[0_12px_36px_rgba(11,23,42,0.06)] hover:shadow-[0_18px_48px_rgba(11,23,42,0.12)] overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="aspect-[4/5] bg-slate-900 relative overflow-hidden flex items-center justify-center">
                    <img
                      src={`${actor.image}?v=9`}
                      alt={actor.actor[lang]}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060B14]/85 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#060B14]/80 text-white font-mono text-[9px] font-semibold uppercase tracking-[0.14em]">
                      {actor.badge[lang]}
                    </span>
                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="font-unbounded font-bold text-lg text-white">
                        {actor.actor[lang]}
                      </h3>
                      <div className="font-mono text-[10px] text-sky-300 mt-1">
                        {actor.characterName[lang]} · {actor.role[lang]}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                      {actor.desc[lang]}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 bg-white border-t border-slate-200/70 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[11px] text-[#E61E2A]">{actor.metric}</span>
                  <span className="font-mono text-[10px] text-slate-500 text-right">
                    {actor.metricLabel[lang]}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Supporting Cast & Real JANA MEN Alumni */}
          <div className="mb-16">
            <div className="mb-7 pb-4 border-b border-slate-200">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#2563EB] mb-1">
                {c.ensembleTag}
              </div>
              <h3 className="font-unbounded font-bold text-xl sm:text-2xl text-[#0B172A]">
                {c.ensembleTitle}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
              {ENSEMBLE_CAST_DATA.map((item, idx) => {
                const isWideGroup = item.image.includes('janamen_participants');
                return (
                  <div
                    key={idx}
                    className={`group rounded-2xl bg-slate-900 shadow-md overflow-hidden flex flex-col justify-between transition-all ${
                      isWideGroup ? 'col-span-2 sm:col-span-2 md:col-span-3' : ''
                    }`}
                  >
                    <div
                      className={`${
                        isWideGroup ? 'h-full min-h-[240px]' : 'aspect-[4/5]'
                      } w-full relative overflow-hidden flex items-center justify-center`}
                    >
                      <img
                        src={`${item.image}?v=9`}
                        alt={item.name[lang]}
                        className={`w-full h-full ${
                          isWideGroup ? 'object-cover object-center' : 'object-cover object-top'
                        } group-hover:scale-[1.03] transition-transform duration-700`}
                        loading="eager"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060B14]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3.5 right-3.5">
                        <div className="font-unbounded font-bold text-xs sm:text-sm text-white leading-snug">
                          {item.name[lang]}
                        </div>
                        <div className="font-mono text-[10px] text-sky-300 mt-0.5 leading-tight">
                          {item.role[lang]}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Creative Team */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {KEY_CREW_DATA.map((crew, idx) => (
              <div key={idx} className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={`${crew.photo}?v=9`}
                      alt={crew.name[lang]}
                      className="w-14 h-14 rounded-xl object-cover object-top border border-slate-200 flex-shrink-0 bg-slate-100"
                      loading="eager"
                      decoding="async"
                    />
                    <div>
                      <h4 className="font-unbounded font-bold text-sm text-[#0B172A]">
                        {crew.name[lang]}
                      </h4>
                      <div className="font-mono text-[10px] font-semibold text-[#E61E2A] mt-1 leading-snug">
                        {crew.role[lang]}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {crew.bio[lang]}
                  </p>
                </div>
                {crew.link && !hideWesternSocials && (
                  <div className="mt-4 pt-3 border-t border-slate-200">
                    <a
                      href={crew.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB] hover:text-[#E61E2A]"
                    >
                      {crew.linkLabel}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Expandable Full Official Crew Roll */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 overflow-hidden">
            <button
              type="button"
              onClick={() => {
                soundEngine.playUiTick();
                setShowFullCredits((v) => !v);
              }}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-100 transition-colors"
            >
              <span className="font-mono font-bold text-xs uppercase tracking-[0.14em] text-[#0B172A]">
                {showFullCredits ? c.collapseCredits : c.expandCredits}
              </span>
              {showFullCredits ? (
                <ChevronUp className="w-4 h-4 text-[#E61E2A]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#E61E2A]" />
              )}
            </button>

            <div className={`p-6 border-t border-slate-200 ${showFullCredits ? 'block' : 'hidden md:block'}`}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {FULL_CREDITS_DATA.map((dept, dIdx) => (
                  <div key={dIdx} className="rounded-xl bg-white border border-slate-200 p-5 space-y-2.5">
                    <h5 className="font-mono font-bold text-[10px] uppercase tracking-[0.18em] text-[#2563EB] border-b border-slate-200 pb-2">
                      {dept.department[lang]}
                    </h5>
                    {dept.members.map((m, mIdx) => (
                      <div key={mIdx} className="text-xs border-b border-slate-100 pb-2 last:border-none">
                        <div className="text-slate-500">{m.role[lang]}</div>
                        <div className="font-semibold text-[#0B172A] mt-0.5">{m.name[lang]}</div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SCENE 6 (#sales): B2B BUYERS ROOM & PITCH DECK HUB ==================== */}
      <section
        id="sales"
        data-testid="sales-section"
        className="py-24 sm:py-32 scroll-mt-24 border-t-2 border-[#E61E2A]/70 bg-[#060B14] relative"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 space-y-14">
          {/* Header */}
          <div className="pb-8 hairline-dashed-b">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E61E2A] mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{c.salesTag}</span>
              </div>
              <h2 className="font-unbounded font-bold text-2xl sm:text-4xl text-[#F8FAFC] mb-2">
                {c.salesTitle}
              </h2>
              <p className="text-sm text-[#94A3B8]">{c.salesSub}</p>
            </div>
          </div>

          {/* 1. Technical Passport */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
              {c.specsHeading}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-[#F8FAFC]/10 border border-[#F8FAFC]/10 rounded-2xl overflow-hidden">
              {c.specs.map((sp, i) => (
                <div key={i} className="p-5 bg-[#0A1322]">
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#64748B]">{sp.k}</div>
                  <div
                    className={`font-semibold text-xs sm:text-sm mt-1.5 ${
                      sp.accent ? 'text-[#E61E2A]' : 'text-[#F8FAFC]'
                    }`}
                  >
                    {sp.v}
                  </div>
                  <div className="text-[10px] text-[#94A3B8] mt-1">{sp.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Market Comparables (COMPS) */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
              {c.compsHeading}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#F8FAFC]/10 border border-[#F8FAFC]/10 rounded-2xl overflow-hidden">
              {c.comps.map((cp, idx) => (
                <div key={idx} className="p-6 bg-[#0A1322] space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em]">
                    <span className="text-[#E61E2A] font-bold">{cp.tag}</span>
                    <span className="text-[#F8FAFC]">{cp.metric}</span>
                  </div>
                  <div className="font-unbounded font-bold text-base text-[#F8FAFC]">{cp.title}</div>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{cp.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Post-Production Roadmap */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-4">
              {c.roadmapHeading}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {c.roadmap.map((rm, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border ${
                    rm.active
                      ? 'bg-[#0B1424] border-[#E61E2A]/70'
                      : 'bg-[#0A1322] border-[#F8FAFC]/10'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] mb-3">
                    <span className={rm.active ? 'text-[#E61E2A] font-bold' : 'text-[#94A3B8]'}>
                      {rm.phase}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        rm.active
                          ? 'px-2 py-0.5 rounded-full bg-[#E61E2A] text-[#060B14] text-[9px] font-bold'
                          : 'text-[#38BDF8]'
                      }`}
                    >
                      {rm.active ? (
                        <Clock className="w-2.5 h-2.5" />
                      ) : idx === 0 ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      {rm.badge}
                    </span>
                  </div>
                  <h4 className="font-unbounded font-bold text-sm sm:text-base text-[#F8FAFC] mb-2">
                    {rm.title}
                  </h4>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{rm.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Deal Structure + Flagship Music + Direct Producer Contact Desk */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#0A1322] border border-[#F8FAFC]/10 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                    {c.dealTag}
                  </div>
                  <h3 className="font-unbounded font-bold text-lg text-[#F8FAFC] mb-2.5">
                    {c.dealTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-4">
                    {c.dealBody}
                  </p>
                </div>
                <div className="pt-3.5 hairline-dashed flex flex-wrap gap-2 font-mono text-[10px] text-[#E2E8F0]">
                  {c.dealPills.map((pill, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-full bg-[#111F36] border ${
                        idx === c.dealPills.length - 1
                          ? 'border-[#E61E2A]/45 text-[#E61E2A]'
                          : 'border-[#F8FAFC]/10'
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-[#0B1424] border border-[#38BDF8]/30 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8] mb-2">
                    <Disc className="w-3.5 h-3.5" />
                    <span>{c.musicTag}</span>
                  </div>
                  <h3 className="font-unbounded font-bold text-lg text-[#F8FAFC] mb-2">
                    {c.musicTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mb-4">
                    {c.musicBody}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#060B14] border border-[#38BDF8]/25 text-xs text-[#E2E8F0]">
                  ★ {c.musicHighlight}
                </div>
              </div>
            </div>

            {/* Direct Executive Contact Desk */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-[#0B1424] border border-[#F8FAFC]/16 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E61E2A]">
                  {c.contactLocation}
                </div>
                <h3 className="font-unbounded font-bold text-xl text-[#F8FAFC]">
                  {lang === 'zh'
                    ? '谢尔盖·邦达列夫 (Sergey Bondarev)'
                    : lang === 'ru' || lang === 'kk'
                    ? 'Сергей Бондарев'
                    : 'Sergey Bondarev'}
                </h3>
                <div className="text-xs text-[#94A3B8]">{c.contactRole}</div>

                {/* Corporate Email + 1-Click Copy */}
                <div className="p-3.5 rounded-xl bg-[#060B14] border border-[#F8FAFC]/12 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#E61E2A] flex-shrink-0" />
                    <div className="truncate">
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="font-mono font-semibold text-xs sm:text-sm text-[#F8FAFC] hover:text-[#E61E2A] truncate block"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                      <div className="text-[10px] text-[#64748B]">{CONTACT_CONFIG.altEmail}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 rounded-full bg-[#111F36] hover:bg-[#F8FAFC] text-[#F8FAFC] hover:text-[#060B14] text-[10px] font-mono font-semibold transition-colors flex items-center gap-1 flex-shrink-0"
                  >
                    {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedEmail ? c.contactCopied : c.contactCopy}</span>
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="p-3.5 rounded-xl bg-[#060B14] border border-[#F8FAFC]/12 hover:border-[#38BDF8]/60 flex items-center gap-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] flex-shrink-0" />
                  <div>
                    <div className="font-mono font-semibold text-xs sm:text-sm text-[#F8FAFC]">
                      {CONTACT_CONFIG.phone}
                    </div>
                    <div className="text-[10px] text-[#64748B]">
                      {lang === 'zh' ? '直联手机 / 微信同号 (WeChat)' : c.contactWechatNote}
                    </div>
                  </div>
                </a>

                {/* Direct WeChat Channel (+7 776 800 6262) for Chinese buyers */}
                {hideWesternSocials && (
                  <div
                    data-testid="wechat-contact-card"
                    className="p-3.5 rounded-xl bg-[#071F14] border border-[#07C160]/45 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageCircle className="w-4 h-4 text-[#07C160] flex-shrink-0" />
                      <div className="truncate">
                        <div className="font-mono font-bold text-xs sm:text-sm text-[#F8FAFC]">
                          WeChat / 微信: {CONTACT_CONFIG.phone}
                        </div>
                        <div className="text-[10px] text-[#86EFAC]">
                          复制微信号直接联系制片人 (谢尔盖)
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyWechat}
                      data-testid="copy-wechat-btn"
                      className="px-3 py-1.5 rounded-full bg-[#07C160] hover:bg-white text-[#060B14] text-[10px] font-mono font-bold transition-colors flex items-center gap-1 flex-shrink-0"
                    >
                      {copiedWechat ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedWechat ? c.contactCopied : '复制微信'}</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 hairline-dashed flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#64748B]">
                <span>{c.contactDomainLabel}</span>
                <span className="text-[#38BDF8]">{c.contactChainLabel}</span>
              </div>
            </div>
          </div>

          {/* 5. Official Pitch Deck Slide Preview Gallery */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0A1322] border border-[#F8FAFC]/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 hairline-dashed-b">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E61E2A]">
                  {c.deckGalleryTag}
                </div>
                <h3 className="font-unbounded font-bold text-lg sm:text-2xl text-[#F8FAFC] mt-1">
                  {c.deckGalleryTitle}
                </h3>
              </div>
              {showRussianDeck && (
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={CONTACT_CONFIG.ruDeckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="ru-deck-link"
                    className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8] hover:text-white transition-colors"
                  >
                    {c.deckSecondaryBtn} ↗
                  </a>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 9, 11].map((sNum) => (
                <a
                  key={`cn-${sNum}`}
                  href={CONTACT_CONFIG.pitchDeckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl overflow-hidden border border-[#F8FAFC]/10 hover:border-[#E61E2A]/70 bg-[#0B1424] transition-all"
                >
                  <img
                    src={`./slides/thumb_cn_slide_${String(sNum).padStart(2, '0')}.webp?v=8`}
                    alt={`${c.deckSlideLabel} ${sNum}`}
                    width={640}
                    height={360}
                    className="w-full aspect-video object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="px-3 py-2 font-mono text-[10px] text-[#94A3B8] flex justify-between">
                    <span>
                      {lang === 'zh'
                        ? `第 ${String(sNum).padStart(2, '0')} 页`
                        : `${c.deckSlideLabel} ${String(sNum).padStart(2, '0')}`}
                    </span>
                    <span className="text-[#E61E2A]">PDF ↗</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN FOOTER */}
      <footer className="pt-12 pb-20 hairline-dashed bg-[#040810] text-center">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 space-y-4">
          <div className="flex items-center justify-center gap-4">
            {lang === 'ru' ? (
              <img
                src="./brand/ne_lishnie_logo_header.webp"
                alt="НЕ ЛИШНИЕ"
                width={1226}
                height={388}
                className="h-7 w-auto object-contain select-none"
              />
            ) : (
              <span className="font-unbounded font-black text-sm tracking-[0.14em] uppercase text-[#F8FAFC]">
                {c.filmTitle}
              </span>
            )}
            <span className="text-white/25">×</span>
            <JanaMenLogo size="sm" />
          </div>
          <p className="text-xs text-[#64748B] max-w-2xl mx-auto">{c.footerRights}</p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-[11px] text-[#94A3B8] pt-2">
            <a href={`mailto:${CONTACT_CONFIG.email}`} className="hover:text-[#E61E2A] transition-colors">
              {CONTACT_CONFIG.email}
            </a>
            <a href={CONTACT_CONFIG.phoneHref} className="hover:text-[#F8FAFC] transition-colors">
              {CONTACT_CONFIG.phone}
            </a>
          </div>
        </div>
      </footer>

      {/* WORKING CUSTOM HTML5 PROMO PLAYER MODAL (ZERO YOUTUBE/VIMEO) */}
      <PromoPlayerModal
        isOpen={isPromoModalOpen}
        onClose={() => setIsPromoModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
