/* Nck | Claude Hub — interações (sem dependências) */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const ROOT = doc.dataset.root || '';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  /* ---------- Menu mobile ---------- */
  const nav = $('[data-nav]');
  const toggle = $('[data-menu-toggle]');
  if (nav && toggle) {
    const set = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    toggle.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    $$('[data-menu] a').forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); toggle.focus(); } });
    window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => m.matches && set(false));
  }

  /* ---------- Copiar código ---------- */
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch { ok = false; }
      ta.remove(); return ok;
    }
  };
  let live = $('#copy-live');
  if (!live) { live = Object.assign(document.createElement('p'), { id: 'copy-live', className: 'sr-only' }); live.setAttribute('aria-live', 'polite'); document.body.appendChild(live); }
  $$('[data-copy]').forEach((btn) => {
    const label = btn.querySelector('span');
    btn.addEventListener('click', async () => {
      const code = document.getElementById(btn.dataset.copy);
      if (!code) return;
      const ok = await copyText(code.innerText.replace(/\u00a0/g, ' '));
      btn.classList.toggle('is-done', ok);
      label.textContent = ok ? 'Copiado' : 'Selecione e copie';
      live.textContent = ok ? 'Código copiado para a área de transferência.' : 'Não foi possível copiar automaticamente.';
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.classList.remove('is-done'); label.textContent = 'Copiar'; }, 1800);
    });
  });

  /* ---------- Biblioteca: busca e filtros ---------- */
  $$('[data-library]').forEach((lib) => {
    const input = $('[data-q]', lib);
    const pills = $$('[data-filter]', lib);
    const rows = $$('[data-list] > li', lib);
    const status = $('[data-status]', lib);
    const empty = $('[data-empty]', lib);
    const sync = lib.hasAttribute('data-sync-url');
    const limit = Number(lib.dataset.limit || 0);
    let cat = 'todas';

    const apply = () => {
      const terms = norm(input.value).split(/\s+/).filter(Boolean);
      const preview = limit && cat === 'todas' && !terms.length;
      let n = 0, shown = 0;
      rows.forEach((li) => {
        const okCat = cat === 'todas' || li.dataset.cat === cat;
        const okQ = terms.every((t) => li.dataset.search.includes(t));
        const match = okCat && okQ;
        if (match) n++;
        const show = match && (!preview || shown < limit);
        li.hidden = !show;
        if (show) { shown++; li.classList.add('is-in'); }
      });
      const catName = pills.find((p) => p.dataset.filter === cat)?.firstChild.textContent ?? '';
      status.textContent = preview
        ? `Mostrando ${shown} de ${n} recursos`
        : `${n} ${n === 1 ? 'recurso' : 'recursos'}${cat !== 'todas' ? ` em ${catName}` : ''}${terms.length ? ` para “${input.value.trim()}”` : ''}`;
      empty.hidden = n !== 0;
      if (sync) {
        const url = new URL(location.href);
        cat === 'todas' ? url.searchParams.delete('categoria') : url.searchParams.set('categoria', cat);
        input.value.trim() ? url.searchParams.set('q', input.value.trim()) : url.searchParams.delete('q');
        history.replaceState(null, '', url);
      }
    };
    const setCat = (id) => {
      cat = pills.some((p) => p.dataset.filter === id) ? id : 'todas';
      pills.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.filter === cat)));
      apply();
    };
    pills.forEach((p) => p.addEventListener('click', () => setCat(p.dataset.filter)));
    input.addEventListener('input', apply);
    $('[data-reset]', lib)?.addEventListener('click', () => { input.value = ''; setCat('todas'); input.focus(); });

    if (sync) {
      const params = new URLSearchParams(location.search);
      if (params.get('q')) input.value = params.get('q');
      setCat(params.get('categoria') || 'todas');
    } else apply();
  });

  /* ---------- Busca global (paleta) ---------- */
  const pal = $('[data-palette]');
  if (pal) {
    const input = $('[data-palette-input]', pal);
    const results = $('[data-palette-results]', pal);
    const index = window.__NCK_INDEX || [];
    let items = [];
    let sel = 0;
    let opener = null;
    const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    const render = () => {
      const terms = norm(input.value).split(/\s+/).filter(Boolean);
      items = (terms.length ? index.filter((it) => terms.every((t) => it.s.includes(t) || norm(it.t).includes(t))) : index.filter((it) => it.k === 'Guia' || it.k === 'Página')).slice(0, 12);
      sel = 0;
      if (!items.length) {
        results.innerHTML = `<li class="palette__none" role="option" aria-disabled="true">Nenhum resultado para “${escHtml(input.value.trim())}”.</li>`;
        input.removeAttribute('aria-activedescendant');
        return;
      }
      results.innerHTML = items
        .map((it, i) => `<li class="palette__item" role="presentation"><a id="pal-${i}" role="option" href="${ROOT}${it.u}" aria-selected="${i === 0}"><span class="palette__t">${escHtml(it.t)}</span><span class="palette__d">${escHtml(it.d)}</span><span class="palette__k">${escHtml(it.k)}</span></a></li>`)
        .join('');
      input.setAttribute('aria-activedescendant', 'pal-0');
    };
    const move = (d) => {
      if (!items.length) return;
      const links = $$('a', results);
      links[sel]?.setAttribute('aria-selected', 'false');
      sel = (sel + d + links.length) % links.length;
      links[sel].setAttribute('aria-selected', 'true');
      links[sel].scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', links[sel].id);
    };
    const open = () => {
      opener = document.activeElement;
      pal.hidden = false;
      document.body.style.overflow = 'hidden';
      input.value = '';
      render();
      input.focus();
      requestAnimationFrame(() => input.focus());
    };
    const close = () => {
      pal.hidden = true;
      document.body.style.overflow = '';
      opener?.focus?.();
    };
    $$('[data-open-search]').forEach((b) => b.addEventListener('click', open));
    $$('[data-close-search]', pal).forEach((b) => b.addEventListener('click', close));
    input.addEventListener('input', render);
    pal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter' && document.activeElement === input) {
        const a = $$('a', results)[sel];
        if (a) { e.preventDefault(); location.href = a.href; }
      } else if (e.key === 'Tab') {
        const f = [input, ...$$('a, button', pal).filter((x) => !x.closest('[hidden]') && x.offsetParent !== null)];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); pal.hidden ? open() : close(); }
      else if (e.key === '/' && !typing && pal.hidden) { e.preventDefault(); open(); }
    });
  }

  /* ---------- Sumário do guia ---------- */
  const tocLinks = $$('[data-toc-link]');
  if (tocLinks.length) {
    const details = $('[data-toc]');
    const mq = window.matchMedia('(max-width: 960px)');
    const syncOpen = () => { if (details) details.open = !mq.matches; };
    syncOpen();
    mq.addEventListener('change', syncOpen);
    tocLinks.forEach((a) => a.addEventListener('click', () => { if (mq.matches && details) details.open = false; }));
    const map = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const setActive = (id) => tocLinks.forEach((a) => {
      const on = a === map.get(id);
      a.classList.toggle('is-active', on);
      on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
    });
    const sections = $$('[data-toc-section]');
    const onScroll = () => {
      let current = sections[0]?.id;
      for (const s of sections) if (s.getBoundingClientRect().top < 180) current = s.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Expressões do avatar ---------- */
  $$('.about').forEach((box) => {
    const target = $('[data-expr-target]', box);
    const btns = $$('[data-expr]', box);
    btns.forEach((b) => b.addEventListener('click', () => {
      target.src = b.dataset.expr;
      btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
  });

  /* ---------- Revelação ao rolar ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('is-in'));

  /* ---------- Paralaxe do hero (só ponteiro fino, sem movimento reduzido) ---------- */
  const stage = $('[data-parallax]');
  if (stage && window.matchMedia('(pointer: fine)').matches && !reduceMotion.matches) {
    const layers = $$('[data-depth]', stage);
    let raf = 0, tx = 0, ty = 0;
    const paint = () => {
      raf = 0;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth) / 100;
        l.style.translate = `${(tx * d * 40).toFixed(2)}px ${(ty * d * 40).toFixed(2)}px`;
      });
    };
    const hero = stage.closest('.hero') || stage;
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(paint);
    });
    hero.addEventListener('pointerleave', () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(paint); });
  }
})();
