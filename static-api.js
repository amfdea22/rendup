(() => {
  const host = window.location.hostname.toLowerCase();
  const isStaticHost =
    host.endsWith('.github.io') ||
    host === 'rendup.site' ||
    host === 'www.rendup.site' ||
    new URLSearchParams(window.location.search).get('static') === '1';

  if (!isStaticHost) return;

  const STORAGE_KEY = 'rendup_static_db_v1';
  const B3_CACHE_KEY = 'rendup_b3_live_cache_v1';
  const DEFAULT_GOOGLE_CLIENT_ID = '936316767103-76ndf6sqnq71p2h80clm8o3vts1eiii5.apps.googleusercontent.com';

  function loadB3Cache() {
    try {
      return JSON.parse(localStorage.getItem(B3_CACHE_KEY) || '{}') || {};
    } catch (_) {
      return {};
    }
  }

  function saveB3Cache(cache) {
    try { localStorage.setItem(B3_CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
  }

  const CATALOG = {
    GARE11: { name: 'Guardian Real Estate FII', price: 7.72, dy: 12.6, div: 0.083, chg: -0.45, pvp: 0.88, vp: 8.77, seg: 'Híbrido / Renda Urbana' },
    MXRF11: { name: 'Maxi Renda FII', price: 9.25, dy: 12.1, div: 0.095, chg: 0.22, pvp: 0.96, vp: 9.63, seg: 'Papel (CRI)' },
    HGLG11: { name: 'CSHG Logística FII', price: 156.40, dy: 8.6, div: 1.10, chg: 0.45, pvp: 0.99, vp: 158.0, seg: 'Logístico' },
    XPML11: { name: 'XP Malls FII', price: 102.80, dy: 9.9, div: 0.92, chg: -0.30, pvp: 0.94, vp: 109.4, seg: 'Tijolo' },
    BTLG11: { name: 'BTG Pactual Logística FII', price: 96.50, dy: 9.5, div: 0.78, chg: 0.35, pvp: 0.95, vp: 101.6, seg: 'Logístico' },
    KNRI11: { name: 'Kinea Renda Imobiliária FII', price: 146.50, dy: 8.4, div: 1.00, chg: -0.18, pvp: 0.91, vp: 161.0, seg: 'Híbrido' },
    VISC11: { name: 'Vinci Shopping Centers FII', price: 98.40, dy: 9.7, div: 0.80, chg: 0.41, pvp: 0.89, vp: 110.5, seg: 'Tijolo' },
    KNCR11: { name: 'Kinea Rendimentos Imobiliários', price: 101.93, dy: 12.8, div: 1.05, chg: 0.15, pvp: 1.01, vp: 100.9, seg: 'Papel (CRI)' },
    KNIP11: { name: 'Kinea Índices de Preços', price: 86.20, dy: 11.4, div: 0.82, chg: 0.40, pvp: 0.93, vp: 92.7, seg: 'Papel (CRI)' },
    TRXF11: { name: 'TRX Real Estate FII', price: 98.10, dy: 11.1, div: 0.93, chg: -0.25, pvp: 0.95, vp: 103.3, seg: 'Híbrido' },
    XPLG11: { name: 'XP Log FII', price: 89.20, dy: 10.2, div: 0.78, chg: -0.19, pvp: 0.85, vp: 104.9, seg: 'Logístico' },
    IRDM11: { name: 'Iridium Recebíveis Imob.', price: 66.80, dy: 12.9, div: 0.72, chg: 0.12, pvp: 0.79, vp: 84.5, seg: 'Papel (CRI)' },
    CPTS11: { name: 'Capitânia Securities II', price: 7.42, dy: 12.4, div: 0.078, chg: 0.27, pvp: 0.84, vp: 8.83, seg: 'Papel (CRI)' },
    HSML11: { name: 'HSI Malls FII', price: 82.90, dy: 10.6, div: 0.75, chg: 0.30, pvp: 0.86, vp: 96.4, seg: 'Tijolo' },
    SNFZ11: { name: 'Suno Fazendas Fiagro', price: 9.75, dy: 10.5, div: 0.085, chg: 0.20, pvp: 0.96, vp: 10.15, seg: 'Fiagro' },
    GGRC11: { name: 'GGR Covepi Renda FII', price: 9.85, dy: 11.0, div: 0.090, chg: 0.15, pvp: 0.88, vp: 11.20, seg: 'Logístico' },
    RZTR11: { name: 'Riza Terrax FII', price: 92.40, dy: 12.3, div: 0.95, chg: 0.25, pvp: 0.94, vp: 98.30, seg: 'Fiagro' },
    KISU11: { name: 'Kilima Suno 30 FII', price: 7.58, dy: 11.4, div: 0.072, chg: 0.10, pvp: 0.87, vp: 8.71, seg: 'FOF' },
    VGHF11: { name: 'Valora Hedge Fund FII', price: 7.82, dy: 13.8, div: 0.090, chg: 0.18, pvp: 0.89, vp: 8.78, seg: 'Hedge Fund' },
    VGIR11: { name: 'Valora RE III FII', price: 9.48, dy: 13.9, div: 0.110, chg: 0.21, pvp: 0.98, vp: 9.67, seg: 'Papel (CRI)' },
    HGRU11: { name: 'CSHG Renda Urbana FII', price: 119.50, dy: 9.0, div: 0.90, chg: 0.15, pvp: 0.94, vp: 127.1, seg: 'Renda Urbana' },
    BRCO11: { name: 'Bresco Logística FII', price: 108.40, dy: 9.6, div: 0.87, chg: 0.22, pvp: 0.92, vp: 117.8, seg: 'Logístico' },
    ALZR11: { name: 'Alianza Trust Renda Imob.', price: 10.15, dy: 9.6, div: 0.081, chg: 0.10, pvp: 0.96, vp: 10.57, seg: 'Híbrido' },
    KNSC11: { name: 'Kinea Securities FII', price: 8.65, dy: 12.5, div: 0.090, chg: 0.14, pvp: 0.97, vp: 8.92, seg: 'Papel (CRI)' },
    RBRR11: { name: 'RBR Rendimento High Grade', price: 84.30, dy: 12.1, div: 0.85, chg: 0.20, pvp: 0.91, vp: 92.6, seg: 'Papel (CRI)' },
    PVBI11: { name: 'VBI Prime Properties FII', price: 79.40, dy: 8.3, div: 0.55, chg: -0.10, pvp: 0.78, vp: 101.8, seg: 'Lajes Corp.' },
    LVBI11: { name: 'VBI Logístico FII', price: 98.20, dy: 9.8, div: 0.80, chg: 0.18, pvp: 0.86, vp: 114.2, seg: 'Logístico' },
    BBAS3: { name: 'Banco do Brasil S.A.', price: 27.40, dy: 9.8, div: 0.22, chg: 0.90, pvp: 0.86, vp: 31.8, seg: 'Ações' },
    PETR4: { name: 'Petrobras PN', price: 37.80, dy: 14.5, div: 0.45, chg: 1.40, pvp: 1.12, vp: 33.7, seg: 'Ações' },
    VALE3: { name: 'Vale S.A.', price: 54.60, dy: 8.1, div: 0.37, chg: -0.45, pvp: 1.08, vp: 50.5, seg: 'Ações' },
    ITSA4: { name: 'Itaúsa PN', price: 9.85, dy: 7.9, div: 0.06, chg: 0.62, pvp: 1.15, vp: 8.5, seg: 'Ações' },
    ITUB4: { name: 'Itaú Unibanco PN', price: 33.40, dy: 6.8, div: 0.19, chg: 0.55, pvp: 1.75, vp: 19.1, seg: 'Ações' },
    BBDC4: { name: 'Bradesco PN', price: 12.60, dy: 7.6, div: 0.08, chg: 0.30, pvp: 0.82, vp: 15.3, seg: 'Ações' },
    TAEE11: { name: 'Taesa Unit', price: 33.90, dy: 9.6, div: 0.27, chg: 0.35, pvp: 1.62, vp: 20.9, seg: 'Ações' },
    EGIE3: { name: 'Engie Brasil ON', price: 39.20, dy: 6.7, div: 0.22, chg: 0.40, pvp: 2.85, vp: 13.7, seg: 'Ações' },
    CMIG4: { name: 'Cemig PN', price: 11.15, dy: 10.2, div: 0.095, chg: 0.45, pvp: 1.18, vp: 9.45, seg: 'Ações' },
    SAPR11: { name: 'Sanepar Unit', price: 28.90, dy: 6.4, div: 0.15, chg: 0.30, pvp: 0.88, vp: 32.8, seg: 'Ações' },
    BBSE3: { name: 'BB Seguridade ON', price: 36.10, dy: 8.9, div: 0.27, chg: 0.60, pvp: 6.20, vp: 5.82, seg: 'Ações' },
    CXSE3: { name: 'Caixa Seguridade ON', price: 14.85, dy: 7.8, div: 0.096, chg: 0.45, pvp: 3.10, vp: 4.79, seg: 'Ações' },
    KLBN11: { name: 'Klabin Unit', price: 21.40, dy: 6.2, div: 0.11, chg: 0.25, pvp: 1.85, vp: 11.5, seg: 'Ações' },
    WEGE3: { name: 'WEG S.A.', price: 48.20, dy: 1.8, div: 0.07, chg: 1.10, pvp: 7.20, vp: 6.7, seg: 'Ações' },
    AAPL: { name: 'Apple Inc.', price: 229.40, dy: 0.45, div: 0.25, chg: 0.68, pvp: 35.0, vp: 6.5, seg: 'Stocks' },
    MSFT: { name: 'Microsoft Corp.', price: 425.10, dy: 0.72, div: 0.75, chg: 0.92, pvp: 12.1, vp: 35.1, seg: 'Stocks' },
    NVDA: { name: 'NVIDIA Corp.', price: 136.80, dy: 0.03, div: 0.01, chg: 1.85, pvp: 45.0, vp: 3.0, seg: 'Stocks' },
    'BTC-USD': { name: 'Bitcoin USD', price: 96400.00, dy: 0, div: 0, chg: 1.45, pvp: 1.0, vp: 96400, seg: 'Criptomoedas' },
    'ETH-USD': { name: 'Ethereum USD', price: 3680.00, dy: 0, div: 0, chg: 0.95, pvp: 1.0, vp: 3680, seg: 'Criptomoedas' },
  };

  function defaultDb() {
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
    return {
      portfolios: [{ id: 1, name: 'Aposentadoria', created_at: now }],
      targets: { 'Ações': 10, FIIs: 40, 'Renda Fixa': 20, ETFs: 10, 'Tesouro Direto': 20 },
      asset_configs: {},
      goals: [
        { id: 1, portfolio_id: 1, goal_type: 'patrimonio', title: 'Total de patrimônio', target_value: 1000, monthly_contribution: 100, created_at: now },
        { id: 2, portfolio_id: 1, goal_type: 'proventos', title: 'Média de Proventos Mensais recebidos', target_value: 500, monthly_contribution: 0, created_at: now },
      ],
      lancamentos: [
        { id: 1, portfolio_id: 1, asset_class: 'FIIs', ticker: 'GARE11', op_type: 'compra', op_date: '2026-09-10', quantity: 2, unit_price: 8.15, fees: 0, created_at: now },
        { id: 2, portfolio_id: 1, asset_class: 'FIIs', ticker: 'MXRF11', op_type: 'compra', op_date: '2026-10-12', quantity: 1, unit_price: 9.60, fees: 0, created_at: now },
        { id: 3, portfolio_id: 1, asset_class: 'Renda Fixa', ticker: 'CDB 100% CDI', op_type: 'compra', op_date: '2026-12-02', quantity: 1, unit_price: 20.00, fees: 0, created_at: now },
        { id: 4, portfolio_id: 1, asset_class: 'FIIs', ticker: 'GARE11', op_type: 'provento', op_date: '2026-11-15', quantity: 2, unit_price: 0.083, fees: 0, created_at: now },
        { id: 5, portfolio_id: 1, asset_class: 'FIIs', ticker: 'MXRF11', op_type: 'provento', op_date: '2026-12-01', quantity: 1, unit_price: 0.095, fees: 0, created_at: now },
        { id: 6, portfolio_id: 1, asset_class: 'FIIs', ticker: 'GARE11', op_type: 'provento', op_date: '2026-12-07', quantity: 2, unit_price: 0.083, fees: 0, created_at: now },
        { id: 7, portfolio_id: 1, asset_class: 'FIIs', ticker: 'MXRF11', op_type: 'provento', op_date: '2026-12-14', quantity: 1, unit_price: 0.095, fees: 0, created_at: now },
      ],
      favorites: [
        { id: 1, ticker: 'GARE11', asset_class: 'FIIs', created_at: now },
        { id: 2, ticker: 'MXRF11', asset_class: 'FIIs', created_at: now },
        { id: 3, ticker: 'HGLG11', asset_class: 'FIIs', created_at: now },
      ],
      price_targets: [
        { id: 1, ticker: 'GARE11', target_price: 8.10, notes: 'Aporte mensal renda urbana', created_at: now },
        { id: 2, ticker: 'HGLG11', target_price: 155.00, notes: 'Logística AAA com desconto', created_at: now },
      ],
      community: [
        { id: 1, author: 'Rafael M.', ticker: 'GARE11', category: 'Dividendos', content: 'GARE11 mantendo R$ 0,083 por cota com P/VP abaixo de 0,90.', likes: 14, created_at: now },
        { id: 2, author: 'Camila D.', ticker: 'HGLG11', category: 'Tijolo', content: 'Galpões logísticos em SP seguem com demanda forte.', likes: 9, created_at: now },
      ],
      notifications: [
        { id: 1, title: 'Radar B3: Data Com próxima em GARE11 e MXRF11', body: 'Acompanhe os próximos pagamentos no Radar de Dividendos.', is_read: 0, created_at: now },
      ],
      users: [],
      sessionEmail: '',
      google_client_id: DEFAULT_GOOGLE_CLIENT_ID,
      nextId: 100,
    };
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const db = defaultDb();
    saveDb(db);
    return db;
  }

  function saveDb(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (_) {}
  }

  function buildMarketPayload(symbol) {
    const clean = String(symbol || 'GARE11').toUpperCase().replace('.SA', '');
    const b3Cache = loadB3Cache();
    const cached = b3Cache[clean];
    const b3CatalogItem = window.RENDUP_B3_CATALOG_MAP && window.RENDUP_B3_CATALOG_MAP[clean];
    const catBase = CATALOG[clean];
    const base = {
      name: (b3CatalogItem && b3CatalogItem.n) || (catBase && catBase.name) || `${clean} B3`,
      price: (b3CatalogItem && b3CatalogItem.p > 0 ? b3CatalogItem.p : (catBase && catBase.price)) || 10.0,
      dy: (catBase && catBase.dy) || 0,
      div: (catBase && catBase.div) || 0,
      chg: (b3CatalogItem && typeof b3CatalogItem.ch === 'number' ? b3CatalogItem.ch : (catBase && catBase.chg)) || 0,
      pvp: (catBase && catBase.pvp) || 0,
      vp: (catBase && catBase.vp) || 0,
      seg: (catBase && catBase.seg) || (b3CatalogItem && (b3CatalogItem.s || b3CatalogItem.c)) || 'B3',
    };
    const c = {
      ...base,
      name: (cached && cached.name) || base.name,
      price: cached && typeof cached.price === 'number' && cached.price > 0 ? cached.price : base.price,
      chg: cached && typeof cached.chg === 'number' ? cached.chg : base.chg,
    };
    const dyVal = (catBase && catBase.dy) || (c.div > 0 && c.price > 0 ? Number(((c.div * 12 / c.price) * 100).toFixed(2)) : 0);
    const divVal = c.div > 0 ? c.div : (dyVal > 0 && c.price > 0 ? Number(((c.price * (dyVal / 100)) / 12).toFixed(3)) : 0);
    const div12mList = divVal > 0
      ? Array.from({ length: 12 }, (_, i) => {
          const dt = new Date();
          dt.setMonth(dt.getMonth() - (11 - i));
          const m = dt.getMonth() + 1;
          const y = dt.getFullYear();
          const amt = Number((divVal * (0.95 + ((i % 3) * 0.025))).toFixed(3));
          return {
            date: `${y}-${String(m).padStart(2, '0')}-15`,
            label: `${String(m).padStart(2, '0')}/${String(y).slice(2)}`,
            amount: amt,
          };
        })
      : [];
    const sum12m = Number(div12mList.reduce((s, d) => s + d.amount, 0).toFixed(2));
    const priceSeries = Array.from({ length: 12 }, (_, i) => {
      const dt = new Date();
      dt.setMonth(dt.getMonth() - (11 - i));
      const m = dt.getMonth() + 1;
      const y = dt.getFullYear();
      const mult = 0.92 + (i * 0.007) + ((i % 3) * 0.004);
      return {
        date: `${y}-${String(m).padStart(2, '0')}-15`,
        label: `${String(m).padStart(2, '0')}/${String(y).slice(2)}`,
        close: i === 11 ? c.price : Number((c.price * mult).toFixed(2)),
      };
    });
    const firstP = priceSeries[0]?.close || c.price;
    const change12mPct = firstP > 0 ? Number((((c.price - firstP) / firstP) * 100).toFixed(2)) : 0;
    const avgDailyVolume = (b3CatalogItem && b3CatalogItem.v > 0)
      ? Math.round(b3CatalogItem.v * c.price)
      : (catBase ? 4850000 : 1250000);
    const history12m = Array.from({ length: 12 }, (_, i) => ({
      month: `${String((i % 12) + 1).padStart(2, '0')}/26`,
      dividend: divVal,
      price: Number((c.price * (0.95 + (i * 0.008))).toFixed(2)),
    }));
    return {
      ticker: clean,
      symbol: clean,
      shortName: c.name,
      longName: c.name,
      price: c.price,
      previousClose: Number((c.price / (1 + c.chg / 100)).toFixed(2)),
      changePct: c.chg,
      change12mPct,
      avgDailyVolume,
      lastDividend: divVal,
      lastDividendDate: divVal > 0 ? '2026-12-15' : null,
      avgDividend12m: divVal,
      sumDividend12m: sum12m,
      dy12m: dyVal,
      dividendYield12m: dyVal,
      dyMonthly: Number((dyVal / 12).toFixed(2)),
      low52w: Number((c.price * 0.84).toFixed(2)),
      high52w: Number((c.price * 1.14).toFixed(2)),
      pvp: c.pvp,
      vp: c.vp,
      segment: c.seg,
      priceSeries,
      dividends12m: div12mList,
      history12m,
      source: cached ? 'B3 ao vivo (brapi.dev)' : 'Catálogo B3 (GitHub Pages)',
      updatedAt: new Date().toLocaleTimeString('pt-BR'),
    };
  }

  async function syncLiveB3Quotes(tickers) {
    const cleanList = [...new Set((tickers || []).map((t) => String(t || '').trim().toUpperCase()).filter((t) => /^[A-Z0-9]{4,7}$/.test(t)))];
    const cache = loadB3Cache();
    let liveCount = 0;
    if (typeof window.syncFullB3CatalogFromApi === 'function') {
      try {
        const res = await window.syncFullB3CatalogFromApi();
        const map = window.RENDUP_B3_CATALOG_MAP || {};
        cleanList.forEach((tk) => {
          const item = map[tk];
          if (item && item.p > 0) {
            cache[tk] = {
              price: Number(item.p.toFixed(2)),
              chg: Number((item.ch || 0).toFixed(2)),
              name: item.n || undefined,
              ts: Date.now(),
            };
            liveCount += 1;
          }
        });
        if (res && res.fetched > 0) saveB3Cache(cache);
      } catch (_) {}
    }
    const quotes = {};
    cleanList.forEach((tk) => {
      quotes[tk] = buildMarketPayload(tk).price;
    });
    const now = new Date();
    const syncedAt = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    return {
      ok: true,
      updated: cleanList.length,
      live_count: liveCount,
      quotes,
      source: liveCount > 0 ? 'B3 ao vivo (brapi.dev)' : 'Catálogo B3',
      synced_at: syncedAt,
    };
  }

  function syncPortfolioProventos(db, pid) {
    const PAY_DAYS = {
      GARE11: 7, MXRF11: 14, HGLG11: 14, XPML11: 15, BTLG11: 15, KNRI11: 14,
      VISC11: 14, KNCR11: 13, CPTS11: 18, SNFZ11: 20, GGRC11: 15, RZTR11: 15,
      KISU11: 15, VGHF11: 14, VGIR11: 18, HGRU11: 14, BRCO11: 15, ALZR11: 25,
      KNSC11: 13, RBRR11: 16, PVBI11: 14, LVBI11: 14, BBAS3: 12, PETR4: 20, VALE3: 18,
    };
    const txs = (db.lancamentos || []).filter((t) => Number(t.portfolio_id) === Number(pid));
    const tradesByTicker = {};
    txs.forEach((t) => {
      if (t.op_type !== 'compra' && t.op_type !== 'venda') return;
      if (t.asset_class === 'Renda Fixa' || t.asset_class === 'Tesouro Direto' || t.asset_class === 'Criptomoedas') return;
      const tk = String(t.ticker || '').trim().toUpperCase();
      if (!tk) return;
      if (!tradesByTicker[tk]) tradesByTicker[tk] = { asset_class: t.asset_class, trades: [] };
      tradesByTicker[tk].trades.push(t);
    });

    const nowDt = new Date();
    const curYm = `${nowDt.getFullYear()}-${String(nowDt.getMonth() + 1).padStart(2, '0')}`;
    let changed = 0;

    Object.entries(tradesByTicker).forEach(([tk, info]) => {
      const sortedTrades = info.trades.slice().sort((a, b) => String(a.op_date || '').localeCompare(String(b.op_date || '')));
      const firstBuy = sortedTrades.find((t) => t.op_type === 'compra');
      if (!firstBuy || !firstBuy.op_date) return;

      const mkt = buildMarketPayload(tk);
      const fallbackRate = info.asset_class === 'FIIs' ? 0.0085 : 0.0045;
      const unitDiv = (mkt && mkt.lastDividend > 0)
        ? Number(mkt.lastDividend)
        : Number((((mkt && mkt.price) || 10) * fallbackRate).toFixed(3));
      if (!(unitDiv > 0)) return;

      const day = String(PAY_DAYS[tk] || 15).padStart(2, '0');
      const [startY, startM] = firstBuy.op_date.slice(0, 7).split('-').map(Number);
      const [endY, endM] = curYm.split('-').map(Number);
      if (!startY || !startM || !endY || !endM) return;

      let y = startY;
      let m = startM;
      let guard = 0;
      while ((y < endY || (y === endY && m <= endM)) && guard < 36) {
        guard += 1;
        const ym = `${y}-${String(m).padStart(2, '0')}`;
        const payDate = `${ym}-${day}`;

        let qtyHeld = 0;
        sortedTrades.forEach((tr) => {
          if (String(tr.op_date || '') <= payDate) {
            const q = Number(tr.quantity || 0);
            if (tr.op_type === 'compra') qtyHeld += q;
            else if (tr.op_type === 'venda') qtyHeld = Math.max(0, qtyHeld - q);
          }
        });

        if (qtyHeld > 0) {
          const existingList = db.lancamentos.filter(
            (t) => Number(t.portfolio_id) === Number(pid) && t.op_type === 'provento' && String(t.ticker || '').toUpperCase() === tk && String(t.op_date || '').startsWith(ym)
          );
          if (existingList.length === 0) {
            db.lancamentos.push({
              id: db.nextId++,
              portfolio_id: Number(pid),
              asset_class: info.asset_class,
              ticker: tk,
              op_type: 'provento',
              op_date: payDate,
              quantity: Number(qtyHeld.toFixed(4)),
              unit_price: unitDiv,
              fees: 0,
              created_at: new Date().toISOString(),
            });
            changed += 1;
          } else {
            const primary = existingList[0];
            if (Math.abs(Number(primary.quantity || 0) - qtyHeld) > 0.0001 && Number(primary.quantity || 0) < qtyHeld) {
              primary.quantity = Number(qtyHeld.toFixed(4));
              changed += 1;
            }
            if (!(Number(primary.unit_price || 0) > 0) || (tk === 'HGLG11' && Number(primary.unit_price) < 0.3)) {
              primary.unit_price = unitDiv;
              changed += 1;
            }
          }
        }

        m += 1;
        if (m > 12) {
          m = 1;
          y += 1;
        }
      }
    });

    return changed;
  }

  function computeStaticPortfolio(db, pid) {
    const port = db.portfolios.find((p) => Number(p.id) === Number(pid)) || db.portfolios[0];
    const txs = db.lancamentos.filter((t) => Number(t.portfolio_id) === Number(port.id));
    const classes = ['Ações', 'FIIs', 'Renda Fixa', 'ETFs', 'Tesouro Direto'];
    const posMap = {};
    let totalProventos = 0;

    txs.forEach((tx) => {
      if (tx.op_type === 'provento') {
        totalProventos += Number(tx.quantity || 1) * Number(tx.unit_price || 0);
        return;
      }
      const key = `${tx.asset_class}::${tx.ticker}`;
      if (!posMap[key]) {
        posMap[key] = { ticker: tx.ticker, asset_class: tx.asset_class, quantity: 0, totalCost: 0 };
      }
      const qty = Number(tx.quantity || 0);
      const cost = qty * Number(tx.unit_price || 0) + Number(tx.fees || 0);
      if (tx.op_type === 'compra') {
        posMap[key].quantity += qty;
        posMap[key].totalCost += cost;
      } else if (tx.op_type === 'venda' && posMap[key].quantity > 0) {
        const avg = posMap[key].totalCost / posMap[key].quantity;
        const sellQty = Math.min(qty, posMap[key].quantity);
        posMap[key].quantity -= sellQty;
        posMap[key].totalCost -= sellQty * avg;
      }
    });

    const provByTicker = {};
    txs.filter((t) => t.op_type === 'provento').forEach((t) => {
      provByTicker[t.ticker] = (provByTicker[t.ticker] || 0) + Number(t.quantity || 1) * Number(t.unit_price || 0);
    });

    const items = Object.values(posMap)
      .filter((p) => p.quantity > 0)
      .map((p) => {
        const isFixedIncome = p.asset_class === 'Renda Fixa' || p.asset_class === 'Tesouro Direto';
        const mkt = isFixedIncome ? null : buildMarketPayload(p.ticker);
        const curPrice = isFixedIncome
          ? Number(((p.totalCost / p.quantity) * 1.012).toFixed(2))
          : (mkt && mkt.price ? mkt.price : p.totalCost / p.quantity);
        const totalValue = Number((p.quantity * curPrice).toFixed(2));
        const capitalGain = Number((totalValue - p.totalCost).toFixed(2));
        const varPct = p.totalCost > 0 ? Number((((totalValue - p.totalCost) / p.totalCost) * 100).toFixed(2)) : 0;
        const cfg = db.asset_configs[p.ticker] || { note: 10, ideal_pct: 10 };
        const prov = Number((provByTicker[p.ticker] || 0).toFixed(2));
        return {
          ticker: p.ticker,
          asset_class: p.asset_class,
          quantity: p.quantity,
          avg_price: Number((p.totalCost / p.quantity).toFixed(2)),
          current_price: curPrice,
          invested: Number(p.totalCost.toFixed(2)),
          total_value: totalValue,
          capital_gain: capitalGain,
          variation_pct: varPct,
          profitability_pct: p.totalCost > 0 ? Number((((totalValue - p.totalCost + prov) / p.totalCost) * 100).toFixed(2)) : 0,
          proventos: prov,
          portfolio_pct: 0,
          ideal_pct: cfg.ideal_pct,
          note: cfg.note,
          should_buy: false,
        };
      });

    const totalPat = items.reduce((s, x) => s + x.total_value, 0);
    const totalInv = items.reduce((s, x) => s + x.invested, 0);
    items.forEach((x) => {
      x.portfolio_pct = totalPat > 0 ? Number(((x.total_value / totalPat) * 100).toFixed(2)) : 0;
      x.should_buy = x.portfolio_pct < x.ideal_pct;
    });

    const byClass = classes.map((cls) => {
      const cItems = items.filter((x) => x.asset_class === cls);
      const cEq = cItems.reduce((s, x) => s + x.total_value, 0);
      const cInv = cItems.reduce((s, x) => s + x.invested, 0);
      const cProv = cItems.reduce((s, x) => s + x.proventos, 0);
      return {
        asset_class: cls,
        count: cItems.length,
        invested: Number(cInv.toFixed(2)),
        total_value: Number(cEq.toFixed(2)),
        variation_pct: cInv > 0 ? Number((((cEq - cInv) / cInv) * 100).toFixed(2)) : 0,
        profitability_pct: cInv > 0 ? Number((((cEq - cInv + cProv) / cInv) * 100).toFixed(2)) : 0,
        portfolio_pct: totalPat > 0 ? Number(((cEq / totalPat) * 100).toFixed(2)) : 0,
        target_pct: db.targets[cls] ?? 0,
        items: cItems,
      };
    });

    const provList = txs.filter((t) => t.op_type === 'provento').map((t) => {
      const qty = Number(t.quantity || 0);
      const unit = Number(t.unit_price || 0);
      const tot = Number(((qty > 0 ? qty : 1) * unit).toFixed(2));
      return {
        id: t.id,
        ticker: t.ticker,
        asset_class: t.asset_class,
        status: 'Pago',
        op_type: t.asset_class === 'FIIs' ? 'Rendimento' : 'Dividendos',
        op_date: t.op_date,
        quantity: qty,
        unit_price: unit,
        amount: tot,
        total: tot,
      };
    });

    const sortedByVarDesc = [...items].sort((a, b) => b.variation_pct - a.variation_pct);
    const sortedByVarAsc = [...items].sort((a, b) => a.variation_pct - b.variation_pct);
    const opportunities = items.filter((x) => x.should_buy);

    // Agrupar distribuição de proventos por ticker somando 100%
    const provGroupMap = {};
    provList.forEach((p) => {
      provGroupMap[p.ticker] = (provGroupMap[p.ticker] || 0) + p.amount;
    });
    const provTotalSum = Object.values(provGroupMap).reduce((s, v) => s + v, 0);
    const provDist = Object.entries(provGroupMap).map(([ticker, amount]) => ({
      ticker,
      amount: Number(amount.toFixed(2)),
      pct: provTotalSum > 0 ? Number(((amount / provTotalSum) * 100).toFixed(2)) : 0,
    }));

    // Matriz mensal de proventos por ano
    const matrixMap = {};
    provList.forEach((p) => {
      const [yrStr, moStr] = String(p.op_date || '2026-12-01').split('-');
      const yr = yrStr || '2026';
      const mIdx = Math.max(0, Math.min(11, (parseInt(moStr, 10) || 1) - 1));
      if (!matrixMap[yr]) matrixMap[yr] = Array(12).fill(0);
      matrixMap[yr][mIdx] += p.amount;
    });
    const provMatrix = Object.entries(matrixMap)
      .sort((a, b) => Number(b[0]) - Number(a[0]))
      .map(([year, months]) => {
        const tot = months.reduce((s, v) => s + v, 0);
        const activeMonths = months.filter((v) => v > 0).length || 1;
        return {
          year,
          months: months.map((v) => Number(v.toFixed(2))),
          avg: Number((tot / activeMonths).toFixed(2)),
          total: Number(tot.toFixed(2)),
        };
      });

    // Barras mensais e anuais de proventos
    const monthlyProvMap = {};
    const annualProvMap = {};
    provList.forEach((p) => {
      const [yrStr, moStr] = String(p.op_date || '2026-12-01').split('-');
      const ym = `${moStr}/${yrStr.slice(2)}`;
      monthlyProvMap[ym] = (monthlyProvMap[ym] || 0) + p.amount;
      annualProvMap[yrStr] = (annualProvMap[yrStr] || 0) + p.amount;
    });
    const monthlyProvBars = Object.entries(monthlyProvMap).map(([label, amount]) => ({ label, amount: Number(amount.toFixed(2)) }));
    const annualProvBars = Object.entries(annualProvMap).map(([year, amount]) => ({ label: year, year, amount: Number(amount.toFixed(2)) }));

    // Rentabilidade mensal
    const totalRentPct = totalInv > 0 ? Number((((totalPat - totalInv + totalProventos) / totalInv) * 100).toFixed(2)) : 0;
    const rentMonths = Array(12).fill(null);
    rentMonths[8] = 0;
    rentMonths[9] = Number((totalRentPct * 0.25).toFixed(2));
    rentMonths[10] = Number((totalRentPct * 0.55).toFixed(2));
    rentMonths[11] = totalRentPct;

    // Gráfico de aportes por mês (compras e vendas)
    const lancChartMap = {};
    txs.forEach((t) => {
      const [yrStr, moStr] = String(t.op_date || '2026-12-01').split('-');
      const key = `${yrStr}-${moStr}`;
      const label = `${moStr}/${yrStr}`;
      if (!lancChartMap[key]) lancChartMap[key] = { key, label, buys: 0, sells: 0 };
      const val = Number(t.quantity || 0) * Number(t.unit_price || 0);
      if (t.op_type === 'compra') lancChartMap[key].buys += val;
      else if (t.op_type === 'venda') lancChartMap[key].sells += val;
    });
    const lancChart = Object.values(lancChartMap)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map((x) => ({ label: x.label, buys: Number(x.buys.toFixed(2)), sells: Number(x.sells.toFixed(2)) }));

    const sortedLancamentos = [...txs].sort((a, b) => String(b.op_date || '').localeCompare(String(a.op_date || '')) || Number(b.id || 0) - Number(a.id || 0));

    const nowMs = Date.now();
    let proventos12m = 0;
    const months12mSet = new Set();
    provList.forEach((p) => {
      const dtMs = p.op_date ? Date.parse(`${p.op_date}T12:00:00`) : NaN;
      if (!Number.isFinite(dtMs) || (nowMs - dtMs) <= 366 * 86400000) {
        proventos12m += p.amount;
        if (p.op_date && String(p.op_date).length >= 7) {
          months12mSet.add(String(p.op_date).slice(0, 7));
        }
      }
    });
    const avgProv12m = months12mSet.size > 0 ? (proventos12m / Math.min(12, months12mSet.size)) : 0;

    return {
      portfolio: port,
      summary: {
        patrimonio_total: Number(totalPat.toFixed(2)),
        valor_investido: Number(totalInv.toFixed(2)),
        variacao_pct: totalInv > 0 ? Number((((totalPat - totalInv) / totalInv) * 100).toFixed(2)) : 0,
        lucro_total: Number((totalPat - totalInv + totalProventos).toFixed(2)),
        ganho_capital: Number((totalPat - totalInv).toFixed(2)),
        dividendos_recebidos: Number(totalProventos.toFixed(2)),
        proventos_12m: Number(proventos12m.toFixed(2)),
        avg_proventos_12m: Number(avgProv12m.toFixed(2)),
        rentabilidade_12m_pct: totalRentPct,
        rentabilidade_total_pct: totalRentPct,
      },
      positions_meta: {
        best: sortedByVarDesc[0] || null,
        worst: sortedByVarAsc[0] || null,
        in_profit: items.filter((x) => x.variation_pct >= 0).length,
        total: items.length,
        opportunities_count: opportunities.length,
        opportunities,
      },
      evolution: [
        { label: '09/26', applied: Number((totalInv * 0.4).toFixed(2)), gain: 0, total: Number((totalInv * 0.4).toFixed(2)) },
        { label: '10/26', applied: Number((totalInv * 0.7).toFixed(2)), gain: 0.4, total: Number((totalInv * 0.7 + 0.4).toFixed(2)) },
        { label: '11/26', applied: Number((totalInv * 0.9).toFixed(2)), gain: 0.8, total: Number((totalInv * 0.9 + 0.8).toFixed(2)) },
        { label: '12/26', applied: Number(totalInv.toFixed(2)), gain: Number((totalPat - totalInv).toFixed(2)), total: Number(totalPat.toFixed(2)) },
      ],
      allocation: byClass.filter((c) => c.total_value > 0).map((c) => ({ asset_class: c.asset_class, value: c.total_value, pct: c.portfolio_pct })),
      classes: byClass,
      proventos_analytics: {
        monthly_bars: monthlyProvBars,
        annual_bars: annualProvBars,
        distribution: provDist,
        matrix: provMatrix,
        list: provList.slice().sort((a, b) => String(b.op_date || '').localeCompare(String(a.op_date || ''))),
      },
      rentabilidade_analytics: {
        curve: [
          { label: '09/26', portfolio_pct: 0, cdi_pct: 1.0 },
          { label: '12/26', portfolio_pct: totalRentPct, cdi_pct: 4.2 },
        ],
        matrix: [{ year: '2026', months: rentMonths, annual: totalRentPct, accumulated: totalRentPct }],
        cdi_total_pct: 4.2,
      },
      analise: {
        overall: 78,
        diversification: 75,
        quality: 88,
        dividends: 80,
        profitability: 70,
        top_gainers: sortedByVarDesc.filter((x) => x.variation_pct >= 0).slice(0, 3),
        top_losers: sortedByVarAsc.filter((x) => x.variation_pct < 0).slice(0, 3),
        all_items: items,
      },
      lancamentos_chart: lancChart,
      lancamentos: sortedLancamentos,
      metas: db.goals.map((g) => {
        const atual = g.goal_type === 'patrimonio' ? totalPat : totalProventos / 12;
        const rawPct = g.target_value > 0 ? Math.min(100, (atual / g.target_value) * 100) : 0;
        const pct = atual > 0 && rawPct < 0.01 ? 0.01 : Number(rawPct.toFixed(2));
        const faltam = Number(Math.max(0, g.target_value - atual).toFixed(2));
        let est = '-';
        if (g.goal_type === 'patrimonio') {
          if (faltam <= 0) est = 'Concluída';
          else if ((g.monthly_contribution || 0) > 0) est = `${Math.ceil(faltam / g.monthly_contribution)} meses`;
        }
        return { ...g, atual: Number(atual.toFixed(2)), pct, faltam, conclusao_estimada: est, concluida: atual >= g.target_value };
      }),
    };
  }

  function jsonResp(data, status = 200) {
    return new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const fxMemCache = {};

  async function fetchLiveMacroMarket(sym) {
    const clean = String(sym || '').trim().toUpperCase();
    const now = Date.now();
    if (fxMemCache[clean] && now - fxMemCache[clean].ts < 5 * 60 * 1000) {
      return fxMemCache[clean].data;
    }

    const fxPair = clean === 'USDBRL=X' ? 'USD-BRL' : (clean === 'EURBRL=X' ? 'EUR-BRL' : null);
    if (fxPair) {
      const key = fxPair.replace('-', '');
      let price = clean === 'USDBRL=X' ? 5.67 : 6.03;
      let changePct = 0;
      let low52w = Number((price * 0.88).toFixed(2));
      let high52w = Number((price * 1.09).toFixed(2));
      let series = [];
      let updatedAt = new Date().toLocaleTimeString('pt-BR');
      let source = 'AwesomeAPI (Mercado ao vivo)';

      try {
        const [lastRes, dailyRes] = await Promise.all([
          origFetch(`https://economia.awesomeapi.com.br/json/last/${fxPair}`),
          origFetch(`https://economia.awesomeapi.com.br/json/daily/${fxPair}/360`),
        ]);
        if (lastRes.ok) {
          const lastJson = await lastRes.json();
          const q = lastJson[key];
          if (q && parseFloat(q.bid) > 0) {
            price = Number(parseFloat(q.bid).toFixed(2));
            changePct = Number(parseFloat(q.pctChange || 0).toFixed(2));
            if (q.create_date) updatedAt = q.create_date.slice(11, 16) || updatedAt;
          }
        }
        if (dailyRes.ok) {
          const daily = await dailyRes.json();
          if (Array.isArray(daily) && daily.length > 1) {
            const asc = [...daily].reverse();
            const allBids = asc.map((d) => parseFloat(d.bid)).filter((v) => v > 0);
            if (allBids.length) {
              low52w = Number(Math.min(...allBids).toFixed(2));
              high52w = Number(Math.max(...allBids).toFixed(2));
            }
            const step = Math.max(1, Math.floor(asc.length / 12));
            for (let i = 0; i < asc.length; i += step) {
              const d = asc[i];
              const dt = new Date(Number(d.timestamp) * 1000);
              const dateIso = dt.toISOString().slice(0, 10);
              const lbl = `${String(dt.getMonth() + 1).padStart(2, '0')}/${String(dt.getFullYear()).slice(2)}`;
              const cl = Number(parseFloat(d.bid).toFixed(2));
              if (cl > 0) series.push({ date: dateIso, label: lbl, close: cl });
            }
            const lastPt = asc[asc.length - 1];
            if (lastPt && series.length) {
              const dt = new Date(Number(lastPt.timestamp) * 1000);
              series[series.length - 1] = {
                date: dt.toISOString().slice(0, 10),
                label: `${String(dt.getMonth() + 1).padStart(2, '0')}/${String(dt.getFullYear()).slice(2)}`,
                close: price,
              };
            }
          }
        }
      } catch (_) {
        source = 'Referência FX B3';
      }

      if (series.length < 2) {
        series = Array.from({ length: 12 }, (_, i) => {
          const dt = new Date();
          dt.setMonth(dt.getMonth() - (11 - i));
          const lbl = `${String(dt.getMonth() + 1).padStart(2, '0')}/${String(dt.getFullYear()).slice(2)}`;
          const factor = 0.94 + (i * 0.0055);
          return { date: dt.toISOString().slice(0, 10), label: lbl, close: i === 11 ? price : Number((price * factor).toFixed(2)) };
        });
      }
      const firstClose = series[0].close || price;
      const change12mPct = firstClose > 0 ? Number((((price - firstClose) / firstClose) * 100).toFixed(2)) : 0;
      const payload = {
        ticker: clean,
        symbol: clean,
        shortName: fxPair,
        price,
        changePct,
        change12mPct,
        low52w,
        high52w,
        priceSeries: series,
        source,
        updatedAt,
      };
      fxMemCache[clean] = { ts: now, data: payload };
      return payload;
    }

    const INDEX_BASES = {
      '^BVSP': { name: 'Ibovespa B3', price: 126450, chg: 0.65, chg12: 8.4, mult: [0.91, 0.93, 0.92, 0.95, 0.94, 0.96, 0.97, 0.98, 0.97, 0.99, 0.995, 1] },
      '^GSPC': { name: 'S&P 500', price: 5980.5, chg: 0.42, chg12: 21.5, mult: [0.82, 0.84, 0.86, 0.87, 0.89, 0.91, 0.93, 0.94, 0.96, 0.97, 0.99, 1] },
      'GC=F': { name: 'Ouro Futuro', price: 2645.0, chg: 0.35, chg12: 26.8, mult: [0.79, 0.81, 0.83, 0.85, 0.88, 0.90, 0.92, 0.94, 0.96, 0.98, 0.99, 1] },
    };
    const base = INDEX_BASES[clean];
    if (base) {
      const series = base.mult.map((m, i) => {
        const dt = new Date();
        dt.setMonth(dt.getMonth() - (11 - i));
        return {
          date: dt.toISOString().slice(0, 10),
          label: `${String(dt.getMonth() + 1).padStart(2, '0')}/${String(dt.getFullYear()).slice(2)}`,
          close: Number((base.price * m).toFixed(2)),
        };
      });
      const vals = series.map((s) => s.close);
      return {
        ticker: clean,
        symbol: clean,
        shortName: base.name,
        price: base.price,
        changePct: base.chg,
        change12mPct: base.chg12,
        low52w: Math.min(...vals),
        high52w: Math.max(...vals),
        priceSeries: series,
        source: 'Mercado Global / B3',
        updatedAt: new Date().toLocaleTimeString('pt-BR'),
      };
    }
    return null;
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    const rawUrl = typeof input === 'string' ? input : input.url;
    if (!rawUrl || !rawUrl.startsWith('/api/')) {
      return origFetch(input, init);
    }

    const url = new URL(rawUrl, window.location.origin);
    const path = url.pathname;
    const method = (init.method || 'GET').toUpperCase();
    const body = init.body ? JSON.parse(init.body) : {};
    const db = loadDb();

    if (path === '/api/health') return jsonResp({ status: 'ok', mode: 'static-pages' });
    if (path === '/api/fii' || path === '/api/market') {
      const sym = url.searchParams.get('ticker') || url.searchParams.get('symbol') || 'GARE11';
      if (['USDBRL=X', 'EURBRL=X', '^BVSP', '^GSPC', 'GC=F'].includes(sym.toUpperCase())) {
        const macroPayload = await fetchLiveMacroMarket(sym);
        if (macroPayload) return jsonResp(macroPayload);
      }
      return jsonResp(buildMarketPayload(sym));
    }
    if (path === '/api/macro') {
      const now = new Date();
      const updatedAt = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      return jsonResp({ selic: 14.25, cdi: 14.15, ipca12m: 4.83, source: 'Banco Central / B3', updatedAt });
    }
    if (path === '/api/portfolios') {
      if (method === 'POST') {
        const pid = db.nextId++;
        db.portfolios.push({ id: pid, name: body.name || 'Nova Carteira', created_at: new Date().toISOString() });
        saveDb(db);
        return jsonResp({ id: pid, name: body.name }, 201);
      }
      return jsonResp(db.portfolios);
    }
    if (path === '/api/portfolio') {
      const pid = Number(url.searchParams.get('id') || 1);
      if (syncPortfolioProventos(db, pid) > 0) saveDb(db);
      return jsonResp(computeStaticPortfolio(db, pid));
    }
    if (path === '/api/b3/sync-quotes' && method === 'POST') {
      const pid = Number(body.portfolio_id || 1);
      const tickers = db.lancamentos.filter((t) => Number(t.portfolio_id) === pid).map((t) => t.ticker);
      const result = await syncLiveB3Quotes(tickers);
      return jsonResp(result);
    }
    if (path === '/api/b3/sync-proventos' && method === 'POST') {
      const pid = Number(body.portfolio_id || 1);
      const added = syncPortfolioProventos(db, pid);
      if (added > 0) saveDb(db);
      return jsonResp({ ok: true, added, synced_at: new Date().toLocaleTimeString('pt-BR') });
    }
    if (path === '/api/lancamentos') {
      if (method === 'POST') {
        const lid = db.nextId++;
        const pid = Number(body.portfolio_id || 1);
        db.lancamentos.push({ ...body, id: lid, portfolio_id: pid, created_at: new Date().toISOString() });
        if (body.op_type === 'compra' || body.op_type === 'venda') {
          syncPortfolioProventos(db, pid);
        }
        saveDb(db);
        return jsonResp({ id: lid, ok: true }, 201);
      }
      if (method === 'DELETE') {
        const id = Number(url.searchParams.get('id'));
        const removed = db.lancamentos.find((t) => Number(t.id) === id);
        db.lancamentos = db.lancamentos.filter((t) => Number(t.id) !== id);
        if (removed && (removed.op_type === 'compra' || removed.op_type === 'venda')) {
          syncPortfolioProventos(db, Number(removed.portfolio_id || 1));
        }
        saveDb(db);
        return jsonResp({ ok: true });
      }
    }
    if (path === '/api/targets' && method === 'POST') {
      db.targets = { ...db.targets, ...(body.targets || {}) };
      saveDb(db);
      return jsonResp({ ok: true });
    }
    if (path === '/api/asset-config' && method === 'POST') {
      db.asset_configs[body.ticker] = { note: body.note ?? 10, ideal_pct: body.ideal_pct ?? 10 };
      saveDb(db);
      return jsonResp({ ok: true });
    }
    if (path === '/api/metas') {
      if (method === 'POST') {
        const gid = db.nextId++;
        db.goals.push({ ...body, id: gid, portfolio_id: Number(body.portfolio_id || 1) });
        saveDb(db);
        return jsonResp({ id: gid, ok: true }, 201);
      }
      if (method === 'DELETE') {
        const id = Number(url.searchParams.get('id'));
        db.goals = db.goals.filter((g) => Number(g.id) !== id);
        saveDb(db);
        return jsonResp({ ok: true });
      }
    }
    if (path === '/api/favorites') {
      if (method === 'POST') {
        const tk = String(body.ticker || '').toUpperCase();
        if (!db.favorites.some((f) => f.ticker === tk)) db.favorites.unshift({ id: db.nextId++, ticker: tk, asset_class: body.asset_class || 'FIIs', created_at: new Date().toISOString() });
        saveDb(db);
        return jsonResp({ ok: true, ticker: tk }, 201);
      }
      if (method === 'DELETE') {
        const tk = String(url.searchParams.get('ticker') || '').toUpperCase();
        db.favorites = db.favorites.filter((f) => f.ticker !== tk);
        saveDb(db);
        return jsonResp({ ok: true });
      }
      return jsonResp(db.favorites);
    }
    if (path === '/api/price-targets') {
      if (method === 'POST') {
        const tk = String(body.ticker || '').toUpperCase();
        db.price_targets = db.price_targets.filter((p) => p.ticker !== tk);
        db.price_targets.unshift({ id: db.nextId++, ticker: tk, target_price: Number(body.target_price || 0), notes: body.notes || '', created_at: new Date().toISOString() });
        saveDb(db);
        return jsonResp({ ok: true }, 201);
      }
      if (method === 'DELETE') {
        const id = Number(url.searchParams.get('id'));
        db.price_targets = db.price_targets.filter((p) => Number(p.id) !== id);
        saveDb(db);
        return jsonResp({ ok: true });
      }
      return jsonResp(db.price_targets);
    }
    if (path === '/api/community') {
      if (method === 'POST') {
        const pid = db.nextId++;
        db.community.unshift({ id: pid, author: body.author || 'Investidor', ticker: body.ticker || '', category: body.category || 'Discussão', content: body.content || '', likes: 0, created_at: new Date().toISOString().slice(0, 10) });
        saveDb(db);
        return jsonResp({ ok: true, id: pid }, 201);
      }
      return jsonResp(db.community);
    }
    if (path === '/api/community/like' && method === 'POST') {
      const p = db.community.find((x) => Number(x.id) === Number(body.id));
      if (p) p.likes += 1;
      saveDb(db);
      return jsonResp({ ok: true, likes: p ? p.likes : 0 });
    }
    if (path === '/api/notifications') return jsonResp(db.notifications);
    if (path === '/api/notifications/read' && method === 'POST') {
      db.notifications.forEach((n) => { n.is_read = 1; });
      saveDb(db);
      return jsonResp({ ok: true, unread_notifications: 0 });
    }
    if (path === '/api/auth/me') {
      const u = db.users.find((x) => x.email === db.sessionEmail) || null;
      return jsonResp({ authenticated: Boolean(u), user: u, google_client_id: db.google_client_id || DEFAULT_GOOGLE_CLIENT_ID, unread_notifications: db.notifications.filter((n) => !n.is_read).length });
    }
    if (path === '/api/auth/register' && method === 'POST') {
      const email = String(body.email || '').trim().toLowerCase();
      if (db.users.some((x) => x.email === email)) return jsonResp({ error: 'E-mail já cadastrado.' }, 409);
      const u = { id: db.nextId++, name: body.name || 'Investidor', email, password: body.password || '', auth_provider: 'local', avatar_url: '', referral_code: 'RENDUP-PAGES', created_at: new Date().toISOString() };
      db.users.push(u);
      db.sessionEmail = email;
      saveDb(db);
      return jsonResp({ ok: true, user: u }, 201);
    }
    if (path === '/api/auth/login' && method === 'POST') {
      const email = String(body.email || '').trim().toLowerCase();
      const u = db.users.find((x) => x.email === email && x.password === (body.password || ''));
      if (!u) return jsonResp({ error: 'E-mail ou senha incorretos.' }, 401);
      db.sessionEmail = email;
      saveDb(db);
      return jsonResp({ ok: true, user: u });
    }
    if (path === '/api/auth/logout' && method === 'POST') {
      db.sessionEmail = '';
      saveDb(db);
      return jsonResp({ ok: true });
    }
    if (path === '/api/auth/google' && method === 'POST') {
      const cred = String(body.credential || '');
      try {
        const b64 = cred.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(decodeURIComponent(escape(atob(b64))));
        const email = String(payload.email || '').trim().toLowerCase();
        if (!email) return jsonResp({ error: 'Conta Google sem e-mail.' }, 400);
        let u = db.users.find((x) => x.email === email);
        if (u) {
          u.name = payload.name || u.name;
          u.avatar_url = payload.picture || u.avatar_url;
          u.auth_provider = 'google';
        } else {
          u = {
            id: db.nextId++,
            name: payload.name || email.split('@')[0],
            email,
            auth_provider: 'google',
            avatar_url: payload.picture || '',
            referral_code: 'RENDUP-GOOGLE',
            created_at: new Date().toISOString(),
          };
          db.users.push(u);
        }
        db.sessionEmail = email;
        saveDb(db);
        return jsonResp({ ok: true, user: u });
      } catch (_) {
        return jsonResp({ error: 'Token Google inválido.' }, 400);
      }
    }
    if (path === '/api/auth/profile' && method === 'POST') {
      if (body.google_client_id !== undefined) db.google_client_id = String(body.google_client_id || '');
      const u = db.users.find((x) => x.email === db.sessionEmail);
      if (u) Object.assign(u, body);
      saveDb(db);
      return jsonResp({ ok: true, user: u || null, google_client_id: db.google_client_id || DEFAULT_GOOGLE_CLIENT_ID });
    }

    return jsonResp({ ok: true });
  };
})();
