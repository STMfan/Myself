export type Locale = 'zh' | 'en';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface SkillRow {
  id: string;
  name: string;
  note: BilingualText;
  tags: string[];
}

export interface GameEntry {
  id: string;
  name: BilingualText;
  accountText: BilingualText;
  copyValue?: string;
  copyNote?: BilingualText;
  url: string;
  image: string;
  objectPosition?: string;
}

export interface CharacterEntry {
  id: string;
  zhName: string;
  enName: string;
  game: BilingualText;
  image: string;
  objectPosition: string;
  isCutout?: boolean;
}

export const ASSETS = {
  githubAvatar: 'https://github.com/STMfan.png?size=320',
  maibotArtwork: 'https://raw.githubusercontent.com/Mai-with-u/.github/main/profile/assets/maimai2.png',
  playlistCover:
    'https://i1.hdslb.com/bfs/archive/5c8ee48913bdb5b994901950ab9047ae170af189.jpg@672w_378h_1c.webp',
  heroHorizon: '/art/sublunary-horizon.jpg',
  serverMonolith: '/art/server-monolith.jpg',
  astrolabeDark: '/art/astrolabe-emblem.jpg',
  astrolabeLight: '/art/astrolabe-silver.jpg',
  syzygyFinale: '/art/syzygy-finale.jpg',
} as const;

export const LINKS = {
  github: 'https://github.com/STMfan',
  bilibili: 'https://space.bilibili.com/625979245',
  email: 'stmfanofficial@gmail.com',
  mailto: 'mailto:stmfanofficial@gmail.com',
  qq: '3626599388',
  playlist: 'https://space.bilibili.com/625979245/favlist?fid=4151524245',
  maibotDocs: 'https://docs.mai-mai.org/',
} as const;

export const CHAPTERS = [
  { id: 'ch-hero', label: { zh: '序', en: 'Intro' } },
  { id: 'ch-about', label: { zh: '关于', en: 'About' } },
  { id: 'ch-work', label: { zh: '委托', en: 'Work' } },
  { id: 'ch-games', label: { zh: '游戏', en: 'Games' } },
  { id: 'ch-characters', label: { zh: '角色', en: 'Favorites' } },
  { id: 'ch-music', label: { zh: '歌单', en: 'Music' } },
  { id: 'ch-contact', label: { zh: '联系', en: 'Contact' } },
] as const;

export const COPY = {
  handle: 'STMfan',
  slogan: {
    zh: '探月下，尘世万象',
    en: 'To Decipher the Sublunary Sphere',
  },
  heroMeta: {
    zh: 'STMfan · 男 · 在校学生 · 个人开发者',
    en: 'STMfan · Male · Student · Independent Developer',
  },
  heroCtaPrimary: { zh: '往下浏览', en: 'Explore' },
  heroCtaContact: { zh: '委托与联系', en: 'Get in Touch' },
  about: {
    heading: { zh: '关于我', en: 'About' },
    bio: {
      zh: '男 / Male。在校学生、个人开发者，暂无职业。主力做 Python / FastAPI 后端与 Debian 多机运维，日常写全栈 Vibe Coding，也爱打音游和动作游戏。',
      en: 'Male. Student and independent developer, currently unattached. Focused on Python/FastAPI backends, multi-server Debian ops, and full-stack Vibe Coding — with rhythm and action games on the side.',
    },
    facts: [
      { label: { zh: '网名', en: 'Handle' }, value: { zh: 'STMfan', en: 'STMfan' } },
      { label: { zh: '性别', en: 'Gender' }, value: { zh: '男 / Male', en: 'Male' } },
      { label: { zh: '身份', en: 'Status' }, value: { zh: '在校学生 · 个人开发者 · 暂无职业', en: 'Student · Indie Dev · Free Agent' } },
    ],
    skillsHeading: { zh: '技术栈', en: 'Craft' },
  },
  work: {
    heading: { zh: '委托与开源', en: 'Commissions & Open Source' },
    paidTitle: { zh: '有偿委托（偏小型）', en: 'Paid Commissions (Small-Scale)' },
    paidItems: [
      { zh: '后端开发（Python / FastAPI）', en: 'Backend Development (Python / FastAPI)' },
      { zh: '长期服务器运维（Debian 部署与维护）', en: 'Long-Term Server Operations (Debian)' },
      { zh: '全栈 Vibe Coding 与 Prompt Engineering', en: 'Full-Stack Vibe Coding & Prompt Engineering' },
    ],
    paidNote: { zh: '具体需求与细节欢迎通过底部联系方式咨询。', en: 'Reach out via any contact channel below to discuss scope.' },
    paidAction: { zh: '联系咨询', en: 'Inquire' },
    ossTitle: { zh: '开源协作', en: 'Open Source' },
    ossNote: { zh: '会对感兴趣的开源项目无偿提供帮助。', en: 'Happy to contribute pro bono to open-source projects I find compelling.' },
    maibotRole: { zh: '曾为 MaiBot 的文档及社区作出贡献', en: 'Contributed to MaiBot documentation & community' },
    maibotCta: { zh: '查看 MaiBot 文档', en: 'MaiBot Docs' },
  },
  games: {
    heading: { zh: '常玩游戏', en: 'Games' },
    copyBtn: { zh: '复制', en: 'Copy' },
    portalBtn: { zh: '官网', en: 'Site' },
  },
  characters: {
    heading: { zh: '喜爱角色', en: 'Favorite Characters' },
    hint: { zh: '点击或悬停展开立绘', en: 'Hover or tap to expand' },
  },
  music: {
    heading: { zh: '歌单与留白', en: 'Playlist & Archive' },
    playlistTitle: { zh: 'Bilibili 收藏歌单', en: 'Bilibili Playlist' },
    playlistCta: { zh: '去听歌', en: 'Listen on Bilibili' },
    projectsTitle: { zh: '开源项目', en: 'Open-Source Projects' },
    articlesTitle: { zh: '文章', en: 'Articles' },
    placeholder: { zh: '待补充', en: 'Coming soon' },
  },
  contact: {
    heading: { zh: '找到我', en: 'Contact' },
    copy: { zh: '复制', en: 'Copy' },
    open: { zh: '访问', en: 'Open' },
    backTop: { zh: '回到顶部', en: 'Back to top' },
  },
} as const;

