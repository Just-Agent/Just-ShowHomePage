import type { ReactNode } from 'react';
import type { ShowcaseItem } from '../data/showcaseData';

interface ShowcaseFrameProps {
  item: ShowcaseItem;
  index: number;
  total: number;
  children: ReactNode;
}

export function ShowcaseFrame({ item, index, total, children }: ShowcaseFrameProps) {
  return (
    <section id={item.id} className="scroll-mt-24 border-t border-white/10 py-14 lg:py-20">
      <div className="grid gap-7 lg:grid-cols-[330px_1fr] lg:items-start">
        <aside className="lg:sticky lg:top-24">
          <div className="mb-4 inline-flex rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-slate-300">
            {String(index + 1).padStart(2, '0')} / {total}
          </div>
          <h2 className="font-display text-3xl font-black text-white md:text-4xl">{item.cnName}</h2>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em]" style={{ color: item.accent }}>
            {item.enName}
          </p>
          <p className="mt-5 text-sm leading-7 text-slate-300">{item.scenario}</p>
          <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">For Agent-Job-Interview</div>
            <p className="text-sm leading-7 text-slate-200">{item.suggestion}</p>
          </div>
        </aside>
        <div className="showcase-demo">{children}</div>
      </div>
    </section>
  );
}
