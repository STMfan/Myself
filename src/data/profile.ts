export type Locale = 'zh' | 'en';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface GameEntry {
  id: string;
  name: BilingualText;
  genre: BilingualText;
  accountLabel: BilingualText;
  accountValue?: string;
  copyValue?: string;
  accountNote?: BilingualText;
  url: string;
  accent: string;
  code: string;
  bpmOrMeta: string;
}

export interface CharacterEntry {
  id: string;
  zhName: string;
  enName: string;
  source: BilingualText;
  archetype: BilingualText;
  epithet: BilingualText;
  accent: string;
  glyph: string;
}

export interface SkillDomain {
  id: string;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  level: BilingualText;
  depth: number;
  summary: BilingualText;
  stack: string[];
  telemetry: string;
}

export interface CommissionTrack {
  id: string;
  code: string;
  title: BilingualText;
  scope: BilingualText;
  description: BilingualText;
  deliverables: BilingualText[];
}

export const ASSETS = {
  githubAvatar: 'https://github.com/STMfan.png?size=320',
  maibotArtwork: 'https://raw.githubusercontent.com/Mai-with-u/.github/main/profile/assets/maimai2.png',
  playlistCover:
    'https://i1.hdslb.com/bfs/archive/5c8ee48913bdb5b994901950ab9047ae170af189.jpg@672w_378h_1c.webp',
  heroHorizon: '/art/sublunary-horizon.jpg',
  serverMonolith: '/art/server-monolith.jpg',
  ludographyMotif: '/art/ludography-motif.jpg',
  astrolabeDark: '/art/astrolabe-emblem.jpg',
  astrolabeLight: '/art/astrolabe-parchment.jpg',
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

export const ACTS = [
  { id: 'act-hero', roman: 'I', label: { zh: '序幕 · 月下', en: 'PROLOGUE · SUBLUNARY' }, coord: '00°00′N' },
  { id: 'act-identity', roman: 'II', label: { zh: '观测者档案', en: 'OBSERVER DOSSIER' }, coord: '14°28′N' },
  { id: 'act-craft', roman: 'III', label: { zh: '构筑与运维', en: 'CRAFT & INFRA' }, coord: '31°14′N' },
  { id: 'act-collab', roman: 'IV', label: { zh: '委托与开源', en: 'COMMISSIONS & OSS' }, coord: '49°06′N' },
  { id: 'act-ludography', roman: 'V', label: { zh: '游历与人物志', en: 'LUDOGRAPHY & CAST' }, coord: '66°33′N' },
  { id: 'act-archive', roman: 'VI', label: { zh: '声波与星档', en: 'FREQUENCY & VAULT' }, coord: '81°42′N' },
  { id: 'act-transmission', roman: 'VII', label: { zh: '朔望联络', en: 'SYZYGY SIGNAL' }, coord: '90°00′N' },
] as const;

export const PROFILE_COPY = {
  handle: 'STMfan',
  slogan: {
    zh: '探月下，尘世万象',
    en: 'To Decipher the Sublunary Sphere',
  },
  heroLead: {
    zh: '在代码、终端与昼夜交替的缝隙之间，记录一名在校学生与个人开发者对技术秩序与人间烟火的双重观测。',
    en: 'Between terminal light and lunar quietude — a field observatory of a student & independent developer charting backend architecture, Debian fleets, and interactive worlds.',
  },
  heroScrollHint: {
    zh: '向下滑动 · 启动单镜观测',
    en: 'SCROLL TO INITIATE SINGLE-TAKE DESCENT',
  },
  heroStats: [
    {
      label: { zh: '观测身份', en: 'DESIGNATION' },
      value: { zh: '在校学生 / 个人开发者', en: 'Student / Indie Dev' },
    },
    {
      label: { zh: '核心领域', en: 'PRIMARY ORBIT' },
      value: { zh: 'FastAPI · Debian · Vibe Coding', en: 'FastAPI · Debian · Vibe Coding' },
    },
    {
      label: { zh: '委托状态', en: 'COMMISSION SIGNAL' },
      value: { zh: '小型有偿委托开放中', en: 'Open for Select Commissions' },
    },
  ],
  identity: {
    eyebrow: { zh: 'ACT II // 观测者档案', en: 'ACT II // OBSERVER DOSSIER' },
    title: { zh: '冷静拆解系统，热忱体会万象。', en: 'Rigorous in systems. Curious in everything beneath the moon.' },
    bioPrimary: {
      zh: '我是 STMfan，一名男性在校学生与个人开发者，目前暂无全职职业，正以独立身份持续探索后端工程、Linux 服务器运维与 AI 协同开发。',
      en: 'I am STMfan — a male student and independent developer currently unattached to a formal occupation, devoting my cycles to backend architecture, Debian server craftsmanship, and AI-augmented full-stack building.',
    },
    bioSecondary: {
      zh: '比起宏大而浮泛的口号，我更偏爱把一件事做到干净、稳定且有质感：无论是毫秒级响应的 FastAPI 服务、悄然运转的多台 Debian 私人节点，还是在音游判定线与开放世界之间捕捉的片刻悸动。',
      en: 'Rather than chasing hollow spectacle, I care about clarity, uptime, and craft — whether tuning an asynchronous FastAPI service, tending a fleet of private Debian nodes, or tracing precision rhythms across virtual worlds.',
    },
    metaRows: [
      { key: { zh: '网名 / Handle', en: 'Handle' }, val: { zh: 'STMfan', en: 'STMfan' } },
      { key: { zh: '性别 / Gender', en: 'Gender' }, val: { zh: '男 / Male', en: 'Male / 男' } },
      { key: { zh: '当前身份 / Status', en: 'Current Status' }, val: { zh: '在校学生 · 个人开发者 · 暂无职业', en: 'Student · Independent Developer · Free Agent' } },
      { key: { zh: '信条 / Motto', en: 'Motto' }, val: { zh: '探月下，尘世万象', en: 'To Decipher the Sublunary Sphere' } },
    ],
    quote: {
      zh: '“亚里士多德称月球轨道之内为月下界——变动不居，亦因此生机勃勃。写代码亦如是：以精确之器，映照鲜活尘世。”',
      en: '“In classical cosmology, the sublunary sphere is where everything transforms and lives. Engineering is my astrolabe for reading that living world.”',
    },
  },
  craft: {
    eyebrow: { zh: 'ACT III // 构筑与基础设施', en: 'ACT III // ENGINEERING & INFRASTRUCTURE' },
    title: { zh: '以服务端为骨，以提示词为翼。', en: 'Backend backbone. Linux discipline. AI-native velocity.' },
    subtitle: {
      zh: '从 Python / FastAPI 的接口脉络，到亲手维护的多台 Debian 私人服务器，再到全栈 Vibe Coding 的敏捷闭环。',
      en: 'Spanning high-throughput Python/FastAPI architectures, hands-on multi-node Debian operations, and fluid full-stack Vibe Coding workflows.',
    },
    plateCaption: {
      zh: 'DEBIAN FLEET // 私有服务器拓扑与异步脉络',
      en: 'DEBIAN FLEET // PRIVATE MULTI-NODE TOPOLOGY & ASYNC PIPELINES',
    },
  },
  collaborations: {
    eyebrow: { zh: 'ACT IV // 委托与开源协作', en: 'ACT IV // COMMISSIONS & OPEN SOURCE' },
    title: { zh: '承接精悍委托，亦向开源致意。', en: 'Focused commissions for builders. Open hands for open source.' },
    paidBadge: { zh: '有偿承接 · 偏小型项目', en: 'PAID · SMALL-SCALE COMMISSIONS' },
    paidSummary: {
      zh: '目前正在有偿接取偏小型的技术委托，涵盖后端开发、长期服务器运维与全栈 Vibe Coding。需求细节与报价请直接通过页面底部的联系方式咨询。',
      en: 'Currently accepting focused, small-scale paid commissions across backend engineering, long-term server operations, and full-stack Vibe Coding. Reach out via any contact channel below to discuss scope.',
    },
    paidCta: { zh: '前往联络方式咨询', en: 'Inquire via Contact Channels' },
    ossBadge: { zh: '开源精神 · 无偿协助', en: 'OPEN SOURCE · PRO BONO' },
    ossTitle: { zh: '为感兴趣的开源项目提供无偿帮助', en: 'Unpaid contributions to projects that spark curiosity' },
    ossDesc: {
      zh: '若某个开源项目方向契合、理念有趣，我很乐意无偿投入精力参与文档打磨、社区协作或工程协助。',
      en: 'Whenever an open-source project aligns with my curiosity and engineering taste, I gladly contribute pro bono across documentation, community care, and code.',
    },
    maibotLabel: { zh: '已记录协作 // FEATURED CONTRIBUTION', en: 'RECORDED CONTRIBUTION // MAIBOT' },
    maibotTitle: { zh: 'MaiBot 文档与社区贡献者', en: 'MaiBot Documentation & Community Contributor' },
    maibotDesc: {
      zh: '曾深度参与 MaiBot 项目的文档建设与社区支持，协助梳理使用链路与开发资料，让更多开发者能够平滑上手。',
      en: 'Contributed to MaiBot’s official documentation and community ecosystem — refining technical guides and helping newcomers navigate the project smoothly.',
    },
    maibotLinkLabel: { zh: '查阅 MaiBot 文档', en: 'Explore MaiBot Docs' },
  },
  ludography: {
    eyebrow: { zh: 'ACT V // 游历与人物志', en: 'ACT V // LUDOGRAPHY & CHARACTER ARCANA' },
    title: { zh: '在判定线、战术沙盘与提瓦特之间。', en: 'Across rhythm judgment lines, tactical zones, and distant realms.' },
    subtitle: {
      zh: '工作终端之外的另一面宇宙——五款常驻游戏记录，以及五位在叙事与气场上令人难以忘怀的角色。',
      en: 'Beyond the terminal — five worlds I routinely inhabit, paired with five characters whose poise, grit, and design linger long after logging off.',
    },
    gamesHeading: { zh: '常玩游戏观测表', en: 'ACTIVE WORLDS TELEMETRY' },
    charsHeading: { zh: '喜爱角色星图', en: 'FAVORITE CHARACTERS CONSTELLATION' },
    charsNote: {
      zh: '悬停或点击角色铭牌以切换星图聚焦',
      en: 'Hover or select a crest to inspect orbital resonance',
    },
    copyIdHint: { zh: '点击复制', en: 'Click to copy' },
    openSiteHint: { zh: '访问官网', en: 'Visit Portal' },
  },
  archive: {
    eyebrow: { zh: 'ACT VI // 声波与待启星档', en: 'ACT VI // ACOUSTIC FREQUENCY & OBSERVATORY VAULT' },
    title: { zh: '写代码时的配乐，与尚待落笔的星图。', en: 'The soundtrack behind the cursor, and vaults awaiting their first entries.' },
    playlistTag: { zh: 'BILIBILI 收藏歌单 // AUDIO FREQUENCY', en: 'BILIBILI PLAYLIST // AUDIO FREQUENCY' },
    playlistTitle: { zh: 'STMfan 的私人高频歌单', en: 'STMfan’s Curated Listening Orbit' },
    playlistDesc: {
      zh: '深夜调试服务器、构建接口与沉浸式 Vibe Coding 时的声景伴侣。点击直达 Bilibili 收藏夹收听完整曲目。',
      en: 'The sonic backdrop for midnight Debian maintenance, API architecture, and deep Vibe Coding sessions. Open on Bilibili for the full rotation.',
    },
    playlistCta: { zh: '前往 Bilibili 歌单', en: 'Open Bilibili Playlist' },
    vaultTag: { zh: 'OBSERVATORY VAULT // 留空占位', en: 'OBSERVATORY VAULT // RESERVED SLOTS' },
    vaultProjectsTitle: { zh: '开源项目陈列室', en: 'Open-Source Projects' },
    vaultProjectsStatus: { zh: '待补充 · 坐标校准中', en: 'PENDING TRANSMISSION · SLOT RESERVED' },
    vaultProjectsDesc: {
      zh: '此展位已为即将整理的代表性开源作品预留。敬请期待后续更新与代码仓库接入。',
      en: 'This orbital bay is reserved for curated open-source repositories. Coordinates will lock in as flagship releases are cataloged.',
    },
    vaultArticlesTitle: { zh: '技术文章与手记', en: 'Technical Essays & Field Notes' },
    vaultArticlesStatus: { zh: '待补充 · 手稿归档中', en: 'PENDING TRANSMISSION · SLOT RESERVED' },
    vaultArticlesDesc: {
      zh: '用于承载关于 FastAPI 实践、Debian 运维心得与 Prompt Engineering 洞察的深度长文。当前留空占位。',
      en: 'Reserved for long-form essays on FastAPI systems, Debian operations, and Prompt Engineering notes. Currently intentionally left open.',
    },
  },
  transmission: {
    eyebrow: { zh: 'ACT VII // 朔望联络信标', en: 'ACT VII // SYZYGY TRANSMISSION BEACON' },
    title: { zh: '若要同行、委托或畅谈，随时发来信号。', en: 'For commissions, open source, or late-night talk — send a signal.' },
    subtitle: {
      zh: '无论是小型后端与运维委托、开源项目交流，还是游戏联机扩列，都欢迎通过以下任意频段与我取得联系。',
      en: 'Whether inquiring about a compact commission, collaborating on open source, or adding a co-op UID, every channel below reaches me directly.',
    },
    copyLabel: { zh: '复制', en: 'Copy' },
    openLabel: { zh: '直达', en: 'Open' },
    backToTop: { zh: '重返序幕 · 00°N', en: 'Return to Prologue · 00°N' },
    colophon: {
      zh: '探月下，尘世万象 · STMfan 个人主页 v3 · 以光影与代码手制',
      en: 'To Decipher the Sublunary Sphere · STMfan Personal Observatory v3 · Handcrafted in code & light',
    },
  },
} as const;

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'backend',
    code: 'SYS-01',
    title: { zh: 'Python / FastAPI 后端架构', en: 'Python / FastAPI Backend Architecture' },
    subtitle: { zh: '主力工程栈 · 丰富实战经验', en: 'Primary Craft · Battle-Tested Experience' },
    level: { zh: '核心专长', en: 'CORE MASTERY' },
    depth: 94,
    summary: {
      zh: '在 Python 与 FastAPI 后端搭建上拥有丰富经验，注重清晰的数据契约、异步并发性能、可维护的模块化结构以及顺滑的接口文档体系。',
      en: 'Extensive hands-on experience designing Python & FastAPI backends — focused on clean Pydantic schemas, async throughput, modular service layers, and dependable API ergonomics.',
    },
    stack: ['Python 3', 'FastAPI', 'AsyncIO', 'Pydantic', 'RESTful API', 'SQL / Cache'],
    telemetry: 'ASGI // LOW-LATENCY PIPELINE',
  },
  {
    id: 'debian',
    code: 'OPS-02',
    title: { zh: 'Debian 运维与多机部署', en: 'Debian Linux & Multi-Server Operations' },
    subtitle: { zh: '多台私人服务器 · 全周期实操', en: 'Private Fleet Owner · Full-Lifecycle Ops' },
    level: { zh: '深度实操', en: 'PRODUCTION OPS' },
    depth: 91,
    summary: {
      zh: '熟悉 Debian 系统生态，个人拥有并长期管理多台私人服务器，积累了丰富的服务部署、反代调优、安全加固、日常巡检与故障排查实操经验。',
      en: 'Deeply comfortable in Debian environments, owning and operating multiple private servers with practical experience in deployments, reverse proxies, hardening, monitoring, and long-term upkeep.',
    },
    stack: ['Debian GNU/Linux', 'systemd', 'Nginx / Caddy', 'Docker', 'SSH Hardening', 'CI/CD'],
    telemetry: 'UPTIME // MULTI-NODE FLEET',
  },
  {
    id: 'vibe',
    code: 'SYN-03',
    title: { zh: '全栈 Vibe Coding & Prompt Engineering', en: 'Full-Stack Vibe Coding & Prompt Engineering' },
    subtitle: { zh: '人机协同 · 极速端到端交付', en: 'AI-Native Synthesis · End-to-End Delivery' },
    level: { zh: '高维协同', en: 'HIGH VELOCITY' },
    depth: 93,
    summary: {
      zh: '擅长全栈 Vibe Coding 与系统化 Prompt Engineering，能将模糊构想拆解为精确上下文约束，驱动前沿模型高效完成从原型到上线的全链路落地。',
      en: 'Adept at full-stack Vibe Coding and structured Prompt Engineering — translating raw product ideas into sharp architectural constraints and shipping cohesive end-to-end applications rapidly.',
    },
    stack: ['Prompt Engineering', 'Context Architecture', 'Full-Stack Prototyping', 'AI Workflows', 'Agentic Iteration'],
    telemetry: 'CONTEXT // PRECISION SYNTHESIS',
  },
  {
    id: 'flutter',
    code: 'EXP-04',
    title: { zh: 'Dart / Flutter 跨端涉猎', en: 'Dart / Flutter Exploration' },
    subtitle: { zh: '曾短暂学习 · 拓宽客户端视野', en: 'Brief Exploration · Cross-Platform Perspective' },
    level: { zh: '涉猎拓展', en: 'EXPLORED' },
    depth: 42,
    summary: {
      zh: '曾短暂学习 Dart 与 Flutter，对声明式 Widget 树构建、状态管理与跨平台 UI 渲染管线建立了直观认识。',
      en: 'Briefly studied Dart and Flutter, gaining practical familiarity with declarative widget composition, reactive state, and cross-platform UI rendering concepts.',
    },
    stack: ['Dart', 'Flutter', 'Declarative UI', 'Cross-Platform'],
    telemetry: 'ARCHIVE // CLIENT EXPLORATION',
  },
];

