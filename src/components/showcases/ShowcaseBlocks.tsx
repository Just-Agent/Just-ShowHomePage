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
const topCompanies = companies.slice(0, 4);
const totalQuestions = companies.reduce((sum, company) => sum + company.questions, 0);

function Pill({ children, tone = 'cyan' }: { children: string; tone?: 'cyan' | 'orange' | 'slate' }) {
  const classes = {
    cyan: 'bg-cyan-400/10 text-cyan-200',
    orange: 'bg-orange-400/10 text-orange-200',
    slate: 'bg-slate-500/12 text-slate-200',
  };
  return <span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${classes[tone]}`}>{children}</span>;
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l border-white/12 pl-4">
      <div className="text-3xl font-black text-white">{value}</div>
      <div className="mt-1 text-xs text-slate-400">{label}</div>
    </div>
  );
}

export function ThemePreviewCarousel() {
  const themes = [
    ['暖色研究页', 'DeepSeek 岗位页', 'from-orange-500/30 to-amber-400/20', '#F97316'],
    ['冷色题库页', '通用面试题库', 'from-cyan-500/25 to-blue-500/20', '#38BDF8'],
    ['白底公司墙', '岗位来源矩阵', 'from-white to-slate-200', '#111827'],
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950 p-5">
      <div className="theme-carousel flex gap-5">
        {[...themes, ...themes].map(([title, subtitle, gradient, color], index) => (
          <div
            key={`${title}-${index}`}
            className={`min-w-[320px] rounded-2xl border border-white/10 bg-gradient-to-br ${gradient} p-6 shadow-glow`}
          >
            <div className="mb-12 inline-flex rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">
              Theme {index % 3 + 1}
            </div>
            <h3 className="text-3xl font-black text-white" style={{ color }}>
              {title}
            </h3>
            <p className="mt-3 text-sm text-slate-200">{subtitle}</p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              <MiniStat value={index % 3 === 0 ? '6' : index % 3 === 1 ? '838' : '5'} label="核心指标" />
              <MiniStat value={index % 3 === 0 ? '518' : '14'} label="展示内容" />
              <MiniStat value="2026" label="更新日期" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompanyJobMarquee() {
  const marqueeItems = jobs.map(job => ({ ...job, company: companyById.get(job.companyId)! }));

  return (
    <div className="overflow-hidden rounded-2xl border border-cyan-300/15 bg-[#0B0F1A] py-8">
      <div className="mb-6 text-center">
        <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">Live Job Stream</div>
        <h3 className="mt-2 text-3xl font-black text-white">真实岗位正在接入</h3>
      </div>
      <div className="marquee-mask">
        <div className="job-marquee-row">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <article key={`${item.title}-${index}`} className="inline-flex min-w-[360px] items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-4">
              <CompanyLogo name={item.company.name} logoUrl={item.company.logoUrl} />
              <div className="min-w-0 flex-1">
                <div className="font-bold text-white">{item.company.name}</div>
                <div className="truncate text-sm text-slate-400">{item.title}</div>
              </div>
              <Pill tone="slate">{item.level}</Pill>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BentoGridShowcase() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      <div className="bento-card md:col-span-2 md:row-span-2">
        <LayoutGrid className="mb-5 text-lime-300" size={30} />
        <h3 className="text-4xl font-black text-white">Agent 岗位题库首页</h3>
        <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">把自动同步岗位、公司来源、题库数量和核心入口压缩到一个可扫描的信息拼图。</p>
      </div>
      {metrics.map(metric => (
        <div key={metric.label} className="bento-card">
          <div className="text-4xl font-black text-white">{metric.value}</div>
          <div className="mt-2 text-sm font-semibold text-slate-200">{metric.label}</div>
          <div className="mt-1 text-xs text-slate-500">{metric.note}</div>
        </div>
      ))}
      <div className="bento-card md:col-span-2">
        <div className="flex flex-wrap gap-2">
          {companies.flatMap(company => company.focus.slice(0, 2)).slice(0, 8).map(focus => (
            <Pill key={focus} tone="cyan">{focus}</Pill>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-300">适合做首页第二屏：密度高，但不用像表格一样严肃。</p>
      </div>
    </div>
  );
}

export function CompanyWallShowcase() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {companies.map(company => (
          <article key={company.id} className="group rounded-xl border border-white/10 bg-slate-950/80 p-4 transition hover:-translate-y-1 hover:border-white/25">
            <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="mb-5" />
            <h3 className="text-lg font-black text-white">{company.name}</h3>
            <p className="mt-1 text-xs text-slate-500">{company.source}</p>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-sm">
              <span className="text-slate-400">{company.jobs} 岗位</span>
              <ArrowRight className="text-cyan-300 transition group-hover:translate-x-1" size={16} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function JobBoardPreviewShowcase() {
  return (
    <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#0C1220] p-5 lg:grid-cols-[220px_1fr]">
      <aside className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <ListFilter className="mb-4 text-emerald-300" />
        <div className="text-sm font-black text-white">筛选器</div>
        <div className="mt-4 space-y-2">
          {['Agent', '大模型', '北京', '官方来源'].map(filter => <Pill key={filter} tone="slate">{filter}</Pill>)}
        </div>
      </aside>
      <div className="space-y-3">
        {jobs.slice(0, 5).map(job => {
          const company = companyById.get(job.companyId)!;
          return (
            <article key={job.title} className="flex flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.05] p-4 md:flex-row md:items-center">
              <CompanyLogo name={company.name} logoUrl={company.logoUrl} />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-white">{job.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{company.name} · {job.city} · {company.source}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {job.tags.slice(0, 2).map(tag => <Pill key={tag} tone="cyan">{tag}</Pill>)}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ComparisonTableShowcase() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
      <div className="grid grid-cols-[1.2fr_0.7fr_0.7fr_1.2fr_0.8fr] border-b border-white/10 bg-white/[0.06] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
        <span>Company</span><span>Jobs</span><span>Questions</span><span>Source</span><span>Sync</span>
      </div>
      {companies.map(company => (
        <div key={company.id} className="grid grid-cols-[1.2fr_0.7fr_0.7fr_1.2fr_0.8fr] items-center gap-2 border-b border-white/7 px-4 py-4 text-sm last:border-b-0">
          <div className="flex items-center gap-3">
            <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="h-10 w-16" />
            <span className="font-bold text-white">{company.name}</span>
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

export function TimelineFeedShowcase() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <div className="relative space-y-5 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-white/12">
        {updates.map((update, index) => (
          <article key={update.title} className="relative flex gap-4">
            <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-rose-300/25 bg-rose-400/10 text-rose-200">
              <CalendarClock size={17} />
            </span>
            <div className="rounded-xl border border-white/10 bg-slate-950/80 p-4">
              <div className="text-xs text-slate-500">{update.date} · Step {index + 1}</div>
              <h3 className="mt-1 font-bold text-white">{update.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{update.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function RadarMatrixShowcase() {
  const points = [
    ['DeepSeek', 72, 26],
    ['小米', 50, 54],
    ['华为', 74, 68],
    ['字节', 58, 42],
    ['三星', 66, 74],
  ] as const;

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
      <div className="relative h-[390px] overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(45,212,191,0.18),transparent_42%)]">
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/12" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-white/12" />
        <span className="absolute left-5 top-4 text-xs text-slate-500">研究密度</span>
        <span className="absolute bottom-4 right-5 text-xs text-slate-500">工程落地</span>
        {points.map(([label, x, y]) => (
          <div key={label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <div className="rounded-full border border-teal-200/50 bg-teal-300/20 px-3 py-1 text-sm font-bold text-teal-100 shadow-glow">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SpotlightCardsShowcase() {
  const cards = [
    ['DeepSeek 专项', '518 道题 + 6 个官方岗位', Sparkles],
    ['小米大模型', '57 个高相关岗位持续同步', Zap],
    ['通用题库', `${totalQuestions} 道题按岗位筛选`, DatabaseZap],
    ['公司对比', '来源、岗位数、同步日期一屏比较', Table2],
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map(([title, detail, Icon]) => (
        <article key={title as string} className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-amber-200/30">
          <Icon className="mb-8 text-amber-200" size={30} />
          <h3 className="text-2xl font-black text-white">{title as string}</h3>
          <p className="mt-3 text-sm text-slate-400">{detail as string}</p>
          <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-200">
            进入入口 <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </div>
        </article>
      ))}
    </div>
  );
}

export function SkillGraphShowcase() {
  return (
    <div className="relative h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#0B1020]">
      <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M50 22 L22 42 M50 22 L70 42 M22 42 L34 70 M70 42 L60 72 M34 70 L60 72" stroke="rgba(192,132,252,.5)" strokeWidth="0.4" />
      </svg>
      {skills.map(skill => (
        <div
          key={skill.name}
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-200/30 bg-purple-400/15 text-center font-bold text-purple-100 ${
            skill.size === 'lg' ? 'px-8 py-5 text-2xl' : skill.size === 'md' ? 'px-6 py-4 text-base' : 'px-4 py-3 text-sm'
          }`}
          style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
        >
          {skill.name}
        </div>
      ))}
    </div>
  );
}

