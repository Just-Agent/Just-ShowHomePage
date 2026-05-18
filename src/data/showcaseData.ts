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

export interface HomepageReference {
  name: string;
  url: string;
  pattern: string;
  takeaway: string;
  tone: string;
}

export interface ResearchPackLink {
  label: string;
  href: string;
  detail: string;
}

export interface Homepage150Candidate {
  id: string;
  name: string;
  source: string;
  pattern: string;
  motion: string;
  useCase: string;
  href: string;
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
  { label: '展示模式', value: '18', note: 'Curated homepage patterns' },
  { label: '调研样本', value: '150', note: 'Homepage effect replicas' },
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
  { name: 'Agent', x: 50, y: 18, size: 'lg' },
  { name: '大模型', x: 22, y: 45, size: 'md' },
  { name: '工程系统', x: 72, y: 45, size: 'md' },
  { name: '多模态', x: 35, y: 74, size: 'sm' },
  { name: '评测闭环', x: 62, y: 74, size: 'sm' },
];

export const locationStats = [
  { city: '北京', count: 34 },
  { city: '上海', count: 14 },
  { city: '杭州', count: 8 },
  { city: '深圳', count: 6 },
  { city: '武汉', count: 5 },
  { city: '南京', count: 4 },
];

export const homepageReferences: HomepageReference[] = [
  { name: 'Claude', url: 'https://claude.ai/', pattern: '极简命题 + 对话入口', takeaway: '先说清核心承诺，再给用户一个可立即开始的入口。', tone: 'calm' },
  { name: 'Anthropic', url: 'https://www.anthropic.com/', pattern: '研究叙事 + 信任感', takeaway: '用克制排版、长文案和研究气质建立可靠感。', tone: 'editorial' },
  { name: 'OpenAI', url: 'https://openai.com/', pattern: '品牌级 Hero + 产品入口', takeaway: '首屏只保留强命题和少量关键入口，避免信息噪音。', tone: 'premium' },
  { name: 'OpenAI Codex', url: 'https://openai.com/codex/', pattern: '开发者任务流', takeaway: '用真实工作流说明从需求到代码的执行过程。', tone: 'developer' },
  { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', pattern: 'IDE 场景证明', takeaway: '把产品界面作为主视觉，降低用户理解成本。', tone: 'product' },
  { name: 'Microsoft Copilot', url: 'https://copilot.microsoft.com/', pattern: '大按钮 + 多场景入口', takeaway: '适合大众工具，用简单入口承接复杂能力。', tone: 'broad' },
  { name: 'Google Gemini', url: 'https://gemini.google.com/', pattern: '输入优先', takeaway: '把搜索/提问框放在首页中心，强调直接可用。', tone: 'utility' },
  { name: 'Cursor', url: 'https://cursor.com/', pattern: '一句话命题 + 编辑器界面', takeaway: '开发者产品适合用“代码界面截图”胜过抽象插画。', tone: 'developer' },
  { name: 'Devin', url: 'https://devin.ai/', pattern: 'AI 员工角色化', takeaway: '把 Agent 作为可完成任务的角色，而不是功能列表。', tone: 'agentic' },
  { name: 'Perplexity', url: 'https://www.perplexity.ai/', pattern: '搜索框首页', takeaway: '信息产品首屏可以极简，只保留查询行为。', tone: 'search' },
  { name: 'Mistral AI', url: 'https://mistral.ai/', pattern: '企业能力矩阵', takeaway: '适合多产品线，用卡片矩阵分类能力和入口。', tone: 'enterprise' },
  { name: 'Cohere', url: 'https://cohere.com/', pattern: '企业信任 + 用例导向', takeaway: '强调安全、部署、客户场景，而不是只展示模型。', tone: 'enterprise' },
  { name: 'Hugging Face', url: 'https://huggingface.co/', pattern: '社区内容墙', takeaway: '用模型、数据集、Spaces 形成高密度资源入口。', tone: 'community' },
  { name: 'Replicate', url: 'https://replicate.com/', pattern: 'API / 模型市场', takeaway: '技术平台适合把可运行示例放在显眼位置。', tone: 'platform' },
  { name: 'Vercel AI', url: 'https://vercel.com/ai', pattern: '代码片段 + 部署路径', takeaway: '开发工具首页要把“写、跑、上线”连成一条路。', tone: 'developer' },
  { name: 'LangChain', url: 'https://www.langchain.com/', pattern: '平台架构图', takeaway: '抽象框架需要用流程图或层级图解释组件关系。', tone: 'platform' },
  { name: 'Replit', url: 'https://replit.com/', pattern: '从 idea 到 app', takeaway: '强调完整闭环，比单点功能更容易让用户行动。', tone: 'maker' },
  { name: 'Bolt', url: 'https://bolt.new/', pattern: 'Prompt-to-app', takeaway: '直接用输入框和生成预览表达产品价值。', tone: 'maker' },
  { name: 'Windsurf', url: 'https://windsurf.com/', pattern: 'Cascade / IDE 主叙事', takeaway: '把 Agent 工作区作为核心视觉，少放装饰。', tone: 'developer' },
  { name: 'Meta AI', url: 'https://www.meta.ai/', pattern: '消费级 AI 入口', takeaway: '多场景入口要足够轻，不要让用户先读复杂说明。', tone: 'consumer' },
];

export const researchPackLinks: ResearchPackLink[] = [
  {
    label: '150 效果库入口',
    href: asset('150/index.html'),
    detail: '从 just-showhomepage-150 接入的主入口，适合快速浏览整体效果。',
  },
  {
    label: '可搜索设计索引',
    href: asset('designs/index.html'),
    detail: '150 个首页原型的搜索页，可按来源、行业和效果类型检索。',
  },
  {
    label: '研究报告',
    href: asset('reports/homepage_150_research_report.md'),
    detail: '包含 150 个公开 homepage 的来源、模式、动效和复制边界说明。',
  },
  {
    label: '合并 shortlist',
    href: asset('reports/final_merge_shortlist.md'),
    detail: '筛出更适合合并进 Just-ShowHomePage 主站的精品效果。',
  },
];

export const homepage150Shortlist: Homepage150Candidate[] = [
  {
    id: '001',
    name: 'Apple',
    source: 'https://www.apple.com/',
    pattern: 'cinematic product canvas',
    motion: 'scroll reveal + orbit rings',
    useCase: '适合作为主首页首屏，把产品主题做成强视觉焦点。',
    href: asset('designs/001-apple-cinematic-product-canvas.html'),
  },
  {
    id: '010',
    name: 'Stripe',
    source: 'https://stripe.com/',
    pattern: 'gradient infrastructure mesh',
    motion: 'reading progress + section reveals',
    useCase: '适合表达数据流、基础设施、平台能力和开发者/业务双入口。',
    href: asset('designs/010-stripe-gradient-infrastructure-mesh.html'),
  },
  {
    id: '012',
    name: 'GitHub',
    source: 'https://github.com/',
    pattern: 'developer lifecycle universe',
    motion: 'cursor glow + animated mesh',
    useCase: '适合 Agent / coding 项目，用代码界面和生命周期证明真实工作流。',
    href: asset('designs/012-github-developer-lifecycle-universe.html'),
  },
  {
    id: '013',
    name: 'Vercel',
    source: 'https://vercel.com/',
    pattern: 'black-white AI cloud launchpad',
    motion: 'staggered reveal + counters',
    useCase: '适合极简高对比首页，把发布、预览、性能数据做成清晰路径。',
    href: asset('designs/013-vercel-black-white-ai-cloud-launchpad.html'),
  },
  {
    id: '014',
    name: 'Linear',
    source: 'https://linear.app/',
    pattern: 'precision dark product demo',
    motion: 'typing terminal + code cards',
    useCase: '适合做精密、克制、偏工程工具的主视觉和命令入口。',
    href: asset('designs/014-linear-precision-dark-product-demo.html'),
  },
  {
    id: '026',
    name: 'Cloudflare',
    source: 'https://www.cloudflare.com/',
    pattern: 'agent-era security network',
    motion: 'prompt input + rotating suggestions',
    useCase: '适合展示多数据源、多节点网络和可信基础设施。',
    href: asset('designs/026-cloudflare-agent-era-security-network.html'),
  },
  {
    id: '071',
    name: 'Perplexity',
    source: 'https://www.perplexity.ai/',
    pattern: 'answer engine search-first homepage',
    motion: 'orbit rings + floating source cards',
    useCase: '适合把搜索/题库/岗位筛选做成首页第一行动。',
    href: asset('designs/071-perplexity-answer-engine-search-first-homepage.html'),
  },
  {
    id: '075',
    name: 'Cursor',
    source: 'https://www.cursor.com/',
    pattern: 'AI-native editor hero',
    motion: 'oversized typography + marquee',
    useCase: '适合开发者产品，强调 Agent 工作区和代码编辑场景。',
    href: asset('designs/075-cursor-ai-native-editor-hero.html'),
  },
  {
    id: '103',
    name: 'Pinecone',
    source: 'https://www.pinecone.io/',
    pattern: 'vector search infrastructure',
    motion: 'staggered reveal + counters',
    useCase: '适合 RAG、向量检索、岗位题库匹配这类抽象能力的可视化。',
    href: asset('designs/103-pinecone-vector-search-infrastructure.html'),
  },
  {
    id: '117',
    name: 'Glean',
    source: 'https://www.glean.com/',
    pattern: 'workplace AI search homepage',
    motion: 'tilt cards + progress meters',
    useCase: '适合把“企业搜索、知识库、候选人路径”做成工作台。',
    href: asset('designs/117-glean-workplace-ai-search-homepage.html'),
  },
  {
    id: '126',
    name: 'Ramp',
    source: 'https://ramp.com/',
    pattern: 'finance automation command center',
    motion: 'prompt input + rotating suggestions',
    useCase: '适合命令中心式首页，让用户从一个输入框进入多个工作流。',
    href: asset('designs/126-ramp-finance-automation-command-center.html'),
  },
  {
    id: '150',
    name: 'Amplitude',
    source: 'https://amplitude.com/',
    pattern: 'product intelligence dashboard',
    motion: 'reading progress + section reveals',
    useCase: '适合展示分析看板、指标解释和持续优化闭环。',
    href: asset('designs/150-amplitude-product-intelligence-dashboard.html'),
  },
];

export const showcaseItems: ShowcaseItem[] = [
  {
    id: 'clarity-hero',
    cnName: '清晰命题首屏',
    enName: 'Clarity Hero',
    scenario: '适合 AI 产品先讲清一句话价值，再给出主要行动。',
    suggestion: '把 Agent-Job-Interview 的主命题收束成“真实岗位 -> 题库 -> 路线”。',
    accent: '#F4D06F',
  },
  {
    id: 'product-console',
    cnName: '产品界面主视觉',
    enName: 'Product Console Hero',
    scenario: '适合开发者工具和数据产品，用真实界面证明可用性。',
    suggestion: '用岗位筛选、题库绑定和来源标注组成一个稳定控制台主视觉。',
    accent: '#38BDF8',
  },
  {
    id: 'prompt-composer',
    cnName: '输入优先首页',
    enName: 'Prompt / Search First',
    scenario: '适合搜索、问答、题库、模型工具，第一屏让用户直接输入。',
    suggestion: '首页提供公司、岗位、技能关键词入口，直接筛真实岗位和面试题。',
    accent: '#A7F3D0',
  },
  {
    id: 'logo-strip',
    cnName: '来源 Logo 展示带',
    enName: 'Source Logo Strip',
    scenario: '适合说明数据来源、合作方、生态接入。',
    suggestion: '展示 DeepSeek、小米、华为、字节、三星等官方来源，并保留岗位数。',
    accent: '#FB7185',
  },
  {
    id: 'bento-grid',
    cnName: '信息拼图',
    enName: 'Bento Grid',
    scenario: '适合把关键指标、入口和更新信息压缩到一个可扫描区域。',
    suggestion: '作为首页第二屏，展示岗位总量、题库数量、自动同步和热门公司。',
    accent: '#A3E635',
  },
  {
    id: 'workflow-steps',
    cnName: '任务流步骤',
    enName: 'Workflow Steps',
    scenario: '适合解释 Agent 如何从数据进入行动。',
    suggestion: '讲清“抓取岗位、标注来源、绑定题库、生成路线”的链路。',
    accent: '#818CF8',
  },
  {
    id: 'job-board',
    cnName: '岗位看板预览',
    enName: 'Job Board Preview',
    scenario: '适合工具型首页，让用户立即看到真实内容。',
    suggestion: '把真实岗位、来源和匹配题库直接放到首页。',
    accent: '#22C55E',
  },
  {
    id: 'comparison-table',
    cnName: '公司对比表',
    enName: 'Comparison Table',
    scenario: '适合对比岗位数、题库数、来源和同步日期。',
    suggestion: '帮助候选人快速判断优先学习哪家公司、哪类岗位。',
    accent: '#60A5FA',
  },
  {
    id: 'proof-wall',
    cnName: '证据墙',
    enName: 'Proof Wall',
    scenario: '适合把数字、来源、同步记录集中成可信证明。',
    suggestion: '用岗位数、题库数、来源状态和最近同步证明不是静态页面。',
    accent: '#F97316',
  },
  {
    id: 'audience-tiles',
    cnName: '人群入口卡',
    enName: 'Audience Tiles',
    scenario: '适合给不同用户分流，如算法、工程、产品、校招。',
    suggestion: '让候选人按目标岗位方向进入不同训练路径。',
    accent: '#FBBF24',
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
    id: 'skill-map',
    cnName: '技能图谱',
    enName: 'Skill Map',
    scenario: '适合学习路线、岗位要求、题库之间的关系表达。',
    suggestion: '将岗位连接到 Agent、大模型、工程系统、多模态和评测闭环。',
    accent: '#C084FC',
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
    id: 'theme-lab',
    cnName: '主题实验室',
    enName: 'Theme Lab',
    scenario: '适合展示多套视觉方向，但应保持静态可比较。',
    suggestion: '保留暖色研究页、冷色题库页、白底公司墙三套可选方向。',
    accent: '#F97316',
  },
  {
    id: 'vertical-stream',
    cnName: '垂直岗位流',
    enName: 'Vertical Job Stream',
    scenario: '适合表达实时更新，但动效必须克制、可暂停。',
    suggestion: '用于首页侧栏展示最新岗位，不替代主内容。',
    accent: '#22D3EE',
  },
  {
    id: 'three-d-deck',
    cnName: '3D 叠层卡片',
    enName: '3D Layered Deck',
    scenario: '适合增加记忆点，但避免文字和卡片互相遮挡。',
    suggestion: '用三张重点公司卡片做稳定 3D 层次，而不是持续旋转。',
    accent: '#A78BFA',
  },
  {
    id: 'ecosystem-orbit',
    cnName: '生态轨道',
    enName: 'Ecosystem Orbit',
    scenario: '适合展示数据源、能力和题库之间的关系。',
    suggestion: '以题库为中心，让公司来源和技能标签围绕但不重叠。',
    accent: '#2DD4BF',
  },
  {
    id: 'scrollytelling',
    cnName: '滚动叙事',
    enName: 'Scrollytelling',
    scenario: '适合解释复杂产品流程，用滚动逐步揭示价值。',
    suggestion: '讲清“岗位抓取 -> 来源标注 -> 题库绑定 -> 训练路线”的完整链路。',
    accent: '#93C5FD',
  },
];
