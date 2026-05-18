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
  BentoGridShowcase,
  CompanyJobMarquee,
  CompanyWallShowcase,
  ComparisonTableShowcase,
  CoverflowCarouselShowcase,
  FlipCardGridShowcase,
  JobBoardPreviewShowcase,
  LocationDistributionShowcase,
  LogoOrbitShowcase,
  MorphingMetricsShowcase,
  ParallaxLayersShowcase,
  RadarMatrixShowcase,
  ScrollytellingShowcase,
  ScrollSnapPanelsShowcase,
  SearchFirstShowcase,
  SkillGraphShowcase,
  SpotlightCardsShowcase,
  StackedCardsShowcase,
  ThemePreviewCarousel,
  ThreeDRotatingCardsShowcase,
  TimelineConveyorShowcase,
  TimelineFeedShowcase,
  UpwardTickerShowcase,
  VerticalReelShowcase,
} from './components/showcases/ShowcaseBlocks';
import { ShowcaseFrame } from './components/ShowcaseFrame';
import { companies, metrics, showcaseItems } from './data/showcaseData';

const AGENT_SITE = 'https://harzva.github.io/Agent-Job-Interview/interview/';

const liveLinks: Record<string, string> = {
  'theme-carousel': AGENT_SITE,
  'job-marquee': AGENT_SITE,
  'bento-grid': AGENT_SITE,
  'company-wall': AGENT_SITE,
  'job-board': `${AGENT_SITE}#/xiaomi`,
  'comparison-table': AGENT_SITE,
  'timeline-feed': AGENT_SITE,
  'radar-matrix': `${AGENT_SITE}#/deepseek`,
  'spotlight-cards': AGENT_SITE,
  'skill-graph': `${AGENT_SITE}#/general`,
  'search-first': `${AGENT_SITE}#/general`,
  'location-distribution': `${AGENT_SITE}#/xiaomi`,
  'stacked-cards': AGENT_SITE,
  scrollytelling: AGENT_SITE,
  'vertical-reel': AGENT_SITE,
  'upward-ticker': AGENT_SITE,
  'three-d-rotating-cards': AGENT_SITE,
  'coverflow-carousel': `${AGENT_SITE}#/deepseek`,
  'scroll-snap-panels': AGENT_SITE,
  'parallax-layers': AGENT_SITE,
  'morphing-metrics': AGENT_SITE,
  'timeline-conveyor': AGENT_SITE,
  'flip-card-grid': AGENT_SITE,
  'logo-orbit': AGENT_SITE,
};

const showcaseComponents: Record<string, () => ReactElement> = {
  'theme-carousel': ThemePreviewCarousel,
  'job-marquee': CompanyJobMarquee,
  'bento-grid': BentoGridShowcase,
  'company-wall': CompanyWallShowcase,
  'job-board': JobBoardPreviewShowcase,
  'comparison-table': ComparisonTableShowcase,
  'timeline-feed': TimelineFeedShowcase,
  'radar-matrix': RadarMatrixShowcase,
  'spotlight-cards': SpotlightCardsShowcase,
  'skill-graph': SkillGraphShowcase,
  'search-first': SearchFirstShowcase,
  'location-distribution': LocationDistributionShowcase,
  'stacked-cards': StackedCardsShowcase,
  scrollytelling: ScrollytellingShowcase,
  'vertical-reel': VerticalReelShowcase,
  'upward-ticker': UpwardTickerShowcase,
  'three-d-rotating-cards': ThreeDRotatingCardsShowcase,
  'coverflow-carousel': CoverflowCarouselShowcase,
  'scroll-snap-panels': ScrollSnapPanelsShowcase,
  'parallax-layers': ParallaxLayersShowcase,
  'morphing-metrics': MorphingMetricsShowcase,
  'timeline-conveyor': TimelineConveyorShowcase,
  'flip-card-grid': FlipCardGridShowcase,
  'logo-orbit': LogoOrbitShowcase,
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
            <a href="#catalog" className="text-sm font-semibold text-slate-400 hover:text-cyan-200">
              展示目录
            </a>
            <a href="#theme-carousel" className="text-sm font-semibold text-slate-400 hover:text-cyan-200">
              24 patterns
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
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_16%,rgba(14,165,233,0.22),transparent_34%),radial-gradient(ellipse_at_82%_18%,rgba(249,115,22,0.18),transparent_36%)]" />
          <div className="relative mx-auto grid min-h-[720px] max-w-[1280px] gap-10 px-5 py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-200">
                <Sparkles size={16} />
                Homepage Showcase Design / 首页展示设计
              </div>
              <h1 className="font-display text-5xl font-black leading-tight text-white md:text-7xl">
                24 种首页展示方式，
                <br />
                包含更多动态与 3D 展示。
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                这是一个独立的 HomePage UI 设计画廊。每个模块展示一种首页信息组织方式，新增上滑、下滑、3D、视差、吸附滚动等动态模式，并提供跳转到
                Agent-Job-Interview 真实 GitHub Pages 场景的入口。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black text-slate-950"
                >
                  查看展示目录 <ArrowRight size={16} />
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
                  <div className="text-xs font-bold uppercase text-slate-500">Live case</div>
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
                    <div className="flex items-center gap-3">
                      <img src={company.logoUrl} alt={`${company.name} logo`} className="h-7 w-16 rounded bg-white object-contain p-1" />
                      <span className="font-bold text-white">{company.name}</span>
                    </div>
                    <span className="text-sm text-slate-400">{company.jobs} jobs</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="catalog" className="mx-auto max-w-[1280px] px-5 py-16">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-black text-cyan-200">
                <LayoutTemplate size={17} />
                Homepage Pattern Catalog
              </div>
              <h2 className="mt-3 font-display text-4xl font-black text-white">展示方式目录</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              每一项都是可复制到 Agent-Job-Interview 的首页展示模块。点击卡片进入对应演示，点击“真实应用”打开实际场景。
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseItems.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} className="group rounded-lg border border-white/10 bg-white/[0.04] p-4 transition hover:-translate-y-1 hover:border-cyan-200/40">
                <div className="mb-8 flex items-center justify-between">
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
          <div className="rounded-lg border border-white/10 bg-gradient-to-br from-cyan-400/14 to-orange-400/12 p-8 text-center">
            <h2 className="font-display text-4xl font-black text-white">把展示设计落到真实岗位题库里</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              这个仓库负责收集和演示首页展示方式；Agent-Job-Interview 负责承载真实岗位、来源、题库和自动同步。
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