export const COMMISSION_TRACKS: CommissionTrack[] = [
  {
    id: 'comm-backend',
    code: '01',
    title: { zh: '小型后端开发', en: 'Compact Backend Development' },
    scope: { zh: 'Python / FastAPI · 轻量业务与工具 API', en: 'Python / FastAPI · Focused Services & APIs' },
    description: {
      zh: '面向中小型需求的干净后端搭建：业务接口、机器人/自动化后端、数据聚合与鉴权服务，代码整洁易于接手。',
      en: 'Clean, maintainable backend services tailored to small-scale projects: REST APIs, bot/automation backends, integrations, and structured persistence.',
    },
    deliverables: [
      { zh: '规范接口设计与 OpenAPI 文档', en: 'Clean API design & OpenAPI docs' },
      { zh: '容器化或 systemd 一键交付', en: 'Containerized or systemd deployment ready' },
    ],
  },
  {
    id: 'comm-ops',
    code: '02',
    title: { zh: '长期服务器运维', en: 'Long-Term Server Operations' },
    scope: { zh: 'Debian 节点托管 · 稳定巡检与排障', en: 'Debian Fleet Care · Deployment & Upkeep' },
    description: {
      zh: '基于多机 Debian 实战经验，提供环境初始化、服务上线、域名与 TLS 配置、备份策略及长期稳定运维支持。',
      en: 'Grounded in multi-server Debian practice: provisioning, reverse proxy & TLS setup, backup routines, monitoring, and steady ongoing maintenance.',
    },
    deliverables: [
      { zh: '安全基线与反向代理配置', en: 'Security baseline & reverse proxy tuning' },
      { zh: '长期跟进维护与异常响应', en: 'Ongoing upkeep & incident troubleshooting' },
    ],
  },
  {
    id: 'comm-vibe',
    code: '03',
    title: { zh: '全栈 Vibe Coding', en: 'Full-Stack Vibe Coding' },
    scope: { zh: '从灵感到可运行网页 / 工具的敏捷实现', en: 'Rapid Concept-to-Live Web & Tool Builds' },
    description: {
      zh: '借助工程化 Prompt Engineering 与全栈协作，快速将小型创意落地为精致、可用的 Web 应用或内部效率工具。',
      en: 'Combining engineering judgment with AI-native full-stack execution to turn compact ideas into polished, live web apps or custom tools fast.',
    },
    deliverables: [
      { zh: '快速原型验证与迭代打磨', en: 'Fast prototyping & iterative polish' },
      { zh: '前后端联调与线上部署上线', en: 'Full-stack integration & live launch' },
    ],
  },
];

