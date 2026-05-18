// Just-ShowHomePage v0.7.0 final release runtime
// clean single-pass shared runtime for all 150 homepage effect replicas.
(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const canUseStorage = (() => { try { localStorage.setItem('__jshp_test','1'); localStorage.removeItem('__jshp_test'); return true; } catch { return false; } })();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const finePointer = window.matchMedia?.('(pointer:fine)').matches ?? false;
  const raf = window.requestAnimationFrame || ((fn) => setTimeout(fn, 16));

  document.documentElement.classList.add('has-js');
  raf(() => document.body.classList.add('js-ready'));
  window.addEventListener('load', () => document.body.classList.add('js-ready'), { once: true });
  setTimeout(() => document.body.classList.add('js-ready'), 760);

  if (!$('.noise')) document.body.insertAdjacentHTML('afterbegin', '<div class="noise" aria-hidden="true"></div>');

  // Theme: safe for GitHub Pages, file:// preview, and privacy-restricted browsers.
  const setTheme = (mode) => {
    document.body.classList.toggle('light', mode === 'light');
    document.documentElement.classList.toggle('early-light', mode === 'light');
    $$('[data-theme]').forEach(btn => btn.setAttribute('aria-pressed', mode === 'light' ? 'true' : 'false'));
  };
  if (canUseStorage && localStorage.getItem('homepage-theme') === 'light') setTheme('light');
  $$('[data-theme]').forEach(btn => {
    btn.setAttribute('aria-label', 'Toggle color theme');
    btn.addEventListener('click', () => {
      const next = document.body.classList.contains('light') ? 'dark' : 'light';
      setTheme(next);
      if (canUseStorage) localStorage.setItem('homepage-theme', next);
    });
  });

  // Ambient cursor glow. Decorative only; never required for navigation.
  if (!reduced && finePointer && !$('.cursor-glow')) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y;
    window.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const loop = () => { x += (tx - x) * .16; y += (ty - y) * .16; glow.style.left = `${x}px`; glow.style.top = `${y}px`; raf(loop); };
    loop();
  }

  // Scroll progress.
  const progress = $('.progress');
  const onScroll = () => {
    if (!progress) return;
    const h = document.documentElement;
    const max = Math.max(1, h.scrollHeight - h.clientHeight);
    progress.style.width = `${(h.scrollTop / max * 100).toFixed(2)}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal and counters.
  const reveals = $$('.reveal');
  reveals.forEach((el, i) => el.style.setProperty('--d', i % 6));
  if ('IntersectionObserver' in window && !reduced) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -7% 0px' });
    reveals.forEach(el => revealObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  $$('[data-count]').forEach(el => {
    const target = Number(el.dataset.count || 0);
    if (!target || reduced) { el.textContent = target.toLocaleString(); return; }
    let done = false;
    const animate = () => {
      if (done) return;
      done = true;
      let n = 0;
      const frames = 52;
      const step = () => {
        n += Math.max(1, Math.ceil(target / frames));
        if (n >= target) n = target;
        el.textContent = n.toLocaleString();
        if (n < target) raf(step);
      };
      step();
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { animate(); io.disconnect(); } }), { threshold: .28 });
      io.observe(el);
    } else animate();
  });

  // Pointer polish: transform-only and safe to disable.
  if (!reduced && finePointer) {
    $$('.visual,.stage').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
      }, { passive: true });
    });
    $$('.tilt,.card,.design-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 4.8}deg) rotateX(${-y * 4.8}deg) translateY(-4px)`;
      }, { passive: true });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    $$('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .11}px,${(e.clientY - r.top - r.height / 2) * .16}px)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  // Tabs.
  $$('[data-tab-group]').forEach(group => {
    const buttons = $$('[data-tab]', group);
    const panels = $$('[data-panel]', group);
    buttons.forEach((btn, i) => {
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.addEventListener('click', () => {
        buttons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        group.querySelector(`[data-panel="${btn.dataset.tab}"]`)?.classList.add('active');
      });
    });
  });

  // Gallery filtering.
  const q = $('#filter');
  const family = $('#familyFilter');
  const cards = $$('.design-card');
  const resultCount = $('#resultCount');
  const applyFilter = () => {
    const s = (q?.value || '').toLowerCase().trim();
    const f = family?.value || 'all';
    let visible = 0;
    cards.forEach(c => {
      const okText = c.textContent.toLowerCase().includes(s);
      const okFamily = f === 'all' || c.dataset.family === f;
      const show = okText && okFamily;
      c.style.display = show ? 'flex' : 'none';
      c.setAttribute('aria-hidden', show ? 'false' : 'true');
      if (show) visible += 1;
    });
    if (resultCount) resultCount.textContent = `${visible} visible / ${cards.length} total`;
  };
  if (q) {
    q.addEventListener('input', applyFilter);
    window.addEventListener('keydown', e => {
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) { e.preventDefault(); q.focus(); }
      if (e.key === 'Escape' && document.activeElement === q) { q.value = ''; applyFilter(); }
    });
  }
  family?.addEventListener('change', applyFilter);
  $$('[data-family-pill]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-family-pill]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (family) family.value = btn.dataset.familyPill;
    applyFilter();
  }));
  applyFilter();

  // Copy links.
  $$('.copy-link').forEach(btn => btn.addEventListener('click', async () => {
    const url = btn.dataset.copyUrl || location.href;
    const old = btn.textContent;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = 'Copied';
      btn.setAttribute('aria-live', 'polite');
      setTimeout(() => { btn.textContent = old; }, 1200);
    } catch {
      location.hash = 'source';
    }
  }));

  // Floating release tools.
  if (!$('.floating-tools')) {
    document.body.insertAdjacentHTML('beforeend', '<div class="floating-tools" aria-label="Quick tools"><button class="tool-btn" type="button" data-cmd-open title="Open command palette">⌘</button><button class="tool-btn" type="button" data-top title="Back to top">↑</button></div>');
  }
  $('[data-top]')?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

  const pageTitle = document.title.replace(/\s+/g, ' ').trim();
  const source = $('.source-callout a[href^="http"]')?.href || $('.actions a[href^="http"]')?.href || '';
  const commands = [
    ['Effect section', '#effect', 'jump'],
    ['Detail polish', '#details', 'jump'],
    ['Implementation recipe', '#recipe', 'jump'],
    ['Source annotation', '#source', 'jump'],
    ['Final release check', '#release', 'jump'],
    ['Design index', location.pathname.includes('/designs/') ? 'index.html' : '../designs/index.html', 'open'],
    ['Main candidate homepage', location.pathname.includes('/src/') ? '#' : '../src/index.html', 'open']
  ];
  if (source) commands.push(['Official source', source, 'external']);
  if (!$('.cmdk')) {
    document.body.insertAdjacentHTML('beforeend', `<div class="cmdk" role="dialog" aria-modal="true" aria-label="Command palette"><div class="cmdk-panel"><div class="cmdk-head"><span>⌘K</span><input id="cmdkInput" autocomplete="off" placeholder="Search actions for ${pageTitle.replace(/"/g, '&quot;')}" /></div><div class="cmdk-list" id="cmdkList"></div></div></div>`);
  }
  const palette = $('.cmdk');
  const input = $('#cmdkInput');
  const list = $('#cmdkList');
  const render = (query = '') => {
    const s = query.toLowerCase();
    const items = commands.filter(([label, href, type]) => `${label} ${href} ${type}`.toLowerCase().includes(s));
    list.innerHTML = items.map(([label, href, type], i) => `<button class="cmdk-item" type="button" data-href="${href}" ${i === 0 ? 'data-active="true"' : ''}><span>${label}</span><small>${type}</small></button>`).join('') || '<div class="cmdk-item"><span>No matching action</span><small>try another keyword</small></div>';
  };
  const activeItem = () => $('.cmdk-item[data-active="true"]', list);
  const moveActive = (dir) => {
    const items = $$('.cmdk-item[data-href]', list);
    if (!items.length) return;
    const current = items.indexOf(activeItem());
    const next = (current + dir + items.length) % items.length;
    items.forEach((item, i) => item.toggleAttribute('data-active', i === next));
    items[next].scrollIntoView({ block: 'nearest' });
  };
  const activate = (item = activeItem()) => {
    if (!item?.dataset?.href) return;
    const href = item.dataset.href;
    if (href.startsWith('#')) {
      closePalette();
      $(href)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    } else {
      location.href = href;
    }
  };
  const openPalette = () => { render(); palette.classList.add('open'); setTimeout(() => input?.focus(), 0); };
  const closePalette = () => { palette.classList.remove('open'); };
  $$('[data-cmd-open]').forEach(b => b.addEventListener('click', openPalette));
  window.addEventListener('keydown', e => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    if (!palette?.classList.contains('open')) return;
    if (e.key === 'Escape') closePalette();
    if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
    if (e.key === 'Enter') { e.preventDefault(); activate(); }
  });
  input?.addEventListener('input', () => render(input.value));
  palette?.addEventListener('click', e => {
    if (e.target === palette) closePalette();
    const item = e.target.closest?.('.cmdk-item[data-href]');
    if (item) activate(item);
  });

  // Active navigation with aria-current.
  const navLinks = $$('.navlinks a[href^="#"],.mobile-dock a[href^="#"]');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const setActive = (id) => {
    navLinks.forEach(a => {
      const active = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver(entries => entries.forEach(ent => { if (ent.isIntersecting) setActive(ent.target.id); }), { rootMargin: '-28% 0px -58% 0px', threshold: .01 });
    sections.forEach(s => io.observe(s));
  }

  // Final release metadata on gallery cards.
  $$('.design-card').forEach(card => {
    if (card.querySelector('.quick-meta')) return;
    const fam = card.dataset.family || 'effect';
    card.insertAdjacentHTML('beforeend', `<div class="quick-meta" aria-hidden="true"><span>${fam}</span><span>source-linked</span><span>v0.7 final</span></div>`);
  });
})();
