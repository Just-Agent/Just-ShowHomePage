const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export interface JobDemo {
  title: string;
  companyId: string;
  city: string;
  level: string;
  tags: string[];
}

export interface CompanyDemo {
  id: string;
  name: string;
  logoUrl: string;
  color: string;
  jobs: number;
  questions: number;
  source: string;
  lastSync: string;
  focus: string[];
  cities: string[];
}

export interface ShowcaseItem {
  id: string;
  cnName: string;
  enName: string;
  scenario: string;
  suggestion: string;
  accent: string;
}

export const companies: CompanyDemo[] = [
  {
    id: 'deepseek',
    name: 'DeepSeek',
    logoUrl: asset('logos/deepseek.png'),
    color: '#4F6BFF',
    jobs: 6,
    questions: 518,
    source: 'DeepSeek 官方 Moka 招聘页',
    lastSync: '2026-05-18',
    focus: ['Agent', '算法研究', '推理系统'],
    cities: ['北京', '杭州'],
  },
  {
    id: 'xiaomi',
    name: '小米',
    logoUrl: asset('logos/xiaomi.png'),
    color: '#FF6900',
    jobs: 57,
    questions: 80,
    source: '小米官方 HR 页面',
    lastSync: '2026-05-18',
    focus: ['大模型', '端侧智能', '多模态'],
    cities: ['北京', '上海', '武汉', '南京'],
  },
  {
    id: 'huawei',
    name: '华为',
    logoUrl: asset('logos/huawei.png'),
    color: '#E60012',
    jobs: 3,
    questions: 80,
    source: '华为招聘与企业 AI 岗位整理',
    lastSync: '2026-05-18',
    focus: ['企业 Agent', 'AI 搜索', '实习'],
    cities: ['深圳', '北京'],
  },
  {
    id: 'bytedance',
    name: '字节跳动',
    logoUrl: asset('logos/bytedance.svg'),
    color: '#00C4B4',
    jobs: 4,
    questions: 80,
    source: '豆包 / 字节大模型岗位整理',
    lastSync: '2026-05-18',
    focus: ['豆包', 'LLM 应用', '搜索 Agent'],
    cities: ['北京', '上海'],
  },
  {
    id: 'samsung',
    name: '三星电子',
    logoUrl: asset('logos/samsung.svg'),
    color: '#1E3A8A',
    jobs: 1,
    questions: 80,
    source: 'Samsung AI Agent 岗位整理',
    lastSync: '2026-05-18',
    focus: ['Agentic AI', '解决方案', '研发'],
    cities: ['北京'],
  },
];

export const jobs: JobDemo[] = [
  { title: 'Agent 深度学习算法研究员', companyId: 'deepseek', city: '北京/杭州', level: '高级', tags: ['RLHF', 'PPO/DPO', 'PyTorch'] },
  { title: 'Agent 全栈开发工程师', companyId: 'deepseek', city: '北京/杭州', level: '中高级', tags: ['TypeScript', 'Python', 'MCP'] },
  { title: '语音理解和生成大模型', companyId: 'xiaomi', city: '北京', level: '顶尖校招', tags: ['语音', '大模型', '端侧'] },
  { title: '视觉生成大模型研究与应用', companyId: 'xiaomi', city: '上海', level: '顶尖校招', tags: ['多模态', '生成式', '评测'] },
  { title: '2B 企业级 Agent 应用研究员', companyId: 'huawei', city: '深圳', level: '博士', tags: ['企业应用', '知识库', '工作流'] },
  { title: 'Agent 应用开发工程师-豆包', companyId: 'bytedance', city: '北京', level: '本科', tags: ['豆包', 'LLM 应用', '前端'] },
  { title: 'AI Agent 研发工程师', companyId: 'samsung', city: '北京', level: '硕士', tags: ['Agentic AI', '方案设计', '研发'] },
];

export const metrics = [
  { label: '展示方式', value: '24', note: 'Homepage patterns' },
  { label: '真实公司', value: '5', note: 'Official logos' },
  { label: '岗位样本', value: '71', note: 'Agent / LLM only' },
  { label: '题库映射', value: '838', note: 'Interview questions' },
];

export const updates = [
  { date: '2026-05-18', title: '小米岗位同步', detail: '过滤出 57 个 Agent / 大模型相关岗位。' },
  { date: '2026-05-18', title: 'DeepSeek 岗位同步', detail: '官方 Moka 招聘页抓取 6 个高相关岗位。' },
  { date: '2026-05-18', title: '官方 Logo 接入', detail: 'DeepSeek、小米、华为、字节、三星使用本地官方标识。' },
  { date: '2026-05-18', title: '题库绑定', detail: '岗位点击后自动筛选工程、算法、系统、行为面试题。' },
];