export const GAMES: GameEntry[] = [
  {
    id: 'phigros',
    name: { zh: 'Phigros', en: 'Phigros' },
    genre: { zh: '无轨下落式音游', en: 'Non-Commercial Rhythm' },
    accountLabel: { zh: '账号信息', en: 'Account' },
    accountNote: { zh: '未提供', en: 'Not Provided' },
    url: 'https://zh.moegirl.org.cn/Phigros',
    accent: '#67D5E8',
    code: 'RHY-01',
    bpmOrMeta: 'JUDGMENT LINE // DYNAMIC',
  },
  {
    id: 'delta-force',
    name: { zh: '三角洲行动', en: 'Delta Force' },
    genre: { zh: '战术射击 · 摸金撤离', en: 'Tactical FPS / Extraction' },
    accountLabel: { zh: '账号信息', en: 'Account' },
    accountNote: { zh: '未提供', en: 'Not Provided' },
    url: 'https://df.qq.com/',
    accent: '#78D694',
    code: 'TAC-02',
    bpmOrMeta: 'SECTOR // EXTRACTION OPS',
  },
  {
    id: 'genshin',
    name: { zh: '原神', en: 'Genshin Impact' },
    genre: { zh: '开放世界动作 RPG', en: 'Open-World Action RPG' },
    accountLabel: { zh: 'UID', en: 'UID' },
    accountValue: '279459622',
    copyValue: '279459622',
    url: 'https://genshin.hoyoverse.com/en/home',
    accent: '#D8B26E',
    code: 'TEY-03',
    bpmOrMeta: 'CN SERVER // UID LINKED',
  },
  {
    id: 'zzz',
    name: { zh: '绝区零', en: 'Zenless Zone Zero' },
    genre: { zh: '都市奇幻动作 ARPG', en: 'Urban Fantasy Action RPG' },
    accountLabel: { zh: 'UID', en: 'UID' },
    accountValue: '14846660',
    copyValue: '14846660',
    url: 'https://zzz.hoyoverse.com/',
    accent: '#E97C59',
    code: 'ERU-04',
    bpmOrMeta: 'NEW ERIDU // PROXY ID',
  },
  {
    id: 'minecraft',
    name: { zh: 'Minecraft', en: 'Minecraft' },
    genre: { zh: '沙盒创造与生存', en: 'Sandbox & Survival' },
    accountLabel: { zh: '微软正版 ID', en: 'Microsoft Official ID' },
    accountValue: 'STM__fan',
    copyValue: 'STM__fan',
    accountNote: { zh: '微软正版（注意两个下划线）', en: 'Official Microsoft Edition (two underscores)' },
    url: 'https://www.minecraft.net/',
    accent: '#8CC665',
    code: 'VOX-05',
    bpmOrMeta: 'JAVA / BEDROCK // AUTHENTICATED',
  },
];

