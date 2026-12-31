(() => {
  const CATALOG_STORAGE_KEY = 'rendup_b3_full_catalog_v1';
  window.RENDUP_B3_CATALOG = window.RENDUP_B3_CATALOG || [];
  window.RENDUP_B3_CATALOG_MAP = window.RENDUP_B3_CATALOG_MAP || {};

  function applyCatalogItems(items) {
    if (!Array.isArray(items) || !items.length) return;
    const map = {};
    const merged = [];
    items.forEach((raw) => {
      const tk = String(raw.t || raw.ticker || raw.stock || '').trim().toUpperCase();
      if (!tk) return;
      const item = {
        t: tk,
        n: String(raw.n || raw.name || tk).trim(),
        c: raw.c || raw.cls || 'FIIs',
        p: Number(raw.p ?? raw.price ?? raw.close ?? 0) || 0,
        ch: Number(raw.ch ?? raw.change ?? 0) || 0,
        v: Number(raw.v ?? raw.volume ?? 0) || 0,
        s: String(raw.s || raw.sector || raw.c || 'B3').trim(),
      };
      if (!map[tk]) {
        map[tk] = item;
        merged.push(item);
      }
    });
    window.RENDUP_B3_CATALOG = merged;
    window.RENDUP_B3_CATALOG_MAP = map;

    if (Array.isArray(window.FII_CATALOG_DATA)) {
      const existing = new Set(window.FII_CATALOG_DATA.map((f) => String(f.ticker || '').toUpperCase()));
      const inferFiiCategory = (name, sec) => {
        const up = `${name} ${sec}`.toUpperCase();
        if (up.includes('LOG') || up.includes('GALP')) return 'Logística';
        if (up.includes('SHOP') || up.includes('MALL')) return 'Shoppings';
        if (up.includes('AGRO') || up.includes('FIAGRO') || up.includes('RURAL')) return 'Fiagro';
        if (up.includes('CRI') || up.includes('RECEB') || up.includes('PAPEL') || up.includes('CRED')) return 'Papel';
        return 'Híbrido';
      };
      merged.forEach((it) => {
        if (it.c === 'FIIs' && !existing.has(it.t)) {
          existing.add(it.t);
          const cat = inferFiiCategory(it.n, it.s);
          window.FII_CATALOG_DATA.push({
            ticker: it.t,
            name: it.n,
            fullName: it.n,
            category: cat,
            segment: it.s && it.s !== 'FIIs' ? it.s : cat,
            segmento: it.s && it.s !== 'FIIs' ? it.s : cat,
            tipoFundo: cat === 'Fiagro' ? 'Fiagro' : 'FII',
            publicoAlvo: 'Investidores em Geral',
            mandato: 'Renda',
            gestao: 'Ativa',
            prazo: 'Indeterminado',
            taxaAdm: '0,90% a.a.',
            cnpj: 'Listagem B3',
            cotistas: it.v > 100000 ? 85000 : 12000,
            patrimonioLiquido: (it.p || 10) * 15000000,
            price: it.p,
            vpa: it.p > 0 ? Number((it.p * 1.05).toFixed(2)) : 10,
            dy: it.p > 0 ? 10.6 : 0,
            pvp: 0.95,
            liquidez: it.v > 0 ? `${(it.v / 1000).toFixed(0)}k` : '--',
            about: `${it.n} (${it.t}) listado na B3 na categoria ${cat}.`,
          });
        }
      });
    }
    window.dispatchEvent(new CustomEvent('rendup:b3catalog', { detail: { total: merged.length } }));
  }

  try {
    const cached = JSON.parse(localStorage.getItem(CATALOG_STORAGE_KEY) || 'null');
    if (Array.isArray(cached) && cached.length) applyCatalogItems(cached);
  } catch (_) {}

  fetch('assets/b3-catalog.json?v=2')
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (Array.isArray(data) && data.length) {
        applyCatalogItems(data);
      }
    })
    .catch(() => {});

  window.syncFullB3CatalogFromApi = async function syncFullB3CatalogFromApi() {
    const map = { ...(window.RENDUP_B3_CATALOG_MAP || {}) };
    let fetched = 0;
    for (const type of ['fund', 'stock']) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 7000);
        const res = await fetch(`https://brapi.dev/api/quote/list?type=${type}&limit=1200`, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;
        const json = await res.json();
        (json.stocks || []).forEach((r) => {
          const tk = String(r.stock || '').trim().toUpperCase();
          if (!/^[A-Z]{4}(3|4|5|6|11)$/.test(tk)) return;
          const sub = String(r.subType || '').toLowerCase();
          const cls = type === 'stock' ? 'Ações' : (sub === 'etf' ? 'ETFs' : 'FIIs');
          const price = Number(r.close || 0);
          if (price <= 0) return;
          map[tk] = {
            t: tk,
            n: String(r.name || tk).trim(),
            c: cls,
            p: Number(price.toFixed(2)),
            ch: Number(Number(r.change || 0).toFixed(2)),
            v: Number(r.volume || 0),
            s: String(r.sector || cls).trim(),
          };
          fetched += 1;
        });
      } catch (_) {}
    }
    const list = Object.values(map).sort((a, b) => (b.v || 0) - (a.v || 0) || a.t.localeCompare(b.t));
    if (list.length) {
      applyCatalogItems(list);
      try {
        localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(list));
        localStorage.setItem('rendup_b3_last_sync_ts', String(Date.now()));
      } catch (_) {}
    }
    const fiis = list.filter((x) => x.c === 'FIIs').length;
    const acoes = list.filter((x) => x.c === 'Ações').length;
    const etfs = list.filter((x) => x.c === 'ETFs').length;
    return { total: list.length, fiis, acoes, etfs, fetched };
  };

  // Auto-sincroniza cotações da B3 em segundo plano a cada 15 minutos
  try {
    const lastSync = Number(localStorage.getItem('rendup_b3_last_sync_ts') || 0);
    if (Date.now() - lastSync > 15 * 60 * 1000) {
      setTimeout(() => { window.syncFullB3CatalogFromApi().catch(() => {}); }, 800);
    }
  } catch (_) {}

  // Autocomplete universal de tickers para todas as áreas de busca do RendUP
  const GLOBAL_ETF_OPTIONS = [
    { t: 'VOO', n: 'Vanguard S&P 500 ETF (EUA)', c: 'ETFs EUA', p: 542.80 },
    { t: 'IVV', n: 'iShares Core S&P 500 ETF (EUA)', c: 'ETFs EUA', p: 593.10 },
    { t: 'QQQ', n: 'Invesco QQQ Trust Nasdaq-100 (EUA)', c: 'ETFs EUA', p: 518.40 },
    { t: 'SCHD', n: 'Schwab U.S. Dividend Equity ETF (EUA)', c: 'ETFs EUA', p: 28.15 },
    { t: 'VNQ', n: 'Vanguard Real Estate ETF (EUA)', c: 'ETFs EUA', p: 90.40 },
    { t: 'VTI', n: 'Vanguard Total Stock Market ETF (EUA)', c: 'ETFs EUA', p: 292.60 },
    { t: 'CSPX', n: 'iShares Core S&P 500 UCITS (Irlanda)', c: 'ETFs Irlanda', p: 612.30 },
    { t: 'VWRA', n: 'Vanguard FTSE All-World UCITS (Irlanda)', c: 'ETFs Irlanda', p: 138.90 },
    { t: 'EIMI', n: 'iShares Core MSCI EM IMI UCITS (Irlanda)', c: 'ETFs Irlanda', p: 34.70 },
    { t: 'IUIT', n: 'iShares S&P 500 Info Tech UCITS (Irlanda)', c: 'ETFs Irlanda', p: 34.20 },
    { t: 'VUSD', n: 'Vanguard S&P 500 UCITS Dist. (Irlanda)', c: 'ETFs Irlanda', p: 108.50 },
    { t: 'WSML', n: 'iShares MSCI World Small Cap UCITS (Irlanda)', c: 'ETFs Irlanda', p: 7.85 },
  ];

  const TARGET_INPUT_CONFIG = {
    lpAgendaSearch: { clsFilter: null },
    inputFundo: { clsFilter: 'FIIs' },
    provPaidSearch: { clsFilter: null },
    lancSearchInput: { clsFilter: null },
    expSearchInput: { clsFilter: null },
    scrQuery: { clsFilter: null },
    favTicker: { clsFilter: null },
    ptTicker: { clsFilter: null },
    comTicker: { clsFilter: null },
    agSearchInput: { clsFilter: null },
    hpSearchInput: { clsFilter: null },
    adSearchInput: { clsFilter: 'Ações' },
    etfGlobalSearch: { clsFilter: 'ETFs_GLOBAL' },
  };

  function getUniversalCatalogPool(clsFilter) {
    if (clsFilter === 'ETFs_GLOBAL') {
      const b3Etfs = (window.RENDUP_B3_CATALOG || []).filter((x) => x.c === 'ETFs');
      return [...GLOBAL_ETF_OPTIONS, ...b3Etfs];
    }
    const seen = new Set();
    const out = [];
    const pushItem = (it) => {
      const tk = String(it.t || '').toUpperCase();
      if (!tk || seen.has(tk)) return;
      if (clsFilter && it.c !== clsFilter) return;
      seen.add(tk);
      out.push(it);
    };
    (window.RENDUP_B3_CATALOG || []).forEach(pushItem);
    (window.FII_CATALOG_DATA || []).forEach((f) => pushItem({
      t: f.ticker || f.t,
      n: f.name || f.n || f.ticker,
      c: f.cls || 'FIIs',
      p: Number(f.price || 0),
    }));
    return out;
  }

  let sharedDropdownEl = null;
  let sharedOwnerInput = null;
  let sharedMatches = [];
  let sharedActiveIdx = -1;

  function ensureSharedDropdown() {
    if (sharedDropdownEl) return sharedDropdownEl;
    const el = document.createElement('div');
    el.id = 'rendupUniversalTickerDropdown';
    el.className = 'ticker-autocomplete ticker-autocomplete-floating hidden';
    el.setAttribute('role', 'listbox');
    el.setAttribute('aria-label', 'Opções de ativos');
    document.body.appendChild(el);
    sharedDropdownEl = el;
    return el;
  }

  function hideUniversalDropdown() {
    if (!sharedDropdownEl) return;
    sharedDropdownEl.classList.add('hidden');
    sharedDropdownEl.innerHTML = '';
    sharedOwnerInput = null;
    sharedMatches = [];
    sharedActiveIdx = -1;
  }

  function positionUniversalDropdown(input) {
    if (!sharedDropdownEl || !input) return;
    const rect = input.getBoundingClientRect();
    const width = Math.max(rect.width, 280);
    const left = Math.min(rect.left, Math.max(8, window.innerWidth - width - 12));
    const spaceBelow = window.innerHeight - rect.bottom;
    const top = spaceBelow >= 180 ? (rect.bottom + 4) : Math.max(8, rect.top - 230);
    sharedDropdownEl.style.left = `${Math.round(left)}px`;
    sharedDropdownEl.style.top = `${Math.round(top)}px`;
    sharedDropdownEl.style.width = `${Math.round(width)}px`;
  }

  function selectUniversalMatch(item) {
    if (!item || !sharedOwnerInput) return;
    const target = sharedOwnerInput;
    target.value = item.t;
    hideUniversalDropdown();
    target.dispatchEvent(new Event('input', { bubbles: true }));
    target.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function renderUniversalDropdown(input, clsFilter) {
    const dd = ensureSharedDropdown();
    sharedOwnerInput = input;
    const q = String(input.value || '').trim().toUpperCase();
    const pool = getUniversalCatalogPool(clsFilter);
    const filtered = pool.filter((it) => {
      if (!q) return true;
      return it.t.includes(q) || String(it.n || '').toUpperCase().includes(q);
    }).sort((a, b) => {
      const aEx = q && a.t === q ? 0 : 1;
      const bEx = q && b.t === q ? 0 : 1;
      if (aEx !== bEx) return aEx - bEx;
      const aPr = q && a.t.startsWith(q) ? 0 : 1;
      const bPr = q && b.t.startsWith(q) ? 0 : 1;
      return aPr - bPr;
    });

    sharedMatches = filtered.slice(0, q ? 60 : 20);
    sharedActiveIdx = sharedMatches.length ? 0 : -1;
    if (!sharedMatches.length) {
      hideUniversalDropdown();
      return;
    }

    dd.innerHTML = sharedMatches.map((it, idx) => `
      <button type="button" class="ticker-ac-item${idx === 0 ? ' active' : ''}" data-uac-idx="${idx}" role="option">
        <span class="ticker-ac-main">
          <strong>${it.t}</strong>
          <small>${it.n || it.t}</small>
        </span>
        <span style="display:flex;align-items:center;gap:6px;">
          ${it.p > 0 ? `<small style="color:var(--text-muted);font-weight:600;">R$ ${it.p.toFixed(2).replace('.', ',')}</small>` : ''}
          <span class="ticker-ac-badge">${it.c || 'B3'}</span>
        </span>
      </button>
    `).join('');

    positionUniversalDropdown(input);
    dd.classList.remove('hidden');

    dd.querySelectorAll('.ticker-ac-item').forEach((btn) => {
      btn.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
        const idx = Number(btn.dataset.uacIdx);
        selectUniversalMatch(sharedMatches[idx]);
      });
    });
  }

  function bindUniversalInput(input) {
    if (!input || input.dataset.uacBound === '1') return;
    const cfg = TARGET_INPUT_CONFIG[input.id];
    if (!cfg) return;
    input.dataset.uacBound = '1';
    input.setAttribute('autocomplete', 'off');

    input.addEventListener('focus', () => renderUniversalDropdown(input, cfg.clsFilter));
    input.addEventListener('click', () => renderUniversalDropdown(input, cfg.clsFilter));
    input.addEventListener('input', () => renderUniversalDropdown(input, cfg.clsFilter));
    input.addEventListener('blur', () => {
      setTimeout(() => {
        if (sharedOwnerInput === input) hideUniversalDropdown();
      }, 150);
    });
    input.addEventListener('keydown', (e) => {
      if (!sharedDropdownEl || sharedDropdownEl.classList.contains('hidden') || sharedOwnerInput !== input) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        sharedActiveIdx = Math.min(sharedMatches.length - 1, sharedActiveIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        sharedActiveIdx = Math.max(0, sharedActiveIdx - 1);
      } else if (e.key === 'Enter' && sharedActiveIdx >= 0 && sharedMatches[sharedActiveIdx]) {
        e.preventDefault();
        selectUniversalMatch(sharedMatches[sharedActiveIdx]);
        return;
      } else if (e.key === 'Escape') {
        hideUniversalDropdown();
        return;
      } else {
        return;
      }
      sharedDropdownEl.querySelectorAll('.ticker-ac-item').forEach((b, i) => {
        b.classList.toggle('active', i === sharedActiveIdx);
      });
    });
  }

  function scanAndBindUniversalInputs() {
    Object.keys(TARGET_INPUT_CONFIG).forEach((id) => {
      const el = document.getElementById(id);
      if (el) bindUniversalInput(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scanAndBindUniversalInputs);
  } else {
    scanAndBindUniversalInputs();
  }
  if (typeof MutationObserver !== 'undefined' && document.body) {
    const obs = new MutationObserver(() => scanAndBindUniversalInputs());
    obs.observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener('scroll', () => {
    if (sharedOwnerInput && sharedDropdownEl && !sharedDropdownEl.classList.contains('hidden')) {
      positionUniversalDropdown(sharedOwnerInput);
    }
  }, true);
})();