export const skills = [
  { name: 'Agent', x: 50, y: 22, size: 'lg' },
  { name: '大模型', x: 22, y: 42, size: 'md' },
  { name: '工程系统', x: 70, y: 42, size: 'md' },
  { name: '多模态', x: 34, y: 70, size: 'sm' },
  { name: '评测闭环', x: 60, y: 72, size: 'sm' },
];

export const locationStats = [
  { city: '北京', count: 34 },
  { city: '上海', count: 14 },
  { city: '杭州', count: 8 },
  { city: '深圳', count: 6 },
  { city: '武汉', count: 5 },
  { city: '南京', count: 4 },
];

export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'theme-carousel',
    cnName: '主题预览轮播',
    enName: 'Theme Preview Carousel',
    scenario: '适合展示不同首页视觉方向，帮助团队快速比较风格。',
    suggestion: '用于 Agent-Job-Interview 的设计评审区，保留暖色、冷色、白底三套候选方向。',
    accent: '#F97316',
  },
  {
    id: 'job-marquee',
    cnName: '岗位流动展示带',
    enName: 'Company Job Marquee',
    scenario: '适合让首页持续展示实时接入内容，形成“数据在更新”的感知。',
    suggestion: '放在 Hero 下方，用真实岗位卡片承接 GitHub Actions 自动同步结果。',
    accent: '#38BDF8',
  },
  {
    id: 'bento-grid',
    cnName: '信息拼图',
    enName: 'Bento Grid',
    scenario: '适合把数字、入口、重点公司和更新信息压缩到一个高密度首屏。',
    suggestion: '作为首页第二屏，展示岗位总量、题库数量、自动同步和热门公司。',
    accent: '#A3E635',
  },
  {
    id: 'company-wall',
    cnName: '公司墙',
    enName: 'Company Wall / Logo Cloud',
    scenario: '适合品牌或公司列表，稳定、清晰、可点击。',
    suggestion: '替代纯跑马灯，给用户一个不移动的公司入口矩阵。',
    accent: '#F43F5E',
  },
  {
    id: 'job-board',
    cnName: '岗位看板预览',
    enName: 'Job Board Preview',
    scenario: '适合工具型首页，让用户立即看到岗位内容而不是只看宣传。',
    suggestion: '把“真实岗位 + 来源 + 匹配题库”直接放到首页，提高可用性。',
    accent: '#22C55E',
  },
  {
    id: 'comparison-table',
    cnName: '公司对比表',
    enName: 'Comparison Table',
    scenario: '适合招聘、选校、选型、产品方案比较。',
    suggestion: '对比公司、岗位数、题库数、来源和最近同步日期。',
    accent: '#60A5FA',
  },
  {
    id: 'timeline-feed',
    cnName: '同步更新流',
    enName: 'Timeline Feed',
    scenario: '适合自动化仓库和数据产品，让更新过程可见。',
    suggestion: '展示 GitHub Actions 每天同步 DeepSeek / 小米岗位的状态。',
    accent: '#FB7185',
  },
  {
    id: 'radar-matrix',
    cnName: '岗位能力矩阵',
    enName: 'Radar / Matrix',
    scenario: '适合展示岗位横向分布、能力象限和选择路径。',
    suggestion: '用“研究-工程”和“平台-应用”定位不同公司岗位。',
    accent: '#2DD4BF',
  },
  {
    id: 'spotlight-cards',
    cnName: '焦点推荐卡',
    enName: 'Spotlight Cards',
    scenario: '适合首页只突出 3 到 4 个关键入口。',
    suggestion: '突出 DeepSeek 专项、小米大模型、通用题库和公司对比。',
    accent: '#FBBF24',
  },
  {
    id: 'skill-graph',
    cnName: '技能图谱',
    enName: 'Skill Graph / Knowledge Map',
    scenario: '适合学习路线、岗位要求、题库之间的关系表达。',
    suggestion: '将岗位连接到 Agent、大模型、工程系统、多模态和评测闭环。',
    accent: '#C084FC',
  },
  {
    id: 'search-first',
    cnName: '搜索优先首页',
    enName: 'Search First / Command Palette',
    scenario: '适合信息量大的工具站，用户可以直接搜索目标。',
    suggestion: '首页默认聚焦搜索：输入公司、岗位、城市或技能后筛岗位和题库。',
    accent: '#38BDF8',
  },
  {
    id: 'location-distribution',
    cnName: '城市分布',
    enName: 'Location Distribution',
    scenario: '适合招聘岗位、活动地点、门店分布、用户地域。',
    suggestion: '展示 Agent / 大模型岗位集中在哪些城市。',
    accent: '#34D399',
  },
  {
    id: 'stacked-cards',
    cnName: '堆叠卡片',
    enName: 'Stacked Cards',
    scenario: '适合移动端和轻量浏览，形成可滑动的卡片层次。',
    suggestion: '用于移动端首页，让公司岗位像卡片堆一样被浏览。',
    accent: '#F97316',
  },
  {
    id: 'scrollytelling',
    cnName: '滚动叙事',
    enName: 'Scrollytelling',
    scenario: '适合解释复杂产品流程，用滚动一步步揭示价值。',
    suggestion: '讲清“抓取岗位 -> 标注来源 -> 绑定题库 -> 形成路线”的完整链路。',
    accent: '#818CF8',
  },
  {
    id: 'vertical-reel',
    cnName: '垂直下滑卡片流',
    enName: 'Vertical Reel / Downward Cards',
    scenario: '适合移动端首页，用连续下滑卡片展示岗位、公司或主题。',
    suggestion: '把最新岗位做成竖向信息流，用户下滑时像短视频信息卡一样连续浏览。',
    accent: '#22D3EE',
  },
  {
    id: 'upward-ticker',
    cnName: '上滑数据播报',
    enName: 'Upward Ticker',
    scenario: '适合展示实时更新、同步日志、最新岗位和最新题库。',
    suggestion: '用于首页右侧或底部，持续上滑展示“刚同步了哪些岗位”。',
    accent: '#FB7185',
  },
  {
    id: 'three-d-rotating-cards',
    cnName: '3D 旋转卡片',
    enName: '3D Rotating Cards',
    scenario: '适合强调视觉记忆点，让重点公司或产品入口围绕中心旋转。',
    suggestion: '用 DeepSeek、小米、华为等公司卡做 3D 旋转主视觉。',
    accent: '#A78BFA',
  },
  {
    id: 'coverflow-carousel',
    cnName: '封面流轮播',
    enName: 'Coverflow Carousel',
    scenario: '适合展示多张首页模板、专题页或公司页预览。',
    suggestion: '把公司详情页做成封面流，让用户横向扫过不同岗位页。',
    accent: '#FBBF24',
  },
  {
    id: 'scroll-snap-panels',
    cnName: '滚动吸附面板',
    enName: 'Scroll Snap Panels',
    scenario: '适合横向或纵向的章节式首页，用户滑动后自动吸附到下一屏。',
    suggestion: '把“公司、岗位、题库、路线”拆成四个可吸附面板。',
    accent: '#34D399',
  },
  {
    id: 'parallax-layers',
    cnName: '视差层首页',
    enName: 'Parallax Layers',
    scenario: '适合 Hero 首屏，用前中后三层内容制造深度。',
    suggestion: '把岗位、题库、公司 logo 做成前后层，形成更强的首页第一眼。',
    accent: '#38BDF8',
  },
  {
    id: 'morphing-metrics',
    cnName: '变形指标卡',
    enName: 'Morphing Metrics Cards',
    scenario: '适合展示关键数字，同时通过形态变化表达活跃和增长。',
    suggestion: '让岗位数、题库数、同步状态这些指标有轻微变形动效。',
    accent: '#F97316',
  },
  {
    id: 'timeline-conveyor',
    cnName: '时间线传送带',
    enName: 'Timeline Conveyor',
    scenario: '适合自动化同步产品，把更新记录变成持续流动的时间线。',
    suggestion: '让 GitHub Actions 同步记录从下往上传送，强化“持续更新”。',
    accent: '#F472B6',
  },
  {
    id: 'flip-card-grid',
    cnName: '翻转卡片矩阵',
    enName: 'Flip Card Grid',
    scenario: '适合先展示简洁入口，悬停或自动翻转后露出更多说明。',
    suggestion: '公司卡正面放 logo，背面放岗位数量、来源和题库入口。',
    accent: '#2DD4BF',
  },
  {
    id: 'logo-orbit',
    cnName: '环绕轨道公司墙',
    enName: 'Orbiting Logo Ring',
    scenario: '适合展示生态、合作方、数据来源和多公司接入。',
    suggestion: '以 Agent 题库为中心，让各公司 logo 环绕运动。',
    accent: '#C084FC',
  },
];
