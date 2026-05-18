import {
  ArrowRight,
  ExternalLink,
  GalleryHorizontalEnd,
  GitBranch,
  LayoutTemplate,
  MonitorSmartphone,
  Sparkles,
} from 'lucide-react';
import type { ReactElement } from 'react';
import {
  AudienceTilesShowcase,
  BentoGridShowcase,
  ClarityHeroShowcase,
  ComparisonTableShowcase,
  EcosystemOrbitShowcase,
  JobBoardPreviewShowcase,
  LocationDistributionShowcase,
  ProductConsoleShowcase,
  PromptComposerShowcase,
  ProofWallShowcase,
  ScrollytellingShowcase,
  SkillMapShowcase,
  SourceLogoStripShowcase,
  ThemeLabShowcase,
  ThreeDLayeredDeckShowcase,
  TimelineFeedShowcase,
  VerticalStreamShowcase,
  WorkflowStepsShowcase,
} from './components/showcases/ShowcaseBlocks';
import { ShowcaseFrame } from './components/ShowcaseFrame';
import {
  companies,
  homepage150Shortlist,
  homepageReferences,
  metrics,
  researchPackLinks,
  showcaseItems,
} from './data/showcaseData';

const AGENT_SITE = 'https://harzva.github.io/Agent-Job-Interview/interview/';

const liveLinks: Record<string, string> = {
  'clarity-hero': AGENT_SITE,
  'product-console': AGENT_SITE,
  'prompt-composer': `${AGENT_SITE}#/general`,
  'logo-strip': AGENT_SITE,
  'bento-grid': AGENT_SITE,
  'workflow-steps': AGENT_SITE,
  'job-board': `${AGENT_SITE}#/xiaomi`,
  'comparison-table': AGENT_SITE,
  'proof-wall': AGENT_SITE,
  'audience-tiles': `${AGENT_SITE}#/deepseek`,
  'timeline-feed': AGENT_SITE,
  'skill-map': `${AGENT_SITE}#/general`,
  'location-distribution': `${AGENT_SITE}#/xiaomi`,
  'theme-lab': AGENT_SITE,
  'vertical-stream': AGENT_SITE,
  'three-d-deck': AGENT_SITE,
  'ecosystem-orbit': AGENT_SITE,
  scrollytelling: AGENT_SITE,
};

const showcaseComponents: Record<string, () => ReactElement> = {
  'clarity-hero': ClarityHeroShowcase,
  'product-console': ProductConsoleShowcase,
  'prompt-composer': PromptComposerShowcase,
  'logo-strip': SourceLogoStripShowcase,
  'bento-grid': BentoGridShowcase,
  'workflow-steps': WorkflowStepsShowcase,
  'job-board': JobBoardPreviewShowcase,
  'comparison-table': ComparisonTableShowcase,
  'proof-wall': ProofWallShowcase,
  'audience-tiles': AudienceTilesShowcase,
  'timeline-feed': TimelineFeedShowcase,
  'skill-map': SkillMapShowcase,
  'location-distribution': LocationDistributionShowcase,
  'theme-lab': ThemeLabShowcase,
  'vertical-stream': VerticalStreamShowcase,
  'three-d-deck': ThreeDLayeredDeckShowcase,
  'ecosystem-orbit': EcosystemOrbitShowcase,
  scrollytelling: ScrollytellingShowcase,
};