export const SKILL_ROWS: SkillRow[] = [
  {
    id: 'fastapi',
    name: 'Python / FastAPI',
    note: { zh: '后端架构与接口搭建，具备丰富实战经验', en: 'Extensive hands-on experience building async APIs & backends' },
    tags: ['Python', 'FastAPI', 'AsyncIO'],
  },
  {
    id: 'debian',
    name: 'Debian & Server Ops',
    note: { zh: '熟悉 Debian，拥有多台私人服务器，丰富部署与维护实操', en: 'Multiple private Debian servers — deployment, maintenance & ops' },
    tags: ['Debian', 'Linux', 'Deployment', 'Maintenance'],
  },
  {
    id: 'vibe',
    name: 'Full-Stack Vibe Coding',
    note: { zh: '擅长全栈 Vibe Coding，熟悉 Prompt Engineering', en: 'Full-stack Vibe Coding & structured Prompt Engineering' },
    tags: ['Vibe Coding', 'Prompt Engineering', 'Full-Stack'],
  },
  {
    id: 'flutter',
    name: 'Dart / Flutter',
    note: { zh: '曾短暂学习，了解跨端基础', en: 'Briefly studied cross-platform fundamentals' },
    tags: ['Dart', 'Flutter'],
  },
];

export const GAMES: GameEntry[] = [
  {
    id: 'genshin',
    name: { zh: '原神', en: 'Genshin Impact' },
    accountText: { zh: 'UID 279459622', en: 'UID 279459622' },
    copyValue: '279459622',
    url: 'https://genshin.hoyoverse.com/en/home',
    image: '/media/game-genshin.webp',
    objectPosition: 'center 35%',
  },
  {
    id: 'zzz',
    name: { zh: '绝区零', en: 'Zenless Zone Zero' },
    accountText: { zh: 'UID 14846660', en: 'UID 14846660' },
    copyValue: '14846660',
    url: 'https://zzz.hoyoverse.com/',
    image: '/media/game-zzz.webp',
    objectPosition: 'center 25%',
  },
  {
    id: 'minecraft',
    name: { zh: 'Minecraft', en: 'Minecraft' },
    accountText: { zh: '微软正版 · ID: STM__fan', en: 'Microsoft · ID: STM__fan' },
    copyValue: 'STM__fan',
    copyNote: { zh: '两个下划线', en: 'two underscores' },
    url: 'https://www.minecraft.net/',
    image: '/media/game-minecraft.jpg',
    objectPosition: 'center 45%',
  },
  {
    id: 'delta-force',
    name: { zh: '三角洲行动', en: 'Delta Force' },
    accountText: { zh: '账号未提供', en: 'Account unlisted' },
    url: 'https://df.qq.com/',
    image: '/media/game-deltaforce.jpg',
    objectPosition: 'center 20%',
  },
  {
    id: 'phigros',
    name: { zh: 'Phigros', en: 'Phigros' },
    accountText: { zh: '账号未提供', en: 'Account unlisted' },
    url: 'https://zh.moegirl.org.cn/Phigros',
    image: '/media/game-phigros.webp',
    objectPosition: 'center center',
  },
];

export const CHARACTERS: CharacterEntry[] = [
  {
    id: 'wriothesley',
    zhName: '莱欧斯利',
    enName: 'Wriothesley',
    game: { zh: '原神', en: 'Genshin Impact' },
    image: '/media/char-wriothesley.webp',
    objectPosition: '50% 18%',
  },
  {
    id: 'varka',
    zhName: '法尔伽',
    enName: 'Varka',
    game: { zh: '原神', en: 'Genshin Impact' },
    image: '/media/char-varka.webp',
    objectPosition: '50% 16%',
  },
  {
    id: 'von-lycaon',
    zhName: '莱卡恩',
    enName: 'Von Lycaon',
    game: { zh: '绝区零', en: 'Zenless Zone Zero' },
    image: '/media/char-lycaon.webp',
    objectPosition: '50% 12%',
    isCutout: true,
  },
  {
    id: 'vyron',
    zhName: '威龙',
    enName: 'Vyron',
    game: { zh: '三角洲行动', en: 'Delta Force' },
    image: '/media/char-vyron.jpg',
    objectPosition: '50% 18%',
  },
  {
    id: 'gizmo',
    zhName: '比特',
    enName: 'Gizmo',
    game: { zh: '三角洲行动', en: 'Delta Force' },
    image: '/media/char-gizmo.jpg',
    objectPosition: '50% 16%',
  },
];
