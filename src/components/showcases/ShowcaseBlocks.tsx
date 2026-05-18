import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Command,
  DatabaseZap,
  GitBranch,
  LayoutGrid,
  ListFilter,
  MapPin,
  Network,
  Search,
  Sparkles,
  Table2,
  Workflow,
  Zap,
} from 'lucide-react';
import { CompanyLogo } from '../CompanyLogo';
import { companies, jobs, locationStats, metrics, skills, updates } from '../../data/showcaseData';

const companyById = new Map(companies.map(company => [company.id, company]));

function Pill({ children, tone = 'cyan' }: { children: string; tone?: 'cyan' | 'orange' | 'slate' | 'green' | 'purple' }) {
  const classes = {
    cyan: 'bg-cyan-400/10 text-cyan-200',
    orange: 'bg-orange-400/10 text-orange-200',
    slate: 'bg-slate-500/12 text-slate-200',
    green: 'bg-emerald-400/10 text-emerald-200',
    purple: 'bg-violet-400/10 text-violet-200',
  };
  return <span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${classes[tone]}`}>{children}</span>;
}

function StatCell({ value, label, note }: { value: string | number; label: string; note?: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-4">
      <div className="font-mono text-3xl font-black text-white">{value}</div>
      <div className="mt-2 text-sm font-bold text-slate-200">{label}</div>
      {note ? <div className="mt-1 text-xs text-slate-500">{note}</div> : null}
    </div>
  );
}

function JobRow({ jobTitle, compact = false }: { jobTitle: string; compact?: boolean }) {
  const job = jobs.find(item => item.title === jobTitle) ?? jobs[0];
  const company = companyById.get(job.companyId)!;

  return (
    <article className={`flex min-w-0 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] ${compact ? 'p-3' : 'p-4'}`}>
      <CompanyLogo name={company.name} logoUrl={company.logoUrl} className={compact ? 'h-9 w-14' : ''} />
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-black text-white">{job.title}</h3>
        <p className="mt-1 truncate text-xs text-slate-400">{company.name} · {job.city} · {company.source}</p>
      </div>
      <Pill tone="slate">{job.level}</Pill>
    </article>
  );
}

export function ClarityHeroShowcase() {
  return (
    <div className="pattern-shell clarity-hero">
      <div className="max-w-2xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/10 px-3 py-1 text-xs font-black text-amber-100">
          <Sparkles size={14} />
          Positioning first
        </div>
        <h3 className="max-w-xl text-4xl font-black leading-tight text-white md:text-5xl">从真实 Agent 岗位进入面试路线</h3>
        <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
          首页不先炫技，先把价值说清楚：官方岗位、来源标注、题库匹配、专项路线。
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-black text-slate-950" href="#job-board">
            查看岗位 <ArrowRight size={15} />
          </a>
          <a className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-3 text-sm font-black text-white" href="#workflow-steps">
            理解链路
          </a>
        </div>
      </div>
      <div className="clarity-proof">
        <StatCell value="71" label="Agent / LLM 岗位" note="只保留高相关岗位" />
        <StatCell value="838" label="题库映射" note="按岗位自动筛题" />
        <JobRow jobTitle="Agent 深度学习算法研究员" compact />
      </div>
    </div>
  );
}

export function ProductConsoleShowcase() {
  return (
    <div className="product-console">
      <aside className="console-sidebar">
        <div className="mb-6 flex items-center gap-2 text-sm font-black text-white">
          <DatabaseZap size={18} className="text-cyan-200" />
          Agent Job Console
        </div>
        {['岗位同步', '来源标注', '题库绑定', '训练路线'].map((item, index) => (
          <div key={item} className={`console-tab ${index === 0 ? 'console-tab-active' : ''}`}>{item}</div>
        ))}
      </aside>
      <div className="console-main">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Official sources</div>
            <h3 className="mt-1 text-2xl font-black text-white">岗位抓取与题库匹配</h3>
          </div>
          <Pill tone="green">Last sync 2026-05-18</Pill>
        </div>
        <div className="space-y-3">
          {jobs.slice(0, 4).map(job => <JobRow key={job.title} jobTitle={job.title} />)}
        </div>
      </div>
    </div>
  );
}

export function PromptComposerShowcase() {
  return (
    <div className="pattern-shell prompt-composer">
      <div className="mx-auto w-full max-w-3xl">
        <div className="prompt-box">
          <Search className="text-emerald-200" size={20} />
          <span className="min-w-0 flex-1 text-base font-semibold text-white">搜索 DeepSeek / Agent / 大模型 / 北京</span>
          <Command className="text-slate-500" size={18} />
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {jobs.slice(0, 4).map(job => <JobRow key={job.title} jobTitle={job.title} compact />)}
        </div>
      </div>
    </div>
  );
}

export function SourceLogoStripShowcase() {
  return (
    <div className="logo-strip-panel">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-black uppercase tracking-[0.18em] text-rose-200">Source layer</div>
          <h3 className="mt-2 text-3xl font-black text-white">官方来源先建立信任</h3>
        </div>
        <Pill tone="slate">hover 暂停 · 慢速展示</Pill>
      </div>
      <div className="logo-strip-mask">
        <div className="logo-strip-track">
          {[...companies, ...companies].map((company, index) => (
            <article key={`${company.id}-${index}`} className="source-card">
              <CompanyLogo name={company.name} logoUrl={company.logoUrl} />
              <div>
                <div className="font-black text-white">{company.name}</div>
                <div className="mt-1 text-xs text-slate-400">{company.jobs} 岗位 · {company.questions} 题</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BentoGridShowcase() {
  return (
    <div className="bento-grid-refined">
      <div className="bento-card bento-lead">
        <LayoutGrid className="mb-5 text-lime-300" size={28} />
        <h3 className="text-3xl font-black text-white">岗位、题库、来源一屏扫描</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">保留 Bento 的信息密度，但避免把所有组件都做成同等重量。</p>
      </div>
      {metrics.map(metric => <StatCell key={metric.label} value={metric.value} label={metric.label} note={metric.note} />)}
      <div className="bento-card md:col-span-2">
        <div className="flex flex-wrap gap-2">
          {companies.flatMap(company => company.focus.slice(0, 2)).slice(0, 8).map(focus => (
            <Pill key={focus} tone="cyan">{focus}</Pill>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WorkflowStepsShowcase() {
  const steps = [
    ['抓取岗位', 'GitHub Actions 定时同步官方招聘页。', GitBranch],
    ['标注来源', '保留公司、来源、日期和岗位状态。', BadgeCheck],
    ['绑定题库', '按岗位标题和标签映射专项面试题。', Network],
    ['生成路线', '把真实岗位转成候选人训练路径。', Workflow],
  ];

  return (
    <div className="workflow-rail">
      {steps.map(([title, detail, Icon], index) => (
        <article key={title as string} className="workflow-card">
          <div className="mb-6 flex items-center justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-indigo-300/10 text-indigo-200">
              <Icon size={20} />
            </span>
            <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
          </div>
          <h3 className="font-black text-white">{title as string}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">{detail as string}</p>
        </article>
      ))}
    </div>
  );
}

export function JobBoardPreviewShowcase() {
  return (
    <div className="job-board-panel">
      <aside className="filter-panel">
        <ListFilter className="mb-4 text-emerald-300" />
        <div className="text-sm font-black text-white">筛选器</div>
        <div className="mt-4 flex flex-wrap gap-2">
          {['Agent', '大模型', '官方来源', '题库匹配'].map(filter => <Pill key={filter} tone="slate">{filter}</Pill>)}
        </div>
      </aside>
      <div className="space-y-3">
        {jobs.slice(0, 5).map(job => <JobRow key={job.title} jobTitle={job.title} />)}
      </div>
    </div>
  );
}

export function ComparisonTableShowcase() {
  return (
    <div className="table-wrap">
      <div className="comparison-grid comparison-head">
        <span>Company</span><span>Jobs</span><span>Questions</span><span>Source</span><span>Sync</span>
      </div>
      {companies.map(company => (
        <div key={company.id} className="comparison-grid comparison-row">
          <div className="flex min-w-0 items-center gap-3">
            <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="h-10 w-16" />
            <span className="truncate font-bold text-white">{company.name}</span>
          </div>
          <span className="text-slate-300">{company.jobs}</span>
          <span className="text-cyan-200">{company.questions}</span>
          <span className="truncate text-slate-400">{company.source}</span>
          <span className="text-slate-500">{company.lastSync}</span>
        </div>
      ))}
    </div>
  );
}

export function ProofWallShowcase() {
  return (
    <div className="proof-wall">
      <StatCell value="5" label="官方来源" note="公司入口可追溯" />
      <StatCell value="71" label="岗位样本" note="仅 Agent / LLM" />
      <StatCell value="838" label="题库映射" note="按岗位标签筛选" />
      <StatCell value="2026-05-18" label="最近同步" note="GitHub Actions" />
      <div className="proof-wide">
        {updates.map(update => (
          <div key={update.title} className="proof-update">
            <CalendarClock size={16} className="text-orange-200" />
            <span>{update.title}</span>
            <small>{update.detail}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AudienceTilesShowcase() {
  const tiles = [
    ['算法研究', '强化学习、推理系统、评测闭环', 'DeepSeek'],
    ['工程落地', '全栈、MCP、Docker/K8s、平台化', 'DeepSeek / 字节'],
    ['多模态应用', '视觉生成、语音理解、端侧智能', '小米'],
    ['企业 Agent', '知识库、工作流、搜索与交付', '华为'],
  ];

  return (
    <div className="audience-grid">
      {tiles.map(([title, detail, source]) => (
        <article key={title} className="audience-card">
          <Zap className="text-amber-200" size={22} />
          <h3 className="mt-6 text-xl font-black text-white">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">{detail}</p>
          <div className="mt-5 text-xs font-bold text-amber-100">{source}</div>
        </article>
      ))}
    </div>
  );
}

export function TimelineFeedShowcase() {
  return (
    <div className="timeline-panel">
      {updates.map((update, index) => (
        <article key={update.title} className="timeline-row">
          <span className="timeline-dot">{index + 1}</span>
          <div>
            <div className="text-xs text-slate-500">{update.date}</div>
            <h3 className="mt-1 font-bold text-white">{update.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{update.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function SkillMapShowcase() {
  return (
    <div className="skill-map-grid">
      <div className="skill-map-core">
        <Sparkles size={24} />
        <span>Agent</span>
      </div>
      {skills.slice(1).map(skill => (
        <article key={skill.name} className="skill-map-node">
          <h3 className="font-black text-white">{skill.name}</h3>
          <p className="mt-2 text-xs leading-5 text-slate-400">连接岗位标签、题库章节和训练路径。</p>
        </article>
      ))}
    </div>
  );
}

export function LocationDistributionShowcase() {
  const max = Math.max(...locationStats.map(item => item.count));

  return (
    <div className="location-panel">
      {locationStats.map(location => (
        <div key={location.city} className="location-row">
          <div className="flex items-center gap-2 text-sm font-bold text-white"><MapPin size={15} />{location.city}</div>
          <div className="h-3 overflow-hidden rounded-full bg-white/8">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300" style={{ width: `${(location.count / max) * 100}%` }} />
          </div>
          <div className="font-mono text-sm text-emerald-200">{location.count}</div>
        </div>
      ))}
    </div>
  );
}

export function ThemeLabShowcase() {
  const themes = [
    ['Warm research', 'DeepSeek 岗位页', 'theme-warm'],
    ['Cool console', '通用题库页', 'theme-cool'],
    ['Light source', '公司来源页', 'theme-light'],
  ];

  return (
    <div className="theme-lab-grid">
      {themes.map(([title, detail, className]) => (
        <article key={title} className={`theme-lab-card ${className}`}>
          <div className="text-xs font-black uppercase tracking-[0.18em] opacity-75">{title}</div>
          <h3 className="mt-10 text-2xl font-black">{detail}</h3>
          <div className="mt-6 grid grid-cols-3 gap-2 text-xs font-bold">
            <span>岗位</span><span>题库</span><span>来源</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function VerticalStreamShowcase() {
  const reelJobs = [...jobs, ...jobs.slice(0, 3)];

  return (
    <div className="vertical-stream-panel">
      <div className="vertical-stream-window">
        <div className="vertical-stream-track">
          {[...reelJobs, ...reelJobs].map((job, index) => <JobRow key={`${job.title}-${index}`} jobTitle={job.title} />)}
        </div>
      </div>
    </div>
  );
}

export function ThreeDLayeredDeckShowcase() {
  return (
    <div className="three-deck-panel">
      {companies.slice(0, 3).map((company, index) => (
        <article key={company.id} className={`three-deck-card three-deck-${index + 1}`}>
          <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="mb-5" />
          <h3 className="text-2xl font-black text-white">{company.name}</h3>
          <p className="mt-3 text-sm text-slate-400">{company.focus.join(' · ')}</p>
          <div className="mt-6 flex justify-between border-t border-white/10 pt-4 text-sm text-slate-300">
            <span>{company.jobs} 岗位</span>
            <span>{company.questions} 题</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function EcosystemOrbitShowcase() {
  return (
    <div className="ecosystem-map">
      <div className="ecosystem-center">
        <Network size={24} />
        <span>Agent<br />Interview</span>
      </div>
      {companies.map((company, index) => (
        <CompanyLogo key={company.id} name={company.name} logoUrl={company.logoUrl} className={`ecosystem-logo ecosystem-logo-${index + 1}`} />
      ))}
      {['岗位', '来源', '题库', '路线'].map((item, index) => (
        <span key={item} className={`ecosystem-pill ecosystem-pill-${index + 1}`}>{item}</span>
      ))}
    </div>
  );
}

export function ScrollytellingShowcase() {
  const story = [
    ['岗位抓取', '同步 DeepSeek、小米等官方招聘页。', GitBranch],
    ['来源标注', '记录公司、来源、快照日期和岗位状态。', BadgeCheck],
    ['题库绑定', '用标题和标签匹配算法、工程、系统、行为题。', Table2],
    ['训练路线', '候选人从真实岗位进入专项练习。', CheckCircle2],
  ];

  return (
    <div className="scrolly-clean">
      {story.map(([title, detail, Icon], index) => (
        <article key={title as string} className="scrolly-step">
          <span className="scrolly-step-index">{String(index + 1).padStart(2, '0')}</span>
          <Icon size={22} className="text-sky-200" />
          <h3 className="mt-5 font-black text-white">{title as string}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">{detail as string}</p>
        </article>
      ))}
    </div>
  );
}