function App() {
  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080C14]/88 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5">
          <a href="#top" className="inline-flex items-center gap-2 font-display text-lg font-black text-white">
            <GalleryHorizontalEnd size={21} className="text-cyan-300" />
            Just ShowHomePage
          </a>
          <div className="hidden items-center gap-5 md:flex">
            <a href="#research-pack" className="text-sm font-semibold text-slate-400 hover:text-cyan-200">
              150 样本
            </a>
            <a href="#references" className="text-sm font-semibold text-slate-400 hover:text-cyan-200">
              20 个参考
            </a>
            <a href="#catalog" className="text-sm font-semibold text-slate-400 hover:text-cyan-200">
              18 patterns
            </a>
            <a
              href={AGENT_SITE}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-4 py-2 text-sm font-black text-slate-950"
            >
              真实应用 <ExternalLink size={14} />
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_16%,rgba(14,165,233,0.18),transparent_34%),radial-gradient(ellipse_at_84%_24%,rgba(244,208,111,0.16),transparent_34%)]" />
          <div className="relative mx-auto grid min-h-[720px] max-w-[1280px] gap-10 px-5 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-200">
                <Sparkles size={16} />
                Homepage Design Research / 首页展示设计
              </div>
              <h1 className="font-display text-5xl font-black leading-tight text-white md:text-7xl">
                接入 150 个
                <br />
                首页效果库，
                <br />
                收敛为
                <br />
                18 个模式。
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                这版把新的本地参考包 <span className="font-bold text-white">just-showhomepage-150</span> 接入主仓库：150 个可搜索首页原型作为研究库，主站保留 18 个更稳、更容易落到 Agent-Job-Interview 的展示模式。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#research-pack" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black text-slate-950">
                  打开 150 效果库 <ArrowRight size={16} />
                </a>
                <a
                  href={AGENT_SITE}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-black text-white hover:border-cyan-200/50"
                >
                  打开真实应用 <ExternalLink size={16} />
                </a>
                <a
                  href="https://github.com/Just-Agent/Just-ShowHomePage"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-black text-white hover:border-cyan-200/50"
                >
                  GitHub <GitBranch size={16} />
                </a>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-glow">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase text-slate-500">Refined case</div>
                  <div className="mt-1 text-xl font-black text-white">Agent-Job-Interview</div>
                </div>
                <MonitorSmartphone className="text-cyan-200" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {metrics.map(metric => (
                  <div key={metric.label} className="rounded-lg border border-white/10 bg-slate-950/80 p-4">
                    <div className="font-mono text-3xl font-black text-white">{metric.value}</div>
                    <div className="mt-2 text-sm font-bold text-slate-200">{metric.label}</div>
                    <div className="mt-1 text-xs text-slate-500">{metric.note}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid gap-3">
                {companies.slice(0, 3).map(company => (
                  <div key={company.id} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img src={company.logoUrl} alt={`${company.name} logo`} className="h-7 w-16 rounded bg-white object-contain p-1" />
                      <span className="truncate font-bold text-white">{company.name}</span>
                    </div>
                    <span className="text-sm text-slate-400">{company.jobs} jobs</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="research-pack" className="mx-auto max-w-[1280px] px-5 py-16">
          <div className="research-pack-panel">
            <div className="research-pack-copy">
              <div className="inline-flex items-center gap-2 text-sm font-black text-cyan-200">
                <Sparkles size={17} />
                150 Homepage Effect Library
              </div>
              <h2 className="mt-3 font-display text-4xl font-black text-white">本地 150 原型库已接入</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                `just-showhomepage-150` 现在作为 Just-ShowHomePage 的静态研究区随 Pages 一起发布。主站负责总结方法，150 库负责提供可检索、可跳转、可二次拆解的效果样本。
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {researchPackLinks.map(link => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="research-link-card">
                    <span>{link.label}</span>
                    <ExternalLink size={14} />
                    <small>{link.detail}</small>
                  </a>
                ))}
              </div>
            </div>
            <div className="research-pack-dashboard">
              <div className="research-orbit" aria-hidden="true">
                <span className="research-orbit-core">150</span>
                <span className="research-orbit-dot dot-a" />
                <span className="research-orbit-dot dot-b" />
                <span className="research-orbit-dot dot-c" />
              </div>
              <div className="research-pack-stats">
              <div><strong>10</strong><span>动效家族</span></div>
                <div><strong>12</strong><span>精选候选</span></div>
                <div><strong>150</strong><span>来源标注</span></div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-xs font-black uppercase tracking-[0.2em] text-amber-200">Merge shortlist</div>
                <h3 className="mt-2 text-2xl font-black text-white">更适合反哺主站的 12 个样本</h3>
              </div>
              <a href={`${import.meta.env.BASE_URL}reports/final_merge_shortlist.md`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-black text-cyan-200">
                查看完整 shortlist <ExternalLink size={14} />
              </a>
            </div>
            <div className="shortlist-grid">
              {homepage150Shortlist.map(candidate => (
                <a key={candidate.id} href={candidate.href} target="_blank" rel="noreferrer" className="shortlist-card">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-slate-500">#{candidate.id}</span>
                    <ExternalLink size={14} className="text-slate-500" />
                  </div>
                  <h4 className="text-lg font-black text-white">{candidate.name}</h4>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-200">{candidate.pattern}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{candidate.useCase}</p>
                  <div className="mt-5 text-xs text-slate-500">{candidate.motion}</div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="references" className="mx-auto max-w-[1280px] px-5 py-16">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-black text-amber-200">
                <Sparkles size={17} />
                20 Homepage References
              </div>
              <h2 className="mt-3 font-display text-4xl font-black text-white">大厂首页设计调研墙</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              这些样本不是逐像素复制，而是提炼其信息组织：首屏命题、产品界面、输入优先、信任证明、任务流和生态入口。
            </p>
          </div>
          <div className="reference-grid">
            {homepageReferences.map(reference => (
              <a key={reference.name} href={reference.url} target="_blank" rel="noreferrer" className="reference-card">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <h3 className="font-black text-white">{reference.name}</h3>
                  <ExternalLink size={14} className="text-slate-500" />
                </div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-200">{reference.pattern}</div>
                <p className="mt-3 text-sm leading-6 text-slate-400">{reference.takeaway}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="catalog" className="mx-auto max-w-[1280px] px-5 py-16">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-black text-cyan-200">
                <LayoutTemplate size={17} />
                Refined Pattern Catalog
              </div>
              <h2 className="mt-3 font-display text-4xl font-black text-white">18 个收尾后的展示方式</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              删除重复 ticker、旋转和封面流表达，保留更稳、更容易落到 Agent-Job-Interview 的首页模块。
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseItems.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} className="group rounded-lg border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-1 hover:border-cyan-200/40">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.accent }} />
                </div>
                <h3 className="font-black text-white">{item.cnName}</h3>
                <p className="mt-1 text-xs text-slate-500">{item.enName}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-cyan-200">
                  查看演示 <ArrowRight size={13} className="transition group-hover:translate-x-1" />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5">
          {showcaseItems.map((item, index) => {
            const Demo = showcaseComponents[item.id];
            return (
              <ShowcaseFrame key={item.id} item={item} index={index} total={showcaseItems.length}>
                <Demo />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <div className="text-sm text-slate-300">
                    展示实例会跳转到 <span className="font-bold text-white">Agent-Job-Interview</span> 的真实 GitHub Pages 页面。
                  </div>
                  <a
                    href={liveLinks[item.id]}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-300 px-4 py-2 text-sm font-black text-slate-950"
                  >
                    查看真实应用 <ExternalLink size={15} />
                  </a>
                </div>
              </ShowcaseFrame>
            );
          })}
        </section>

        <section className="mx-auto max-w-[1280px] px-5 py-16">
          <div className="rounded-lg border border-white/10 bg-gradient-to-br from-cyan-400/14 to-amber-400/12 p-8 text-center">
            <h2 className="font-display text-4xl font-black text-white">收尾原则：少一点噪声，多一点真实</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              这个仓库负责沉淀首页展示方法；Agent-Job-Interview 负责真实岗位、来源、题库和自动同步。后续优先把这 18 个模式里最适合的 3-5 个落回主站。
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={AGENT_SITE} target="_blank" rel="noreferrer" className="rounded-lg bg-white px-5 py-3 text-sm font-black text-slate-950">
                打开 Agent Job Interview
              </a>
              <a href={`${AGENT_SITE}#/deepseek`} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 px-5 py-3 text-sm font-black text-white">
                DeepSeek 实战页
              </a>
              <a href={`${AGENT_SITE}#/xiaomi`} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 px-5 py-3 text-sm font-black text-white">
                小米岗位页
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