export const CHARACTERS: CharacterEntry[] = [
  {
    id: 'wriothesley',
    zhName: '莱欧斯利',
    enName: 'Wriothesley',
    source: { zh: '原神 · 梅洛彼得堡公爵', en: 'Genshin Impact · Fortress of Meropide' },
    archetype: { zh: '凛冬铁拳 · 克制与锋芒', en: 'Cryo Gauntlets · Stoic Authority' },
    epithet: { zh: '秩序潜行于深海铁幕之下，举重若轻却不失温度。', en: 'Measured discipline beneath iron stillness — calm power with an unyielding edge.' },
    accent: '#67D5E8',
    glyph: '❄',
  },
  {
    id: 'varka',
    zhName: '法尔伽',
    enName: 'Varka',
    source: { zh: '原神 · 西风骑士团大团长', en: 'Genshin Impact · Grand Master of Favonius' },
    archetype: { zh: '北风远征 · 豪迈与担当', en: 'Knight of Boreas · Unbound Expedition' },
    epithet: { zh: '如北风般阔达远行，以豁达胸襟托举整座城邦的信念。', en: 'The sweeping spirit of the North Wind — bold expeditionary resolve and camaraderie.' },
    accent: '#82C0E8',
    glyph: '✦',
  },
  {
    id: 'von-lycaon',
    zhName: '莱卡恩',
    enName: 'Von Lycaon',
    source: { zh: '绝区零 · 维多利亚家政', en: 'Zenless Zone Zero · Victoria Housekeeping' },
    archetype: { zh: '绅士礼序 · 精密与优雅', en: 'Refined Precision · Glacial Elegance' },
    epithet: { zh: '一丝不苟的礼仪外壳下，藏着极度可靠与凌厉的机械战技。', en: 'Impeccable courtesy sheathing razor-sharp mechanical precision and quiet devotion.' },
    accent: '#C4D4EB',
    glyph: '☽',
  },
  {
    id: 'vyron',
    zhName: '威龙',
    enName: 'Vyron',
    source: { zh: '三角洲行动 · 突击干员', en: 'Delta Force · Assault Operator' },
    archetype: { zh: '动能突进 · 决断与爆发', en: 'Kinetic Breacher · Split-Second Tempo' },
    epithet: { zh: '以高速机动撕开僵局，在电光石火的瞬间接管战场节奏。', en: 'High-tempo kinetic propulsion breaking stalemates in a single decisive heartbeat.' },
    accent: '#78D694',
    glyph: '◈',
  },
  {
    id: 'gizmo',
    zhName: '比特',
    enName: 'Gizmo',
    source: { zh: '三角洲行动 · 工程与战术构筑', en: 'Delta Force · Tactical Engineering' },
    archetype: { zh: '奇械巧思 · 控场与智略', en: 'Tactical Gadgets · Engineered Control' },
    epithet: { zh: '用精巧装置与冷静算计编织防线，让技术本身成为胜负手。', en: 'Turning ingenuity and tactical telemetry into quiet mastery over the entire field.' },
    accent: '#D8B26E',
    glyph: '⬡',
  },
];