export function SearchFirstShowcase() {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950 p-5">
      <div className="mx-auto max-w-2xl rounded-2xl border border-cyan-300/20 bg-white/[0.06] p-4 shadow-glow">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <Search className="text-cyan-200" />
          <span className="flex-1 text-lg font-semibold text-white">搜索 Agent / 大模型 / DeepSeek / 北京</span>
          <Command className="text-slate-500" />
        </div>
        <div className="mt-4 space-y-3">
          {jobs.slice(0, 4).map(job => {
            const company = companyById.get(job.companyId)!;
            return (
              <div key={job.title} className="flex items-center gap-3 rounded-xl bg-slate-900/80 p-3">
                <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="h-9 w-14" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold text-white">{job.title}</div>
                  <div className="text-xs text-slate-500">{job.city} · {job.tags.join(' / ')}</div>
                </div>
                <Pill tone="cyan">题库</Pill>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function LocationDistributionShowcase() {
  const max = Math.max(...locationStats.map(item => item.count));

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <div className="space-y-4">
        {locationStats.map(location => (
          <div key={location.city} className="grid grid-cols-[70px_1fr_48px] items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white"><MapPin size={15} />{location.city}</div>
            <div className="h-4 overflow-hidden rounded-full bg-white/8">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300" style={{ width: `${(location.count / max) * 100}%` }} />
            </div>
            <div className="font-mono text-sm text-emerald-200">{location.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StackedCardsShowcase() {
  return (
    <div className="relative min-h-[360px] rounded-2xl border border-white/10 bg-slate-950 p-8">
      {topCompanies.map((company, index) => (
        <article
          key={company.id}
          className="absolute left-1/2 top-8 w-[min(520px,78vw)] -translate-x-1/2 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-950 p-6 shadow-2xl"
          style={{ transform: `translateX(-50%) translateY(${index * 34}px) rotate(${(index - 1.5) * 2}deg)`, zIndex: topCompanies.length - index }}
        >
          <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="mb-8" />
          <h3 className="text-3xl font-black text-white">{company.name}</h3>
          <p className="mt-3 text-sm text-slate-400">{company.focus.join(' · ')}</p>
          <div className="mt-6 flex justify-between border-t border-white/10 pt-4 text-sm text-slate-300">
            <span>{company.jobs} 个岗位</span>
            <span>{company.questions} 道题</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ScrollytellingShowcase() {
  const story = [
    ['抓取岗位', 'GitHub Actions 定时同步 DeepSeek 与小米官方招聘数据。', GitBranch],
    ['标注来源', '每个岗位保留公司、来源、快照日期和状态。', BadgeCheck],
    ['绑定题库', '按岗位标题和标签映射算法、工程、系统、行为题。', Network],
    ['形成路线', '候选人从真实岗位进入专项训练路径。', Workflow],
  ];

  return (
    <div className="rounded-lg border border-white/10 bg-[#080D18] p-5">
      <div className="scrolly-window">
        <div className="scrolly-track">
          {[...story, ...story].map(([title, detail, Icon], index) => (
            <article key={`${title}-${index}`} className="scrolly-card">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-indigo-200/20 bg-indigo-300/10">
                  <Icon className="text-indigo-200" size={20} />
                </span>
                <span className="font-mono text-xs text-slate-500">0{index % story.length + 1}</span>
              </div>
              <h3 className="mt-6 font-black text-white">{title as string}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{detail as string}</p>
              <CheckCircle2 className="mt-5 text-indigo-300" size={18} />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VerticalReelShowcase() {
  const reelJobs = [...jobs, ...jobs.slice(0, 3)];

  return (
    <div className="rounded-lg border border-cyan-300/15 bg-[#07111D] p-5">
      <div className="vertical-reel-window">
        <div className="vertical-reel-track">
          {[...reelJobs, ...reelJobs].map((job, index) => {
            const company = companyById.get(job.companyId)!;
            return (
              <article key={`${job.title}-${index}`} className="vertical-reel-card">
                <CompanyLogo name={company.name} logoUrl={company.logoUrl} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-lg font-black text-white">{job.title}</div>
                  <div className="mt-1 text-sm text-slate-400">{company.name} · {job.city}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {job.tags.slice(0, 2).map(tag => <Pill key={tag} tone="cyan">{tag}</Pill>)}
                  </div>
                </div>
                <Pill tone="slate">{job.level}</Pill>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function UpwardTickerShowcase() {
  const tickerItems = [
    ...updates,
    { date: '2026-05-18', title: '新增岗位绑定', detail: '小米大模型岗位自动匹配到通用题库。' },
    { date: '2026-05-18', title: 'DeepSeek 页面刷新', detail: '暖色主题与岗位标签已同步到真实站点。' },
  ];

  return (
    <div className="rounded-lg border border-rose-300/15 bg-[#100A12] p-5">
      <div className="upward-ticker">
        <div className="upward-ticker-track">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <article key={`${item.title}-${index}`} className="upward-ticker-item">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-rose-300/10 text-rose-100">
                <CalendarClock size={17} />
              </span>
              <div>
                <div className="text-xs font-semibold text-rose-200">{item.date}</div>
                <h3 className="mt-1 font-black text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ThreeDRotatingCardsShowcase() {
  return (
    <div className="three-d-stage rounded-lg border border-purple-300/15 bg-[#0C0A18]">
      <div className="three-d-ring">
        {companies.map((company, index) => (
          <article
            key={company.id}
            className="three-d-card"
            style={{ transform: `rotateY(${index * (360 / companies.length)}deg) translateZ(170px)` }}
          >
            <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="mb-5" />
            <h3 className="text-xl font-black text-white">{company.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{company.focus.slice(0, 2).join(' · ')}</p>
            <div className="mt-5 flex justify-between text-sm text-slate-300">
              <span>{company.jobs} 岗位</span>
              <span>{company.questions} 题</span>
            </div>
          </article>
        ))}
      </div>
      <div className="three-d-core">
        <Sparkles size={22} />
        Agent Jobs
      </div>
    </div>
  );
}

export function CoverflowCarouselShowcase() {
  return (
    <div className="coverflow-stage rounded-lg border border-amber-300/15 bg-[#121008]">
      <div className="coverflow-track">
        {[...companies, ...companies].map((company, index) => (
          <article key={`${company.id}-${index}`} className="coverflow-card">
            <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="mb-6" />
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-amber-200">Company page</div>
            <h3 className="mt-2 text-2xl font-black text-white">{company.name}</h3>
            <p className="mt-3 text-sm text-slate-400">{company.source}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {company.focus.slice(0, 3).map(focus => <Pill key={focus} tone="orange">{focus}</Pill>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ScrollSnapPanelsShowcase() {
  const panels = [
    ['公司', '先选择 DeepSeek、小米、华为等目标公司。', companies.length],
    ['岗位', '只展示 Agent / 大模型高相关岗位。', jobs.length],
    ['题库', '把岗位标签绑定到专项面试题。', totalQuestions],
    ['路线', '从岗位要求生成练习路径。', 4],
  ];

  return (
    <div className="rounded-lg border border-emerald-300/15 bg-[#07120F] p-5">
      <div className="snap-panels">
        {panels.map(([title, detail, value]) => (
          <article key={title as string} className="snap-panel">
            <div className="text-5xl font-black text-white">{value as number}</div>
            <h3 className="mt-5 text-2xl font-black text-emerald-100">{title as string}</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">{detail as string}</p>
            <ArrowRight className="mt-8 text-emerald-200" />
          </article>
        ))}
      </div>
    </div>
  );
}

export function ParallaxLayersShowcase() {
  return (
    <div className="parallax-scene rounded-lg border border-sky-300/15 bg-[#08111C]">
      <div className="parallax-layer parallax-layer-back">
        {companies.map((company, index) => (
          <CompanyLogo key={company.id} name={company.name} logoUrl={company.logoUrl} className="h-12 w-24" style={{ opacity: 0.72 + index * 0.03 }} />
        ))}
      </div>
      <div className="parallax-layer parallax-layer-mid">
        {jobs.slice(0, 4).map(job => (
          <div key={job.title} className="rounded-lg border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-bold text-white shadow-glow">
            {job.title}
          </div>
        ))}
      </div>
      <div className="parallax-front">
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-sky-200">Parallax Homepage</div>
        <h3 className="mt-3 text-4xl font-black text-white">岗位、题库、公司来源分层进入</h3>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">前景放主叙事，中景放岗位卡，背景放官方 logo，滚动时形成层次感。</p>
      </div>
    </div>
  );
}

export function MorphingMetricsShowcase() {
  return (
    <div className="grid gap-4 rounded-lg border border-orange-300/15 bg-[#140B07] p-5 md:grid-cols-4">
      {metrics.map((metric, index) => (
        <article key={metric.label} className="morph-card" style={{ animationDelay: `${index * -1.4}s` }}>
          <div className="text-4xl font-black text-white">{metric.value}</div>
          <h3 className="mt-3 font-black text-orange-100">{metric.label}</h3>
          <p className="mt-2 text-sm text-slate-400">{metric.note}</p>
        </article>
      ))}
    </div>
  );
}

export function TimelineConveyorShowcase() {
  const conveyorItems = [...updates, ...updates];

  return (
    <div className="rounded-lg border border-pink-300/15 bg-[#130913] p-5">
      <div className="conveyor-window">
        <div className="conveyor-line" />
        <div className="conveyor-track">
          {conveyorItems.map((update, index) => (
            <article key={`${update.title}-${index}`} className="conveyor-item">
              <span className="conveyor-dot" />
              <div className="text-xs font-semibold text-pink-200">{update.date}</div>
              <h3 className="mt-1 font-black text-white">{update.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{update.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FlipCardGridShowcase() {
  return (
    <div className="grid gap-4 rounded-lg border border-teal-300/15 bg-[#071412] p-5 sm:grid-cols-2 lg:grid-cols-5">
      {companies.map(company => (
        <article key={company.id} className="flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-face flip-card-front">
              <CompanyLogo name={company.name} logoUrl={company.logoUrl} className="mb-5 h-12 w-24" />
              <h3 className="font-black text-white">{company.name}</h3>
            </div>
            <div className="flip-card-face flip-card-back">
              <div className="text-3xl font-black text-white">{company.jobs}</div>
              <div className="mt-1 text-xs text-teal-100">Agent / LLM 岗位</div>
              <p className="mt-4 text-xs leading-5 text-slate-300">{company.source}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function LogoOrbitShowcase() {
  return (
    <div className="orbit-stage rounded-lg border border-purple-300/15 bg-[#0E0A18]">
      <div className="orbit-ring orbit-ring-one">
        {companies.map((company, index) => (
          <CompanyLogo
            key={company.id}
            name={company.name}
            logoUrl={company.logoUrl}
            className="orbit-logo"
            style={{ transform: `rotate(${index * (360 / companies.length)}deg) translateX(170px) rotate(-${index * (360 / companies.length)}deg)` }}
          />
        ))}
      </div>
      <div className="orbit-ring orbit-ring-two">
        {jobs.slice(0, 5).map((job, index) => (
          <span
            key={job.title}
            className="orbit-pill"
            style={{ transform: `rotate(${index * 72 + 28}deg) translateX(118px) rotate(-${index * 72 + 28}deg)` }}
          >
            {job.tags[0]}
          </span>
        ))}
      </div>
      <div className="orbit-center">
        <Network size={24} />
        <span>Agent<br />Interview</span>
      </div>
    </div>
  );
}
