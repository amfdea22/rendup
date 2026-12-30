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
})();
