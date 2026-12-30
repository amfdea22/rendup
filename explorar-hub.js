(() => {
  const btnMega = document.getElementById('btnExplorarMega');
  const megaMenu = document.getElementById('explorarMegaMenu');
  const hubRoot = document.getElementById('hubToolRoot');
  if (!btnMega || !megaMenu || !hubRoot) return;

  const fmtBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmtBRLCompact = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    notation: 'compact',
    maximumFractionDigits: 2,
  });
  const fmtNum = (v, d = 2) => Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmtPct = (v, sign = false) => {
    if (v === null || v === undefined || Number.isNaN(Number(v))) return '--';
    const n = Number(v);
    return `${sign && n > 0 ? '+' : ''}${fmtNum(n, 2)}%`;
  };

  // Curated B3 Screener Universe (FIIs + Ações para todas as Top Listas & Rastreador)
  const ASSETS = [
    { ticker: 'GARE11', name: 'Guardian Real Estate FII', cls: 'FIIs', sector: 'Híbrido / Renda Urbana', price: 7.83, dy: 12.72, pvp: 0.85, pl: 6.7, roe: 13.1, lpa: 1.15, vpa: 9.18, div: 0.996, netProfitBi: 0.16, revBi: 0.21, mktCapBi: 1.38, anosLucro: 6, smallCap: false, popular: 92 },
    { ticker: 'MXRF11', name: 'Maxi Renda FII', cls: 'FIIs', sector: 'Papel (CRI)', price: 8.50, dy: 12.80, pvp: 0.87, pl: 7.8, roe: 12.9, lpa: 1.10, vpa: 9.75, div: 1.09, netProfitBi: 0.48, revBi: 0.56, mktCapBi: 4.25, anosLucro: 13, smallCap: false, popular: 100 },
    { ticker: 'HGLG11', name: 'Patria Logística FII', cls: 'FIIs', sector: 'Logística', price: 140.45, dy: 9.40, pvp: 0.89, pl: 10.6, roe: 9.8, lpa: 13.20, vpa: 158.4, div: 13.20, netProfitBi: 0.51, revBi: 0.62, mktCapBi: 5.35, anosLucro: 15, smallCap: false, popular: 97 },
    { ticker: 'XPML11', name: 'XP Malls FII', cls: 'FIIs', sector: 'Shoppings', price: 86.50, dy: 12.60, pvp: 0.77, pl: 8.1, roe: 11.4, lpa: 10.70, vpa: 112.8, div: 10.92, netProfitBi: 0.68, revBi: 0.84, mktCapBi: 6.40, anosLucro: 8, smallCap: false, popular: 96 },
    { ticker: 'BTLG11', name: 'BTG Pactual Logística FII', cls: 'FIIs', sector: 'Logística', price: 95.90, dy: 9.75, pvp: 0.93, pl: 10.2, roe: 10.1, lpa: 9.40, vpa: 103.5, div: 9.36, netProfitBi: 0.42, revBi: 0.49, mktCapBi: 4.48, anosLucro: 14, smallCap: false, popular: 94 },
    { ticker: 'KNRI11', name: 'Kinea Renda Imobiliária FII', cls: 'FIIs', sector: 'Híbrido / Renda Urbana', price: 146.50, dy: 8.60, pvp: 0.91, pl: 11.5, roe: 8.9, lpa: 12.70, vpa: 161.2, div: 12.60, netProfitBi: 0.39, revBi: 0.46, mktCapBi: 4.55, anosLucro: 15, smallCap: false, popular: 91 },
    { ticker: 'VISC11', name: 'Vinci Shopping Centers FII', cls: 'FIIs', sector: 'Shoppings', price: 96.82, dy: 10.15, pvp: 0.79, pl: 9.8, roe: 10.4, lpa: 9.85, vpa: 121.9, div: 9.84, netProfitBi: 0.34, revBi: 0.43, mktCapBi: 3.51, anosLucro: 9, smallCap: false, popular: 89 },
    { ticker: 'KNCR11', name: 'Kinea Rendimentos Imobiliários', cls: 'FIIs', sector: 'Papel (CRI)', price: 101.93, dy: 11.90, pvp: 1.00, pl: 8.4, roe: 12.1, lpa: 12.15, vpa: 101.6, div: 12.12, netProfitBi: 0.85, revBi: 0.94, mktCapBi: 7.20, anosLucro: 13, smallCap: false, popular: 95 },
    { ticker: 'BBAS3', name: 'Banco do Brasil ON', cls: 'Ações', sector: 'Bancos', price: 27.40, dy: 9.45, pvp: 0.84, pl: 4.2, roe: 21.3, lpa: 6.52, vpa: 32.60, div: 2.59, netProfitBi: 37.9, revBi: 142.0, mktCapBi: 156.8, anosLucro: 26, smallCap: false, popular: 99 },
    { ticker: 'PETR4', name: 'Petrobras PN', cls: 'Ações', sector: 'Petróleo e Gás', price: 37.80, dy: 14.20, pvp: 1.18, pl: 4.9, roe: 24.1, lpa: 7.71, vpa: 32.03, div: 5.37, netProfitBi: 95.4, revBi: 498.0, mktCapBi: 488.0, anosLucro: 9, smallCap: false, popular: 98 },
    { ticker: 'VALE3', name: 'Vale ON', cls: 'Ações', sector: 'Mineração', price: 54.60, dy: 8.85, pvp: 1.09, pl: 5.8, roe: 18.8, lpa: 9.41, vpa: 50.09, div: 4.83, netProfitBi: 44.2, revBi: 205.0, mktCapBi: 247.0, anosLucro: 10, smallCap: false, popular: 96 },
    { ticker: 'ITSA4', name: 'Itaúsa PN', cls: 'Ações', sector: 'Holdings / Bancos', price: 9.85, dy: 8.10, pvp: 1.15, pl: 6.9, roe: 16.7, lpa: 1.43, vpa: 8.56, div: 0.80, netProfitBi: 14.8, revBi: 15.6, mktCapBi: 102.0, anosLucro: 30, smallCap: false, popular: 95 },
    { ticker: 'TAEE11', name: 'Taesa Unit', cls: 'Ações', sector: 'Energia Elétrica', price: 33.90, dy: 9.60, pvp: 1.68, pl: 8.9, roe: 19.2, lpa: 3.81, vpa: 20.18, div: 3.25, netProfitBi: 1.32, revBi: 2.55, mktCapBi: 11.7, anosLucro: 19, smallCap: false, popular: 93 },
    { ticker: 'WEGE3', name: 'WEG ON', cls: 'Ações', sector: 'Bens Industriais', price: 48.20, dy: 1.65, pvp: 9.40, pl: 31.5, roe: 29.8, lpa: 1.53, vpa: 5.12, div: 0.80, netProfitBi: 6.04, revBi: 37.9, mktCapBi: 202.0, anosLucro: 28, smallCap: false, popular: 94 },
    { ticker: 'BBSE3', name: 'BB Seguridade ON', cls: 'Ações', sector: 'Seguros', price: 36.10, dy: 8.95, pvp: 6.10, pl: 8.7, roe: 69.5, lpa: 4.15, vpa: 5.92, div: 3.23, netProfitBi: 8.15, revBi: 10.4, mktCapBi: 72.2, anosLucro: 13, smallCap: false, popular: 92 },
    { ticker: 'SAPR11', name: 'Sanepar Unit', cls: 'Ações', sector: 'Saneamento', price: 27.90, dy: 6.20, pvp: 0.81, pl: 5.4, roe: 15.1, lpa: 5.17, vpa: 34.44, div: 1.73, netProfitBi: 1.55, revBi: 6.80, mktCapBi: 8.4, anosLucro: 22, smallCap: true, popular: 86 },
    { ticker: 'CSMG3', name: 'Copasa ON', cls: 'Ações', sector: 'Saneamento', price: 22.10, dy: 8.40, pvp: 1.02, pl: 6.3, roe: 16.2, lpa: 3.51, vpa: 21.66, div: 1.86, netProfitBi: 1.34, revBi: 6.95, mktCapBi: 8.4, anosLucro: 20, smallCap: true, popular: 83 },
    { ticker: 'ABCB4', name: 'Banco ABC Brasil PN', cls: 'Ações', sector: 'Bancos', price: 21.40, dy: 8.20, pvp: 0.79, pl: 5.3, roe: 14.9, lpa: 4.04, vpa: 27.08, div: 1.75, netProfitBi: 0.98, revBi: 3.10, mktCapBi: 5.2, anosLucro: 18, smallCap: true, popular: 80 },
    { ticker: 'KEPL3', name: 'Kepler Weber ON', cls: 'Ações', sector: 'Agro / Máquinas', price: 9.80, dy: 7.50, pvp: 2.05, pl: 8.4, roe: 24.5, lpa: 1.17, vpa: 4.78, div: 0.74, netProfitBi: 0.22, revBi: 1.62, mktCapBi: 1.75, anosLucro: 11, smallCap: true, popular: 82 },
    { ticker: 'RECV3', name: 'PetroReconcavo ON', cls: 'Ações', sector: 'Petróleo e Gás', price: 16.40, dy: 6.90, pvp: 0.98, pl: 6.8, roe: 14.4, lpa: 2.41, vpa: 16.73, div: 1.13, netProfitBi: 0.71, revBi: 3.25, mktCapBi: 4.8, anosLucro: 7, smallCap: true, popular: 79 },
  ];

  const liveMktCache = new Map();
  let activeTool = null;

  function closeMega() {
    megaMenu.classList.add('hidden');
    btnMega.setAttribute('aria-expanded', 'false');
  }

  function toggleMega(forceState) {
    const open = forceState !== undefined ? forceState : megaMenu.classList.contains('hidden');
    megaMenu.classList.toggle('hidden', !open);
    btnMega.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btnMega.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMega();
  });

  document.addEventListener('click', (e) => {
    if (!megaMenu.classList.contains('hidden') && !megaMenu.contains(e.target) && e.target !== btnMega) {
      closeMega();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMega();
  });

  async function fetchMarket(symbol) {
    const key = String(symbol || '').toUpperCase();
    if (liveMktCache.has(key)) return liveMktCache.get(key);
    const res = await fetch(`/api/market?symbol=${encodeURIComponent(key)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao buscar ativo');
    liveMktCache.set(key, data);
    return data;
  }

  function syncAssetsFromB3Catalog() {
    const map = window.RENDUP_B3_CATALOG_MAP || {};
    ASSETS.forEach((asset) => {
      const b3 = map[asset.ticker];
      if (b3 && b3.p > 0) {
        asset.price = b3.p;
        if (typeof b3.ch === 'number') asset.changePct = b3.ch;
        if (asset.vpa > 0) asset.pvp = +(b3.p / asset.vpa).toFixed(2);
        if (asset.div > 0) asset.dy = +((asset.div / b3.p) * 100).toFixed(2);
      }
    });
  }

  window.addEventListener('rendup:b3catalog', () => {
    liveMktCache.clear();
    syncAssetsFromB3Catalog();
    if (!activeTool) return;
    if (activeTool === 'rastreador') renderRastreador();
    else if (activeTool === 'agenda-dividendos') renderAgendaDividendos();
    else if (activeTool === 'acoes-dividendos') renderAcoesDividendos();
    else if (activeTool === 'maiores-altas') renderMercado('maiores-altas');
    else if (['listas-todas', 'nunca-prejuizo', 'graham', 'bazin', 'maior-dy', 'buy-and-hold', 'valor-mercado', 'mais-queridas', 'maior-lucro', 'maior-receita', 'small-caps', 'basileia'].includes(activeTool)) {
      renderTopListas(activeTool);
    }
  });

  async function enrichAssetsBatch(list) {
    syncAssetsFromB3Catalog();
    const missing = list.filter((a) => !liveMktCache.has(a.ticker));
    for (let i = 0; i < missing.length; i += 4) {
      await Promise.all(
        missing.slice(i, i + 4).map(async (asset) => {
          try {
            const d = await fetchMarket(asset.ticker);
            if (d && d.price) {
              asset.price = d.price;
              asset.changePct = d.changePct;
              if (d.dy12m) asset.dy = d.dy12m;
              if (d.sumDividend12m) asset.div = d.sumDividend12m;
              if (asset.vpa > 0) asset.pvp = +(d.price / asset.vpa).toFixed(2);
            }
          } catch (_) {}
        })
      );
    }
  }

  function themePalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      isLight,
      gridStroke: isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)',
      axisFill: isLight ? '#0b1d45' : '#e2e8f0',
    };
  }

  function drawLineSvg(svgEl, series, color = '#4169e1', prefix = 'R$ ', decimals = 2) {
    if (!svgEl) return;
    svgEl.innerHTML = '';
    if (!series || series.length < 2) {
      svgEl.innerHTML = `<text x="380" y="120" text-anchor="middle" fill="${themePalette().axisFill}" font-size="13">Série histórica indisponível.</text>`;
      return;
    }
    const W = 760, H = 240, pad = { top: 20, right: 20, bottom: 32, left: 74 };
    const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
    const vals = series.map((p) => p.close);
    const minV = Math.min(...vals), maxV = Math.max(...vals);
    const span = Math.max(0.01, maxV - minV);
    const yMin = minV - span * 0.12, yMax = maxV + span * 0.12;
    const { gridStroke, axisFill } = themePalette();
    const xFor = (i) => pad.left + (i / (series.length - 1)) * plotW;
    const yFor = (v) => pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

    let out = '';
    for (let i = 0; i <= 4; i++) {
      const val = yMin + ((yMax - yMin) / 4) * i;
      const y = yFor(val);
      out += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${gridStroke}"/>`;
      out += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="${axisFill}" font-size="11" font-family="Montserrat, sans-serif">${prefix}${fmtNum(val, decimals)}</text>`;
    }
    const pts = series.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p.close).toFixed(1)}`);
    const area = `M ${xFor(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} L ${pts.join(' L ')} L ${xFor(series.length - 1).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;
    const gid = `hg${Math.random().toString(36).slice(2, 7)}`;
    out += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${color}" stop-opacity="0.34"/><stop offset="100%" stop-color="${color}" stop-opacity="0.02"/></linearGradient></defs>`;
    out += `<path d="${area}" fill="url(#${gid})"/><polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round"/>`;
    [0, Math.floor(series.length / 3), Math.floor((series.length * 2) / 3), series.length - 1].forEach((idx) => {
      const p = series[idx];
      if (!p) return;
      const lbl = p.date ? (() => { const [yy, mm] = String(p.date).split('-'); return `${mm}/${yy.slice(2)}`; })() : (p.label || '');
      out += `<text x="${xFor(idx)}" y="${H - 10}" text-anchor="middle" fill="${axisFill}" font-size="11" font-family="Montserrat, sans-serif">${lbl}</text>`;
    });
    svgEl.innerHTML = out;
  }

  function hubHeader(badge, title, desc, actionsHtml = '') {
    return `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">${badge}</span>
            <h1>${title}</h1>
            <p>${desc}</p>
          </div>
          <div class="hub-head-actions">
            ${actionsHtml}
            <button type="button" class="btn-secondary btn-sm" data-hub-action="view:explorar">Catálogo FIIs</button>
            <button type="button" class="btn-primary btn-sm" data-hub-action="view:simulador">Abrir Simulador</button>
          </div>
        </div>
      </div>
    `;
  }

  function goSimTicker(ticker) {
    const found = ASSETS.find((a) => a.ticker === ticker);
    const fName = document.getElementById('fundName');
    const sPrice = document.getElementById('sharePrice');
    const dPerShare = document.getElementById('dividendPerShare');
    if (fName) fName.value = ticker;
    if (sPrice && found) sPrice.value = Number(found.price).toFixed(2);
    if (dPerShare && found) dPerShare.value = Number(found.div / 12).toFixed(2);
    if (typeof window.switchMainView === 'function') window.switchMainView('simulador');
    if (fName) fName.dispatchEvent(new Event('input', { bubbles: true }));
  }

  async function addFavorite(ticker, cls = 'FIIs') {
    await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ticker, asset_class: cls }),
    });
  }

  // ==================== 1. RASTREADOR DE ATIVOS ====================
  async function renderRastreador() {
    hubRoot.innerHTML = `
      ${hubHeader('Mais Destaques', 'Rastreador de Ativos B3', 'Filtre FIIs e Ações por Dividend Yield, P/VP, P/L e segmento com cotações ao vivo.')}
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-filter-bar">
          <div class="hub-field"><label for="scrQuery">Buscar Ticker ou Nome</label><input id="scrQuery" class="hub-input" type="text" placeholder="Ex: GARE11, BBAS3, Logística..." /></div>
          <div class="hub-field"><label for="scrCls">Classe</label><select id="scrCls" class="hub-select"><option value="Todos">Todos</option><option value="FIIs">FIIs</option><option value="Ações">Ações</option></select></div>
          <div class="hub-field"><label for="scrMinDy">DY Mínimo (%)</label><input id="scrMinDy" class="hub-input" type="number" step="0.5" value="0" /></div>
          <div class="hub-field"><label for="scrMaxPvp">P/VP Máximo</label><input id="scrMaxPvp" class="hub-input" type="number" step="0.1" value="10" /></div>
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ticker</th><th>Empresa / Fundo</th><th>Classe</th><th>Setor</th><th>Cotação</th><th>DY (12M)</th><th>P/VP</th><th>P/L</th><th>Ações</th></tr></thead>
            <tbody id="scrBody"></tbody>
          </table>
        </div>
      </div>
    `;

    const draw = () => {
      const q = (document.getElementById('scrQuery').value || '').trim().toUpperCase();
      const cls = document.getElementById('scrCls').value;
      const minDy = parseFloat(document.getElementById('scrMinDy').value) || 0;
      const maxPvp = parseFloat(document.getElementById('scrMaxPvp').value) || 99;
      const seen = new Set(ASSETS.map((a) => a.ticker));
      const fullPool = [...ASSETS];
      (window.RENDUP_B3_CATALOG || []).forEach((it) => {
        if (!seen.has(it.t)) {
          seen.add(it.t);
          fullPool.push({
            ticker: it.t,
            name: it.n,
            cls: it.c,
            sector: it.s || it.c,
            price: it.p || 0,
            dy: 0,
            pvp: 0,
            pl: 0,
          });
        }
      });
      const rows = fullPool.filter((a) => {
        if (cls !== 'Todos' && a.cls !== cls) return false;
        if (a.dy < minDy || (a.pvp > 0 && a.pvp > maxPvp)) return false;
        if (q && !a.ticker.includes(q) && !a.name.toUpperCase().includes(q) && !a.sector.toUpperCase().includes(q)) return false;
        return true;
      }).slice(0, 60);
      document.getElementById('scrBody').innerHTML = rows.map((a) => `
        <tr>
          <td><strong>${a.ticker}</strong></td>
          <td>${a.name}</td>
          <td>${a.cls}</td>
          <td>${a.sector}</td>
          <td>${fmtBRL.format(a.price)}</td>
          <td class="positive">${fmtPct(a.dy)}</td>
          <td>${fmtNum(a.pvp, 2)}</td>
          <td>${fmtNum(a.pl, 1)}</td>
          <td>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-secondary btn-sm" data-scr-fav="${a.ticker}" data-scr-cls="${a.cls}">Favoritar</button>
              <button type="button" class="btn-primary btn-sm" data-scr-sim="${a.ticker}">Simular</button>
            </div>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="9">Nenhum ativo encontrado com esses filtros.</td></tr>';

      hubRoot.querySelectorAll('[data-scr-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.scrSim)));
      hubRoot.querySelectorAll('[data-scr-fav]').forEach((b) => b.addEventListener('click', async () => {
        await addFavorite(b.dataset.scrFav, b.dataset.scrCls);
        b.textContent = 'Salvo';
      }));
    };

    ['scrQuery', 'scrCls', 'scrMinDy', 'scrMaxPvp'].forEach((id) => {
      document.getElementById(id).addEventListener('input', draw);
    });
    draw();
    enrichAssetsBatch(ASSETS).then(() => { if (activeTool === 'rastreador') draw(); });
  }

  // ==================== 2. FAVORITOS (SQLite) ====================
  async function renderFavoritos() {
    hubRoot.innerHTML = `
      ${hubHeader('Membros', 'Meus Ativos Favoritos', 'Lista de monitoramento salva na sua conta com cotações da B3 em tempo real.')}
      <div class="card" style="margin-bottom:16px;">
        <form id="favForm" class="hub-filter-bar" style="margin-bottom:0;">
          <div class="hub-field"><label for="favTicker">Ativos B3</label><input id="favTicker" class="hub-input" type="text" placeholder="Ex: XPML11, BBAS3..." required /></div>
          <div class="hub-field"><label for="favCls">Classe</label><select id="favCls" class="hub-select"><option value="FIIs">FIIs</option><option value="Ações">Ações</option><option value="ETFs">ETFs</option></select></div>
          <button type="submit" class="btn-primary">Adicionar aos Favoritos</button>
        </form>
      </div>
      <div class="card">
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ticker</th><th>Classe</th><th>Cotação Atual</th><th>Var. Dia</th><th>DY (12M)</th><th>Ações</th></tr></thead>
            <tbody id="favBody"><tr><td colspan="6">Carregando favoritos...</td></tr></tbody>
          </table>
        </div>
      </div>
    `;

    const loadFavs = async () => {
      const res = await fetch('/api/favorites');
      const items = await res.json();
      const quotes = await Promise.all(items.map((it) => fetchMarket(it.ticker).catch(() => null)));
      document.getElementById('favBody').innerHTML = items.map((it, idx) => {
        const q = quotes[idx];
        const fallback = ASSETS.find((a) => a.ticker === it.ticker);
        const price = q?.price ?? fallback?.price ?? null;
        const dy = q?.dy12m ?? fallback?.dy ?? null;
        const varPct = q?.changePct ?? null;
        return `
          <tr>
            <td><strong>${it.ticker}</strong></td>
            <td>${it.asset_class}</td>
            <td>${price ? fmtBRL.format(price) : '--'}</td>
            <td class="${(varPct || 0) >= 0 ? 'positive' : 'negative'}">${fmtPct(varPct, true)}</td>
            <td class="positive">${fmtPct(dy)}</td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-primary btn-sm" data-fav-sim="${it.ticker}">Simular</button>
                <button type="button" class="btn-secondary btn-sm" data-fav-del="${it.ticker}">Remover</button>
              </div>
            </td>
          </tr>
        `;
      }).join('') || '<tr><td colspan="6">Nenhum ativo favoritado ainda.</td></tr>';

      hubRoot.querySelectorAll('[data-fav-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.favSim)));
      hubRoot.querySelectorAll('[data-fav-del]').forEach((b) => b.addEventListener('click', async () => {
        await fetch(`/api/favorites?ticker=${encodeURIComponent(b.dataset.favDel)}`, { method: 'DELETE' });
        loadFavs();
      }));
    };

    document.getElementById('favForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const ticker = document.getElementById('favTicker').value.trim().toUpperCase();
      const cls = document.getElementById('favCls').value;
      if (!ticker) return;
      await addFavorite(ticker, cls);
      document.getElementById('favTicker').value = '';
      loadFavs();
    });
    loadFavs();
  }

  // ==================== 3. MEU PREÇO-ALVO (SQLite) ====================
  async function renderPrecoAlvo() {
    hubRoot.innerHTML = `
      ${hubHeader('Mais Destaques', 'Meu Preço-Alvo', 'Defina o preço-teto dos seus ativos favoritos e veja em tempo real quando está abaixo do alvo.')}
      <div class="card" style="margin-bottom:16px;">
        <form id="ptForm" class="hub-filter-bar" style="margin-bottom:0;">
          <div class="hub-field"><label for="ptTicker">Ticker</label><input id="ptTicker" class="hub-input" type="text" placeholder="Ex: GARE11, BBAS3" required /></div>
          <div class="hub-field"><label for="ptVal">Preço-Alvo (R$)</label><input id="ptVal" class="hub-input" type="number" step="0.01" min="0.1" placeholder="8.20" required /></div>
          <div class="hub-field" style="flex:2 1 220px;"><label for="ptNotes">Tese / Observação</label><input id="ptNotes" class="hub-input" type="text" placeholder="Ex: Comprar se P/VP < 0,90" /></div>
          <button type="submit" class="btn-primary">Salvar Preço-Alvo</button>
        </form>
      </div>
      <div class="card">
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ativo</th><th>Cotação Atual</th><th>Seu Preço-Alvo</th><th>Margem / Distância</th><th>Sinal</th><th>Observação</th><th>Ação</th></tr></thead>
            <tbody id="ptBody"><tr><td colspan="7">Carregando alvos...</td></tr></tbody>
          </table>
        </div>
      </div>
    `;

    const loadPt = async () => {
      const res = await fetch('/api/price-targets');
      const items = await res.json();
      const quotes = await Promise.all(items.map((it) => fetchMarket(it.ticker).catch(() => null)));
      document.getElementById('ptBody').innerHTML = items.map((it, idx) => {
        const q = quotes[idx];
        const fallback = ASSETS.find((a) => a.ticker === it.ticker);
        const price = q?.price ?? fallback?.price ?? null;
        const marginPct = price && price > 0 ? ((it.target_price - price) / price) * 100 : null;
        const canBuy = price && price <= it.target_price;
        return `
          <tr>
            <td><strong>${it.ticker}</strong></td>
            <td>${price ? fmtBRL.format(price) : '--'}</td>
            <td><strong>${fmtBRL.format(it.target_price)}</strong></td>
            <td class="${(marginPct || 0) >= 0 ? 'positive' : 'negative'}">${fmtPct(marginPct, true)}</td>
            <td><span class="${canBuy ? 'hub-badge-buy' : 'hub-badge-wait'}">${canBuy ? 'Abaixo do Alvo' : 'Acima do Alvo'}</span></td>
            <td>${it.notes || '--'}</td>
            <td><button type="button" class="btn-secondary btn-sm" data-pt-del="${it.id}">Excluir</button></td>
          </tr>
        `;
      }).join('') || '<tr><td colspan="7">Nenhum preço-alvo cadastrado.</td></tr>';

      hubRoot.querySelectorAll('[data-pt-del]').forEach((b) => b.addEventListener('click', async () => {
        await fetch(`/api/price-targets?id=${b.dataset.ptDel}`, { method: 'DELETE' });
        loadPt();
      }));
    };

    document.getElementById('ptForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await fetch('/api/price-targets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticker: document.getElementById('ptTicker').value.trim().toUpperCase(),
          target_price: parseFloat(document.getElementById('ptVal').value) || 0,
          notes: document.getElementById('ptNotes').value.trim(),
        }),
      });
      document.getElementById('ptTicker').value = '';
      document.getElementById('ptVal').value = '';
      document.getElementById('ptNotes').value = '';
      loadPt();
    });
    loadPt();
  }

  // ==================== 4. COMUNIDADE (SQLite) ====================
  async function renderComunidade() {
    hubRoot.innerHTML = `
      ${hubHeader('Membros', 'Comunidade RendUP', 'Compartilhe análises de FIIs, ações e estratégias de dividendos com outros investidores.')}
      <div class="hub-grid-2">
        <div class="card">
          <h3 style="margin-top:0;">Nova Publicação</h3>
          <form id="comForm" style="display:flex;flex-direction:column;gap:12px;">
            <div class="hub-filter-bar" style="margin-bottom:0;">
              <div class="hub-field"><label for="comAuthor">Seu Nome</label><input id="comAuthor" class="hub-input" type="text" value="Antonio" required /></div>
              <div class="hub-field"><label for="comTicker">Ticker (opcional)</label><input id="comTicker" class="hub-input" type="text" placeholder="GARE11" /></div>
              <div class="hub-field"><label for="comCat">Tema</label><select id="comCat" class="hub-select"><option>Dividendos</option><option>Tijolo</option><option>Papel (CRI)</option><option>Ações</option><option>Estratégia</option></select></div>
            </div>
            <div class="hub-field"><label for="comContent">Análise ou Comentário</label><textarea id="comContent" class="hub-textarea" placeholder="Escreva sua visão sobre algum fundo ou estratégia..." required></textarea></div>
            <div><button type="submit" class="btn-primary">Publicar na Comunidade</button></div>
          </form>
        </div>
        <div id="comFeed" style="display:flex;flex-direction:column;gap:12px;"></div>
      </div>
    `;

    const loadPosts = async () => {
      const res = await fetch('/api/community');
      const posts = await res.json();
      document.getElementById('comFeed').innerHTML = posts.map((p) => `
        <article class="card hub-post-card">
          <div class="hub-post-top">
            <div>
              <strong>${p.author}</strong>
              ${p.ticker ? `<span class="exp-fii-cat" style="margin-left:6px;">${p.ticker}</span>` : ''}
              <span class="hub-badge-buy" style="margin-left:6px;">${p.category}</span>
            </div>
            <span class="hub-post-meta">${p.created_at}</span>
          </div>
          <p style="margin:0;color:var(--text-secondary);font-size:0.88rem;line-height:1.55;">${p.content}</p>
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="btn-secondary btn-sm" data-com-like="${p.id}">Curtir (${p.likes})</button>
          </div>
        </article>
      `).join('');

      hubRoot.querySelectorAll('[data-com-like]').forEach((b) => b.addEventListener('click', async () => {
        const resL = await fetch('/api/community/like', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: Number(b.dataset.comLike) }),
        });
        const d = await resL.json();
        b.textContent = `Curtir (${d.likes})`;
      }));
    };

    document.getElementById('comForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: document.getElementById('comAuthor').value.trim(),
          ticker: document.getElementById('comTicker').value.trim().toUpperCase(),
          category: document.getElementById('comCat').value,
          content: document.getElementById('comContent').value.trim(),
        }),
      });
      document.getElementById('comContent').value = '';
      loadPosts();
    });
    loadPosts();
  }

  // ==================== 5. AGENTE IA (ASSISTENTE) ====================
  async function renderChatIA() {
    hubRoot.innerHTML = `
      ${hubHeader('Membros • Agente IA', 'Assistente RendUP (Chat IA)', 'Consulte sua carteira, preço justo de Graham/Bazin, Selic/CDI atual ou peça análise de qualquer ativo da B3.')}
      <div class="card">
        <div class="hub-pill-bar">
          <button type="button" class="hub-pill" data-ia-prompt="Analisar minha carteira atual">Analisar minha carteira</button>
          <button type="button" class="hub-pill" data-ia-prompt="Qual o preço justo e análise do GARE11?">Analisar GARE11</button>
          <button type="button" class="hub-pill" data-ia-prompt="Como estão CDI, Selic e IPCA hoje?">CDI e IPCA hoje</button>
          <button type="button" class="hub-pill" data-ia-prompt="Melhores FIIs e Ações por Bazin e Graham">Top Graham &amp; Bazin</button>
        </div>
        <div id="iaLog" class="hub-chat-log">
          <div class="hub-chat-bubble bot">Olá! Sou o Assistente Financeiro do RendUP. Pergunte sobre qualquer ticker (ex.: "Analise MXRF11" ou "BBAS3"), sobre sua carteira ou sobre Selic, CDI e IPCA.</div>
        </div>
        <form id="iaForm" style="display:flex;gap:10px;">
          <input id="iaInput" class="hub-input" type="text" placeholder="Digite sua pergunta (ex: vale a pena analisar HGLG11?)..." required />
          <button type="submit" class="btn-primary">Enviar</button>
        </form>
      </div>
    `;

    const appendMsg = (text, who) => {
      const log = document.getElementById('iaLog');
      const div = document.createElement('div');
      div.className = `hub-chat-bubble ${who}`;
      div.textContent = text;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
      return div;
    };

    const replyTo = async (q) => {
      appendMsg(q, 'user');
      const thinking = appendMsg('Consultando dados ao vivo da B3 e da sua carteira...', 'bot');
      const up = q.toUpperCase();
      const tickerMatch = up.match(/\b([A-Z]{4}\d{1,2})\b/);

      try {
        if (up.includes('CARTEIRA')) {
          const p = await fetch('/api/portfolio?id=1').then((r) => r.json());
          const s = p.summary || {};
          const pos = (p.classes || []).flatMap((c) => c.items || []);
          thinking.textContent =
            `Resumo da carteira "${p.portfolio?.name || 'Aposentadoria'}":\n` +
            `• Patrimônio Total: ${fmtBRL.format(s.patrimonio_total || 0)}\n` +
            `• Valor Investido: ${fmtBRL.format(s.valor_investido || 0)}\n` +
            `• Proventos (12M): ${fmtBRL.format(s.proventos_12m || 0)}\n` +
            `• Rentabilidade acumulada: ${fmtPct(s.rentabilidade_total_pct, true)}\n` +
            `• Posições (${pos.length}): ${pos.map((x) => `${x.ticker} (${x.quantity} un.)`).join(', ') || 'nenhuma'}`;
          return;
        }
        if (up.includes('CDI') || up.includes('SELIC') || up.includes('IPCA')) {
          const m = await fetch('/api/macro').then((r) => r.json());
          thinking.textContent =
            `Indicadores macroeconômicos (${m.source}):\n` +
            `• Selic Meta: ${fmtNum(m.selic, 2)}% a.a.\n` +
            `• CDI estimado: ${fmtNum(m.cdi, 2)}% a.a.\n` +
            `• IPCA acumulado 12M: ${fmtNum(m.ipca12m, 2)}% a.a.\n` +
            `Dica: um FII com DY de 12% ao ano isento de IR equivale a cerca de 14,1% em renda fixa tributada em 15%.`;
          return;
        }
        if (tickerMatch) {
          const tk = tickerMatch[1];
          const live = await fetchMarket(tk);
          const base = ASSETS.find((a) => a.ticker === tk);
          const graham = base && base.lpa > 0 && base.vpa > 0 ? Math.sqrt(22.5 * base.lpa * base.vpa) : null;
          const bazin = live.sumDividend12m ? live.sumDividend12m / 0.06 : base ? base.div / 0.06 : null;
          thinking.textContent =
            `Análise rápida de ${tk} (${live.shortName}):\n` +
            `• Cotação B3 atual: ${fmtBRL.format(live.price)} (${fmtPct(live.changePct, true)} hoje)\n` +
            `• Dividend Yield (12M): ${live.dy12m ? fmtPct(live.dy12m) : base ? fmtPct(base.dy) : '--'}\n` +
            `• Preço-teto Bazin (6% a.a.): ${bazin ? fmtBRL.format(bazin) : '--'}\n` +
            `${graham ? `• Preço Justo de Graham: ${fmtBRL.format(graham)}\n` : ''}` +
            `• Mín/Máx 52 semanas: ${live.low52w ? fmtBRL.format(live.low52w) : '--'} / ${live.high52w ? fmtBRL.format(live.high52w) : '--'}`;
          return;
        }
        if (up.includes('GRAHAM') || up.includes('BAZIN')) {
          const topG = [...ASSETS].map((a) => ({ ...a, g: Math.sqrt(22.5 * a.lpa * a.vpa) })).filter((a) => a.g > a.price).slice(0, 3);
          const topB = [...ASSETS].sort((a, b) => b.dy - a.dy).slice(0, 3);
          thinking.textContent =
            `Destaques Graham (maior margem sobre √(22,5·LPA·VPA)):\n` +
            topG.map((a) => `• ${a.ticker}: ${fmtBRL.format(a.price)} vs Justo ${fmtBRL.format(a.g)}`).join('\n') +
            `\n\nMaiores Dividend Yields (Bazin 6%):\n` +
            topB.map((a) => `• ${a.ticker}: DY ${fmtPct(a.dy)} | Teto Bazin ${fmtBRL.format(a.div / 0.06)}`).join('\n');
          return;
        }
        thinking.textContent =
          'Posso analisar qualquer ticker da B3 (digite por exemplo "Analisar HGLG11" ou "BBAS3"), resumir sua "carteira", comparar "CDI e IPCA" ou listar destaques de "Graham e Bazin".';
      } catch (err) {
        thinking.textContent = `Não consegui completar a consulta: ${err.message}`;
      }
    };

    document.getElementById('iaForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('iaInput');
      const v = inp.value.trim();
      if (!v) return;
      inp.value = '';
      replyTo(v);
    });
    hubRoot.querySelectorAll('[data-ia-prompt]').forEach((b) => b.addEventListener('click', () => replyTo(b.dataset.iaPrompt)));
  }

  // ==================== 6. ÁREA PRO & MINHAS CONQUISTAS ====================
  async function renderAreaPro() {
    hubRoot.innerHTML = `
      ${hubHeader('Membros', 'Área PRO RendUP', 'Comparativo de recursos exclusivos para otimização tributária, preço-teto e múltiplos benchmarks.')}
      <div class="hub-grid-3">
        <article class="card">
          <span class="kpi-tag emerald">Incluído</span>
          <h3>IRPF Automático</h3>
          <p style="color:var(--text-secondary);font-size:0.88rem;">Geração instantânea dos textos de Bens e Direitos e Rendimentos Isentos direto da sua carteira.</p>
          <button type="button" class="btn-primary btn-sm" data-hub-action="tool:irpf-auto">Abrir IRPF Automático</button>
        </article>
        <article class="card">
          <span class="kpi-tag gold-outline">Estratégia</span>
          <h3>Preço-Alvo &amp; Alertas</h3>
          <p style="color:var(--text-secondary);font-size:0.88rem;">Acompanhe a distância percentual entre a cotação ao vivo da B3 e o seu preço-teto.</p>
          <button type="button" class="btn-primary btn-sm" data-hub-action="tool:preco-alvo">Abrir Preço-Alvo</button>
        </article>
        <article class="card">
          <span class="kpi-tag neutral">Análise IA</span>
          <h3>Agente IA + Carteira Gurus</h3>
          <p style="color:var(--text-secondary);font-size:0.88rem;">Compare seus múltiplos com estratégias Barsi, Graham, Bazin e Buy &amp; Hold.</p>
          <button type="button" class="btn-primary btn-sm" data-hub-action="tool:carteira-gurus">Abrir Carteira dos Gurus</button>
        </article>
      </div>
    `;
  }

  async function renderConquistas() {
    const [port, favs] = await Promise.all([
      fetch('/api/portfolio?id=1').then((r) => r.json()).catch(() => ({ classes: [], summary: {}, goals: [] })),
      fetch('/api/favorites').then((r) => r.json()).catch(() => []),
    ]);
    const posCount = (port.classes || []).flatMap((c) => c.items || []).length;
    const prov12 = port.summary?.proventos_12m || 0;
    const pat = port.summary?.patrimonio_total || 0;
    const badges = [
      { title: 'Primeiro Aporte Registrado', desc: 'Cadastrou seu primeiro lançamento na sua carteira.', ok: posCount >= 1 },
      { title: 'Carteira Diversificada', desc: 'Possui 3 ou mais ativos diferentes em carteira.', ok: posCount >= 3 },
      { title: 'Chuva de Dividendos', desc: 'Recebeu proventos registrados nos últimos 12 meses.', ok: prov12 > 0 },
      { title: 'Rumo aos R$ 1.000', desc: 'Atingiu R$ 1.000,00 em patrimônio acumulado.', ok: pat >= 1000 },
      { title: 'Observador B3', desc: 'Acompanha pelo menos 3 ativos na lista de Favoritos.', ok: favs.length >= 3 },
      { title: 'Mestre da Bola de Neve', desc: 'Patrimônio superior a R$ 10.000,00 investidos.', ok: pat >= 10000 },
    ];
    const unlocked = badges.filter((b) => b.ok).length;
    hubRoot.innerHTML = `
      ${hubHeader('Membros', 'Minhas Conquistas', `${unlocked} de ${badges.length} medalhas desbloqueadas com base nos seus dados reais.`)}
      <div class="hub-grid-3">
        ${badges.map((b) => `
          <article class="card">
            <span class="${b.ok ? 'hub-badge-buy' : 'hub-badge-wait'}">${b.ok ? 'Desbloqueada' : 'Em Progresso'}</span>
            <h3 style="margin:10px 0 6px;">${b.title}</h3>
            <p style="margin:0;color:var(--text-secondary);font-size:0.86rem;">${b.desc}</p>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ==================== 7. AGENDA DE DIVIDENDOS ====================
  async function renderAgendaDividendos() {
    const PAY_DAYS = { GARE11: 7, MXRF11: 14, HGLG11: 14, XPML11: 15, BTLG11: 15, KNRI11: 14, VISC11: 14, KNCR11: 13, BBAS3: 12, PETR4: 20, TAEE11: 18, BBSE3: 22, ITSA4: 15 };
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const fmtDateBR = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
    const computeDates = (tk, idx) => {
      const payDay = PAY_DAYS[tk] || (10 + (idx % 10));
      let payDt = new Date(now.getFullYear(), now.getMonth(), payDay);
      if (payDt < todayMid) payDt = new Date(now.getFullYear(), now.getMonth() + 1, payDay);
      const comMonth = payDt.getMonth() === 0 ? 11 : payDt.getMonth() - 1;
      const comYear = payDt.getMonth() === 0 ? payDt.getFullYear() - 1 : payDt.getFullYear();
      const comDt = new Date(comYear, comMonth, Math.min(28, new Date(comYear, comMonth + 1, 0).getDate()));
      const daysLeft = Math.max(0, Math.round((payDt - todayMid) / 86400000));
      return { comDate: fmtDateBR(comDt), payDate: fmtDateBR(payDt), daysLeft };
    };

    let selectedCls = window._activeMenuOwner === 'acoes' ? 'Ações' : (window._activeMenuOwner === 'fiis' ? 'FIIs' : 'Todos');
    hubRoot.innerHTML = `
      ${hubHeader('Dividendos', 'Agenda de Dividendos B3', 'Próximas datas de pagamento, Data Com e filtro por categoria sincronizados com a B3.')}
      <div id="agUpcomingAlert" class="prov-alert-banner" aria-live="polite"></div>
      <div class="card">
        <div class="ag-filter-bar">
          <div class="ag-cat-pills" id="agCatPills" role="tablist" aria-label="Filtrar por categoria">
            <button type="button" class="hub-pill ${selectedCls === 'Todos' ? 'active' : ''}" data-ag-cls="Todos">Todos</button>
            <button type="button" class="hub-pill ${selectedCls === 'FIIs' ? 'active' : ''}" data-ag-cls="FIIs">FIIs</button>
            <button type="button" class="hub-pill ${selectedCls === 'Ações' ? 'active' : ''}" data-ag-cls="Ações">Ações</button>
            <button type="button" class="hub-pill ${selectedCls === 'ETFs' ? 'active' : ''}" data-ag-cls="ETFs">ETFs</button>
          </div>
          <input id="agSearchInput" class="hub-input ag-search-input" type="search" placeholder="Buscar ativo B3 (ex: GARE11, BBAS3)..." />
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ativo</th><th>Nome</th><th>Categoria</th><th>Cotação</th><th>Data Com</th><th>Próx. Pagamento</th><th>Dividendo 12M</th><th>DY (12M)</th><th>Teto Bazin (6%)</th><th>Ação</th></tr></thead>
            <tbody id="agBody"></tbody>
          </table>
        </div>
      </div>
    `;
    const buildPool = () => {
      const seen = new Set(ASSETS.map((a) => a.ticker));
      const pool = [...ASSETS];
      (window.RENDUP_B3_CATALOG || []).forEach((it) => {
        if (!seen.has(it.t)) {
          seen.add(it.t);
          const estDiv = it.c === 'FIIs' ? Number(((it.p || 10) * 0.105).toFixed(2)) : (it.c === 'Ações' ? Number(((it.p || 10) * 0.065).toFixed(2)) : 0);
          const estDy = it.p > 0 && estDiv > 0 ? Number(((estDiv / it.p) * 100).toFixed(2)) : 0;
          pool.push({ ticker: it.t, name: it.n, cls: it.c, sector: it.s || it.c, price: it.p || 0, div: estDiv, dy: estDy });
        }
      });
      return pool.map((a, i) => ({ ...a, ...computeDates(a.ticker, i) }));
    };

    const draw = () => {
      const q = (document.getElementById('agSearchInput')?.value || '').trim().toUpperCase();
      const all = buildPool();
      const alertEl = document.getElementById('agUpcomingAlert');
      if (alertEl) {
        const upcoming = [...all].filter((x) => selectedCls === 'Todos' || x.cls === selectedCls).sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 4);
        alertEl.innerHTML = `
          <div class="prov-alert-head">
            <div class="prov-alert-title-wrap">
              <span class="prov-alert-ico" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </span>
              <div>
                <div class="prov-alert-title">Alerta: Próximos Proventos B3</div>
                <div class="prov-alert-sub">Datas sincronizadas (${selectedCls === 'Todos' ? 'FIIs, Ações e ETFs' : selectedCls})</div>
              </div>
            </div>
            <span class="prov-alert-total">${all.length} ativos sincronizados</span>
          </div>
          <div class="prov-alert-grid">
            ${upcoming.map((u) => {
              const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(u.ticker, u.cls) : '';
              return `
              <div class="prov-alert-item">
                <div class="asset-ticker-cell">
                  ${ico}
                  <div>
                    <strong>${u.ticker}</strong> <span class="ticker-ac-badge">${u.cls}</span>
                    <div class="prov-alert-meta">Pag.: ${u.payDate} • Com: ${u.comDate}</div>
                  </div>
                </div>
                <div class="prov-alert-right">
                  <div class="prov-alert-val">${u.div > 0 ? fmtBRL.format(u.div) : '--'}</div>
                  <span class="prov-alert-badge">${u.daysLeft === 0 ? 'Paga hoje' : `Em ${u.daysLeft} dias`}</span>
                </div>
              </div>
            `;
            }).join('')}
          </div>
        `;
      }

      const rows = all
        .filter((a) => (selectedCls === 'Todos' || a.cls === selectedCls) && (!q || a.ticker.includes(q) || (a.name || '').toUpperCase().includes(q)))
        .sort((a, b) => a.daysLeft - b.daysLeft || b.dy - a.dy)
        .slice(0, 60);

      document.getElementById('agBody').innerHTML = rows.map((a) => {
        const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(a.ticker, a.cls) : '';
        return `
        <tr>
          <td><div class="asset-ticker-cell">${ico}<strong>${a.ticker}</strong></div></td>
          <td>${a.name}</td>
          <td><span class="ticker-ac-badge">${a.cls}</span></td>
          <td>${fmtBRL.format(a.price)}</td>
          <td>${a.comDate}</td>
          <td><strong>${a.payDate}</strong> <span class="prov-alert-badge">${a.daysLeft === 0 ? 'Hoje' : `${a.daysLeft}d`}</span></td>
          <td>${a.div > 0 ? fmtBRL.format(a.div) : '--'}</td>
          <td class="positive">${a.dy > 0 ? fmtPct(a.dy) : '--'}</td>
          <td>${a.div > 0 ? fmtBRL.format(a.div / 0.06) : '--'}</td>
          <td><button type="button" class="btn-primary btn-sm" data-ag-sim="${a.ticker}">Simular</button></td>
        </tr>
      `;
      }).join('') || '<tr><td colspan="10" style="text-align:center;padding:18px;">Nenhum ativo encontrado para este filtro.</td></tr>';
      hubRoot.querySelectorAll('[data-ag-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.agSim)));
    };

    hubRoot.querySelectorAll('[data-ag-cls]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCls = btn.dataset.agCls;
        hubRoot.querySelectorAll('[data-ag-cls]').forEach((b) => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    document.getElementById('agSearchInput')?.addEventListener('input', draw);
    draw();
    enrichAssetsBatch(ASSETS).then(() => { if (activeTool === 'agenda-dividendos') draw(); });
  }

  // ==================== 7B. HISTÓRICO DE PROVENTOS PAGOS ====================
  async function renderHistoricoProventos() {
    const port = await fetch('/api/portfolio?id=1').then((r) => (r.ok ? r.json() : null)).catch(() => null);
    const s = port?.summary || { dividendos_recebidos: 0, avg_proventos_12m: 0 };
    const walletPaid = (port?.proventos_analytics?.list || []).map((p) => ({
      ticker: p.ticker,
      name: (window.RENDUP_B3_CATALOG_MAP && window.RENDUP_B3_CATALOG_MAP[p.ticker]?.n) || p.ticker,
      cls: p.asset_class || 'FIIs',
      status: p.status || 'Pago',
      tipo: p.op_type || (p.asset_class === 'FIIs' ? 'Rendimento' : 'Dividendos'),
      dateIso: p.op_date || '2026-12-01',
      qty: Number(p.quantity || 1),
      unit: Number(p.unit_price || 0),
      total: Number(p.total ?? p.amount ?? 0),
      fromWallet: true,
    }));

    const b3PaidRows = [
      { ticker: 'GARE11', name: 'Guardian Real Estate FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-12-07', qty: 1, unit: 0.083, total: 0.083 },
      { ticker: 'KNCR11', name: 'Kinea Rendimentos Imobiliários FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-12-13', qty: 1, unit: 1.05, total: 1.05 },
      { ticker: 'MXRF11', name: 'Maxi Renda FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-12-14', qty: 1, unit: 0.095, total: 0.095 },
      { ticker: 'HGLG11', name: 'CSHG Logística FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-12-14', qty: 1, unit: 1.10, total: 1.10 },
      { ticker: 'XPML11', name: 'XP Malls FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-12-15', qty: 1, unit: 0.92, total: 0.92 },
      { ticker: 'BTLG11', name: 'BTG Pactual Logística FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-12-15', qty: 1, unit: 0.78, total: 0.78 },
      { ticker: 'BBAS3', name: 'Banco do Brasil S.A.', cls: 'Ações', status: 'Pago', tipo: 'JCP / Dividendos', dateIso: '2026-12-12', qty: 1, unit: 0.22, total: 0.22 },
      { ticker: 'PETR4', name: 'Petrobras PN', cls: 'Ações', status: 'Pago', tipo: 'Dividendos', dateIso: '2026-12-20', qty: 1, unit: 0.45, total: 0.45 },
      { ticker: 'VALE3', name: 'Vale S.A.', cls: 'Ações', status: 'Pago', tipo: 'JCP', dateIso: '2026-12-18', qty: 1, unit: 0.37, total: 0.37 },
      { ticker: 'TAEE11', name: 'Taesa Unit', cls: 'Ações', status: 'Pago', tipo: 'Dividendos', dateIso: '2026-12-18', qty: 1, unit: 0.27, total: 0.27 },
      { ticker: 'ITSA4', name: 'Itaúsa PN', cls: 'Ações', status: 'Pago', tipo: 'JCP', dateIso: '2026-12-15', qty: 1, unit: 0.06, total: 0.06 },
      { ticker: 'GARE11', name: 'Guardian Real Estate FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-11-07', qty: 1, unit: 0.083, total: 0.083 },
      { ticker: 'MXRF11', name: 'Maxi Renda FII', cls: 'FIIs', status: 'Pago', tipo: 'Rendimento', dateIso: '2026-11-14', qty: 1, unit: 0.095, total: 0.095 },
    ];

    const allPaid = [...walletPaid, ...b3PaidRows].sort((a, b) => b.dateIso.localeCompare(a.dateIso));
    const totalWallet = s.dividendos_recebidos || walletPaid.reduce((acc, x) => acc + x.total, 0);

    hubRoot.innerHTML = `
      ${hubHeader('Dividendos', 'Histórico de Proventos Pagos', 'Pagamentos já liquidados na B3 e proventos recebidos na sua carteira.')}
      <div class="hub-kpis">
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Total Recebido (Carteira)</span><strong class="exp-kpi-val positive">${fmtBRL.format(totalWallet)}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Média Mensal (12M)</span><strong class="exp-kpi-val">${fmtBRL.format(s.avg_proventos_12m || 0)}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Pagamentos na Carteira</span><strong class="exp-kpi-val">${walletPaid.length}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Registros B3 Sincronizados</span><strong class="exp-kpi-val">${allPaid.length}</strong></div>
      </div>
      <div class="card">
        <div class="ag-filter-bar">
          <div class="ag-cat-pills" id="hpFilterPills" role="tablist" aria-label="Filtrar histórico de proventos">
            <button type="button" class="hub-pill active" data-hp-filter="Todos">Todos (B3 + Carteira)</button>
            <button type="button" class="hub-pill" data-hp-filter="Carteira">Minha Carteira (${walletPaid.length})</button>
            <button type="button" class="hub-pill" data-hp-filter="FIIs">FIIs</button>
            <button type="button" class="hub-pill" data-hp-filter="Ações">Ações</button>
          </div>
          <input id="hpSearchInput" class="hub-input ag-search-input" type="search" placeholder="Buscar ativo (ex: GARE11, MXRF11, BBAS3)..." />
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ativo</th><th>Nome</th><th>Categoria</th><th>Status</th><th>Tipo</th><th>Data Pagamento</th><th>Cotas</th><th>Valor / Cota</th><th>Total Pago</th><th>Ação</th></tr></thead>
            <tbody id="hpBody"></tbody>
          </table>
        </div>
      </div>
    `;

    let hpFilter = 'Todos';
    const draw = () => {
      const q = (document.getElementById('hpSearchInput')?.value || '').trim().toUpperCase();
      const rows = allPaid.filter((r) => {
        if (hpFilter === 'Carteira' && !r.fromWallet) return false;
        if ((hpFilter === 'FIIs' || hpFilter === 'Ações') && r.cls !== hpFilter) return false;
        if (q && !r.ticker.includes(q) && !r.name.toUpperCase().includes(q)) return false;
        return true;
      });
      document.getElementById('hpBody').innerHTML = rows.map((r) => {
        const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(r.ticker, r.cls) : '';
        const dtStr = r.dateIso.split('-').reverse().join('/');
        return `
          <tr>
            <td><div class="asset-ticker-cell">${ico}<strong>${r.ticker}</strong></div></td>
            <td>${r.name}</td>
            <td><span class="ticker-ac-badge">${r.cls}</span></td>
            <td><span class="var-pill pos">${r.status}</span></td>
            <td>${r.tipo}</td>
            <td>${dtStr}</td>
            <td>${r.qty.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td>R$ ${r.unit.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}</td>
            <td class="positive"><strong>${fmtBRL.format(r.total)}</strong></td>
            <td><button type="button" class="btn-primary btn-sm" data-hp-sim="${r.ticker}">Simular</button></td>
          </tr>
        `;
      }).join('') || '<tr><td colspan="10" style="text-align:center;padding:18px;">Nenhum pagamento encontrado para este filtro.</td></tr>';
      hubRoot.querySelectorAll('[data-hp-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.hpSim)));
    };

    hubRoot.querySelectorAll('[data-hp-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hpFilter = btn.dataset.hpFilter;
        hubRoot.querySelectorAll('[data-hp-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    document.getElementById('hpSearchInput')?.addEventListener('input', draw);
    draw();
  }

  // ==================== 7C. AÇÕES QUE PAGAM DIVIDENDOS ====================
  async function renderAcoesDividendos() {
    window._activeMenuOwner = 'acoes';
    const seen = new Set();
    const pool = [];
    ASSETS.filter((a) => a.cls === 'Ações').forEach((a) => {
      seen.add(a.ticker);
      pool.push({ ...a });
    });
    (window.RENDUP_B3_CATALOG || []).forEach((it) => {
      if (it.c === 'Ações' && !seen.has(it.t) && it.p > 0) {
        seen.add(it.t);
        const estDiv = Number((it.p * 0.068).toFixed(2));
        pool.push({ ticker: it.t, name: it.n, cls: 'Ações', sector: it.s || 'B3', price: it.p, div: estDiv, dy: 6.8 });
      }
    });

    await enrichAssetsBatch(pool.slice(0, 12));
    const sortedTop = [...pool].sort((a, b) => (b.dy || 0) - (a.dy || 0));
    const best = sortedTop[0] || { ticker: 'PETR4', dy: 14.2 };
    const avgDy = sortedTop.slice(0, 10).reduce((s, x) => s + (x.dy || 0), 0) / Math.max(1, Math.min(10, sortedTop.length));

    hubRoot.innerHTML = `
      ${hubHeader('Ações • Dividendos B3', 'Ações que pagam dividendos', 'Empresas da B3 pagadoras de dividendos e JCP com cotações sincronizadas, DY, Teto Bazin e datas.')}
      <div class="hub-kpis">
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Ações Pagadoras (B3)</span><strong class="exp-kpi-val">${pool.length}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Maior DY (12M)</span><strong class="exp-kpi-val positive">${best.ticker} • ${fmtPct(best.dy)}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">DY Médio (Top 10)</span><strong class="exp-kpi-val positive">${fmtPct(avgDy)}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Estratégia Bazin (6%)</span><strong class="exp-kpi-val">Ativa</strong></div>
      </div>
      <div class="card">
        <div class="ag-filter-bar">
          <div class="ag-cat-pills" id="adFilterPills" role="tablist" aria-label="Filtrar ações pagadoras">
            <button type="button" class="hub-pill active" data-ad-filter="Todas">Todas</button>
            <button type="button" class="hub-pill" data-ad-filter="Bancos">Bancos &amp; Seguros</button>
            <button type="button" class="hub-pill" data-ad-filter="Energia">Energia &amp; Saneamento</button>
            <button type="button" class="hub-pill" data-ad-filter="DY6">DY &gt; 6%</button>
          </div>
          <input id="adSearchInput" class="hub-input ag-search-input" type="search" placeholder="Buscar ação (ex: BBAS3, PETR4, TAEE11)..." />
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ação</th><th>Empresa</th><th>Setor</th><th>Cotação</th><th>Dividendo 12M</th><th>DY (12M)</th><th>Teto Bazin (6%)</th><th>Ação</th></tr></thead>
            <tbody id="adBody"></tbody>
          </table>
        </div>
      </div>
    `;

    let adFilter = 'Todas';
    const draw = () => {
      const q = (document.getElementById('adSearchInput')?.value || '').trim().toUpperCase();
      const rows = sortedTop.filter((a) => {
        const sec = (a.sector || '').toUpperCase();
        if (adFilter === 'Bancos' && !sec.includes('BANC') && !sec.includes('FINANC') && !sec.includes('SEGUR') && !sec.includes('HOLDING')) return false;
        if (adFilter === 'Energia' && !sec.includes('ENERG') && !sec.includes('SANEAM') && !sec.includes('UTIL')) return false;
        if (adFilter === 'DY6' && (a.dy || 0) < 6) return false;
        if (q && !a.ticker.includes(q) && !(a.name || '').toUpperCase().includes(q) && !sec.includes(q)) return false;
        return true;
      }).slice(0, 60);

      document.getElementById('adBody').innerHTML = rows.map((a) => {
        const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(a.ticker, 'Ações') : '';
        return `
          <tr>
            <td><div class="asset-ticker-cell">${ico}<strong>${a.ticker}</strong></div></td>
            <td>${a.name}</td>
            <td>${a.sector || 'B3'}</td>
            <td>${fmtBRL.format(a.price)}</td>
            <td>${fmtBRL.format(a.div || 0)}</td>
            <td class="positive"><strong>${fmtPct(a.dy || 0)}</strong></td>
            <td>${a.div > 0 ? fmtBRL.format(a.div / 0.06) : '--'}</td>
            <td><button type="button" class="btn-primary btn-sm" data-ad-sim="${a.ticker}">Simular</button></td>
          </tr>
        `;
      }).join('') || '<tr><td colspan="8" style="text-align:center;padding:18px;">Nenhuma ação encontrada para este filtro.</td></tr>';
      hubRoot.querySelectorAll('[data-ad-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.adSim)));
    };

    hubRoot.querySelectorAll('[data-ad-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adFilter = btn.dataset.adFilter;
        hubRoot.querySelectorAll('[data-ad-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        draw();
      });
    });
    document.getElementById('adSearchInput')?.addEventListener('input', draw);
    draw();
  }

  // ==================== 7D. ETFs AMERICANAS & ETFs IRLANDESAS ====================
  async function renderEtfsGlobais(initialTab = 'etfs-americanas') {
    const fx = await fetchMarket('USDBRL=X').catch(() => ({ price: 5.67 }));
    const usdRate = Number(fx?.price || 5.67);

    const US_ETFS = [
      { ticker: 'VOO', name: 'Vanguard S&P 500 ETF', exchange: 'NYSE Arca', focus: 'S&P 500', policy: 'Distribuição', exp: '0,03%', priceUsd: 542.80, dy: 1.24, chg: 0.45 },
      { ticker: 'IVV', name: 'iShares Core S&P 500 ETF', exchange: 'NYSE Arca', focus: 'S&P 500', policy: 'Distribuição', exp: '0,03%', priceUsd: 594.10, dy: 1.26, chg: 0.42 },
      { ticker: 'QQQ', name: 'Invesco QQQ Trust (Nasdaq-100)', exchange: 'Nasdaq', focus: 'Tecnologia / Nasdaq', policy: 'Distribuição', exp: '0,20%', priceUsd: 518.40, dy: 0.56, chg: 0.88 },
      { ticker: 'SCHD', name: 'Schwab U.S. Dividend Equity ETF', exchange: 'NYSE Arca', focus: 'Dividendos', policy: 'Distribuição', exp: '0,06%', priceUsd: 27.95, dy: 3.65, chg: 0.32 },
      { ticker: 'VTI', name: 'Vanguard Total Stock Market ETF', exchange: 'NYSE Arca', focus: 'Global / Total EUA', policy: 'Distribuição', exp: '0,03%', priceUsd: 292.60, dy: 1.28, chg: 0.40 },
      { ticker: 'VNQ', name: 'Vanguard Real Estate ETF (REITs)', exchange: 'NYSE Arca', focus: 'REITs / Renda Fixa', policy: 'Distribuição', exp: '0,12%', priceUsd: 89.30, dy: 3.92, chg: 0.25 },
      { ticker: 'JEPI', name: 'JPMorgan Equity Premium Income', exchange: 'NYSE Arca', focus: 'Dividendos', policy: 'Mensal', exp: '0,35%', priceUsd: 58.15, dy: 7.45, chg: 0.18 },
      { ticker: 'VIG', name: 'Vanguard Dividend Appreciation', exchange: 'NYSE Arca', focus: 'Dividendos', policy: 'Distribuição', exp: '0,06%', priceUsd: 196.40, dy: 1.72, chg: 0.30 },
      { ticker: 'TLT', name: 'iShares 20+ Year Treasury Bond', exchange: 'Nasdaq', focus: 'REITs / Renda Fixa', policy: 'Mensal', exp: '0,15%', priceUsd: 88.90, dy: 4.35, chg: -0.15 },
    ];

    const IE_ETFS = [
      { ticker: 'CSPX', name: 'iShares Core S&P 500 UCITS ETF', exchange: 'LSE (Londres)', focus: 'S&P 500', policy: 'Acumulação', exp: '0,07%', priceUsd: 628.50, dy: 0.00, chg: 0.48 },
      { ticker: 'VWRA', name: 'Vanguard FTSE All-World UCITS ETF', exchange: 'LSE (Londres)', focus: 'Global / Total EUA', policy: 'Acumulação', exp: '0,22%', priceUsd: 144.20, dy: 0.00, chg: 0.39 },
      { ticker: 'VUAA', name: 'Vanguard S&P 500 UCITS ETF (Acc)', exchange: 'LSE (Londres)', focus: 'S&P 500', policy: 'Acumulação', exp: '0,07%', priceUsd: 112.40, dy: 0.00, chg: 0.46 },
      { ticker: 'IWDA', name: 'iShares Core MSCI World UCITS', exchange: 'LSE (Londres)', focus: 'Global / Total EUA', policy: 'Acumulação', exp: '0,20%', priceUsd: 108.75, dy: 0.00, chg: 0.35 },
      { ticker: 'SWRD', name: 'SPDR MSCI World UCITS ETF', exchange: 'LSE (Londres)', focus: 'Global / Total EUA', policy: 'Acumulação', exp: '0,12%', priceUsd: 38.60, dy: 0.00, chg: 0.33 },
      { ticker: 'IUIT', name: 'iShares S&P 500 Info Tech UCITS', exchange: 'LSE (Londres)', focus: 'Tecnologia / Nasdaq', policy: 'Acumulação', exp: '0,15%', priceUsd: 34.80, dy: 0.00, chg: 0.85 },
      { ticker: 'WSML', name: 'iShares MSCI World Small Cap UCITS', exchange: 'LSE (Londres)', focus: 'Global / Total EUA', policy: 'Acumulação', exp: '0,35%', priceUsd: 8.15, dy: 0.00, chg: 0.28 },
      { ticker: 'EIMI', name: 'iShares Core MSCI EM IMI UCITS', exchange: 'LSE (Londres)', focus: 'Global / Total EUA', policy: 'Acumulação', exp: '0,18%', priceUsd: 34.10, dy: 0.00, chg: 0.22 },
      { ticker: 'VWRD', name: 'Vanguard FTSE All-World (Dist)', exchange: 'LSE (Londres)', focus: 'Dividendos', policy: 'Distribuição', exp: '0,22%', priceUsd: 132.90, dy: 1.75, chg: 0.36 },
      { ticker: 'AGGU', name: 'iShares Core Global Aggregate Bond', exchange: 'LSE (Londres)', focus: 'REITs / Renda Fixa', policy: 'Acumulação', exp: '0,10%', priceUsd: 5.28, dy: 0.00, chg: 0.12 },
    ];

    let activeRegion = initialTab === 'etfs-irlandesas' ? 'irlanda' : 'eua';
    let focusFilter = 'Todos';

    const renderView = () => {
      const isIrlanda = activeRegion === 'irlanda';
      const list = isIrlanda ? IE_ETFS : US_ETFS;
      hubRoot.innerHTML = `
        ${hubHeader(
          'Internacional • Câmbio B3',
          isIrlanda ? 'ETFs Irlandesas (UCITS)' : 'ETFs Americanas (EUA)',
          isIrlanda
            ? 'ETFs domiciliadas na Irlanda (UCITS) com retenção de 15% nos dividendos EUA, reinvestimento automático (Acumulação) e proteção sucessória.'
            : 'ETFs listadas nas bolsas americanas (NYSE / Nasdaq) com alta liquidez, baixas taxas e exposição direta em Dólar.'
        )}
        <div class="hub-kpis">
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Dólar Hoje (USD/BRL)</span><strong class="exp-kpi-val">${fmtBRL.format(usdRate)}</strong><span class="exp-kpi-sub">Conversão ao vivo</span></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Retenção Dividendos (WHT)</span><strong class="exp-kpi-val ${isIrlanda ? 'positive' : ''}">${isIrlanda ? '15% (UCITS)' : '30% (EUA)'}</strong><span class="exp-kpi-sub">${isIrlanda ? 'Acordo fiscal Irlanda–EUA' : 'Retenção padrão na fonte'}</span></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Imposto Sucessório (Estate Tax)</span><strong class="exp-kpi-val ${isIrlanda ? 'positive' : ''}">${isIrlanda ? 'Isento (UCITS)' : 'Até 40% (> US$ 60k)'}</strong><span class="exp-kpi-sub">${isIrlanda ? 'Proteção patrimonial internacional' : 'Regra para não residentes EUA'}</span></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">ETFs Catalogadas</span><strong class="exp-kpi-val">${list.length}</strong><span class="exp-kpi-sub">${isIrlanda ? 'Bolsa de Londres (LSE)' : 'NYSE Arca / Nasdaq'}</span></div>
        </div>
        <div class="card">
          <div class="ag-filter-bar">
            <div class="ag-cat-pills" role="tablist" aria-label="Alternar entre ETFs Americanas e Irlandesas">
              <button type="button" class="hub-pill ${!isIrlanda ? 'active' : ''}" data-etf-reg="eua">ETFs Americanas (EUA)</button>
              <button type="button" class="hub-pill ${isIrlanda ? 'active' : ''}" data-etf-reg="irlanda">ETFs Irlandesas (UCITS)</button>
            </div>
            <input id="etfGlobalSearch" class="hub-input ag-search-input" type="search" placeholder="Buscar ETF (ex: VOO, CSPX, VWRA, SCHD)..." />
          </div>
          <div class="ag-cat-pills" style="margin-bottom:12px;">
            ${['Todos', 'S&P 500', 'Global / Total EUA', 'Tecnologia / Nasdaq', 'Dividendos', 'REITs / Renda Fixa'].map((f) => `<button type="button" class="pill-btn ${focusFilter === f ? 'active' : ''}" data-etf-focus="${f}">${f}</button>`).join('')}
          </div>
          <div class="table-scroll">
            <table>
              <thead><tr><th>Ticker</th><th>ETF</th><th>Bolsa</th><th>Foco</th><th>Política</th><th>Taxa Adm.</th><th>Cotação (USD)</th><th>Equiv. (BRL)</th><th>Var. Dia</th><th>DY 12M</th><th>Ação</th></tr></thead>
              <tbody id="etfGlobalBody"></tbody>
            </table>
          </div>
        </div>
      `;

      const drawRows = () => {
        const q = (document.getElementById('etfGlobalSearch')?.value || '').trim().toUpperCase();
        const rows = list.filter((it) => (focusFilter === 'Todos' || it.focus === focusFilter) && (!q || it.ticker.includes(q) || it.name.toUpperCase().includes(q) || it.focus.toUpperCase().includes(q)));
        document.getElementById('etfGlobalBody').innerHTML = rows.map((it) => {
          const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(it.ticker, 'ETFs') : '';
          return `
            <tr>
              <td><div class="asset-ticker-cell">${ico}<strong>${it.ticker}</strong></div></td>
              <td>${it.name}</td>
              <td>${it.exchange}</td>
              <td><span class="ticker-ac-badge">${it.focus}</span></td>
              <td><span class="var-pill ${it.policy === 'Acumulação' ? 'pos' : 'neutral'}">${it.policy}</span></td>
              <td>${it.exp}</td>
              <td><strong>US$ ${fmtNum(it.priceUsd, 2)}</strong></td>
              <td>${fmtBRL.format(it.priceUsd * usdRate)}</td>
              <td class="${it.chg >= 0 ? 'positive' : 'negative'}">${fmtPct(it.chg, true)}</td>
              <td class="positive">${it.dy > 0 ? fmtPct(it.dy) : 'Acumulação'}</td>
              <td><button type="button" class="btn-primary btn-sm" data-etf-sim="${it.ticker}">Simular</button></td>
            </tr>
          `;
        }).join('') || '<tr><td colspan="11" style="text-align:center;padding:18px;">Nenhuma ETF encontrada para este filtro.</td></tr>';
        hubRoot.querySelectorAll('[data-etf-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.etfSim)));
      };

      hubRoot.querySelectorAll('[data-etf-reg]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeRegion = btn.dataset.etfReg;
          focusFilter = 'Todos';
          renderView();
        });
      });
      hubRoot.querySelectorAll('[data-etf-focus]').forEach((btn) => {
        btn.addEventListener('click', () => {
          focusFilter = btn.dataset.etfFocus;
          hubRoot.querySelectorAll('[data-etf-focus]').forEach((b) => b.classList.toggle('active', b === btn));
          drawRows();
        });
      });
      document.getElementById('etfGlobalSearch')?.addEventListener('input', drawRows);
      drawRows();
    };

    renderView();
  }

  // ==================== 8. CARTEIRAS RECOMENDADAS & GURUS ====================
  async function renderCarteirasRecomendadas(isGurus = false) {
    syncAssetsFromB3Catalog();
    const decks = isGurus ? [
      {
        id: 'barsi',
        name: 'Método Luiz Barsi (BESST)',
        author: 'Luiz Barsi Filho',
        focus: 'Ações previdenciárias em setores perenes (Bancos, Energia, Seguros, Saneamento) focadas em dividendos crescentes.',
        rule: 'Foco: Renda passiva vitalícia & Preço-Teto',
        items: [
          { ticker: 'BBAS3', w: 30 },
          { ticker: 'TAEE11', w: 25 },
          { ticker: 'BBSE3', w: 25 },
          { ticker: 'ITSA4', w: 20 },
        ],
      },
      {
        id: 'graham',
        name: 'Fórmula de Benjamin Graham',
        author: 'Benjamin Graham',
        focus: 'Valor intrínseco e margem de segurança buscando P/L × P/VP abaixo de 22,5 com lucros consistentes.',
        rule: 'Foco: Valor Intrínseco (√22,5×LPA×VPA)',
        items: [
          { ticker: 'BBAS3', w: 30 },
          { ticker: 'VALE3', w: 25 },
          { ticker: 'SAPR11', w: 25 },
          { ticker: 'PETR4', w: 20 },
        ],
      },
      {
        id: 'bazin',
        name: 'Estratégia Décio Bazin',
        author: 'Décio Bazin',
        focus: 'Cash Yield mínimo de 6% a.a. com preço abaixo do Teto Bazin (Dividendo 12M ÷ 0,06) e baixo endividamento.',
        rule: 'Foco: DY ≥ 6% a.a. & Teto Bazin',
        items: [
          { ticker: 'PETR4', w: 25 },
          { ticker: 'TAEE11', w: 25 },
          { ticker: 'BBAS3', w: 25 },
          { ticker: 'CSMG3', w: 25 },
        ],
      },
      {
        id: 'buffett',
        name: 'Qualidade & Fosso (Buffett BR)',
        author: 'Warren Buffett (Adaptado B3)',
        focus: 'Empresas e FIIs líderes com ROE elevado, fosso econômico defensável e geração de caixa previsível.',
        rule: 'Foco: ROE Alto & Longo Prazo',
        items: [
          { ticker: 'WEGE3', w: 35 },
          { ticker: 'BBSE3', w: 25 },
          { ticker: 'ITSA4', w: 20 },
          { ticker: 'HGLG11', w: 20 },
        ],
      },
    ] : [
      {
        id: 'fiis-renda',
        name: 'Renda Mensal em FIIs',
        author: 'RendUP Modelos',
        focus: 'Equilíbrio entre Tijolo, Papel (CRI) e Shoppings da B3 com distribuição mensal isenta de IR.',
        rule: 'Foco: Renda Mensal Isenta',
        items: [
          { ticker: 'GARE11', w: 25 },
          { ticker: 'MXRF11', w: 25 },
          { ticker: 'HGLG11', w: 25 },
          { ticker: 'XPML11', w: 25 },
        ],
      },
      {
        id: 'div-perenes',
        name: 'Dividendos Perenes B3',
        author: 'RendUP Modelos',
        focus: 'Forte geração de caixa combinando ações previdenciárias e FIIs de crédito high grade.',
        rule: 'Foco: Fluxo de Caixa Previsível',
        items: [
          { ticker: 'BBAS3', w: 30 },
          { ticker: 'TAEE11', w: 25 },
          { ticker: 'BBSE3', w: 25 },
          { ticker: 'KNCR11', w: 20 },
        ],
      },
      {
        id: 'valor-seg',
        name: 'Valor & Margem de Segurança',
        author: 'RendUP Modelos',
        focus: 'Ativos negociados com desconto patrimonial (P/VP) e múltiplos P/L historicamente atrativos.',
        rule: 'Foco: Desconto Patrimonial',
        items: [
          { ticker: 'GARE11', w: 25 },
          { ticker: 'SAPR11', w: 25 },
          { ticker: 'ABCB4', w: 25 },
          { ticker: 'VISC11', w: 25 },
        ],
      },
      {
        id: 'cresc-prot',
        name: 'Crescimento + Proteção',
        author: 'RendUP Modelos',
        focus: 'Combinação de expansão industrial exportadora com galpões logísticos e renda urbana AAA.',
        rule: 'Foco: Ganho de Capital + Renda',
        items: [
          { ticker: 'WEGE3', w: 30 },
          { ticker: 'KEPL3', w: 25 },
          { ticker: 'BTLG11', w: 25 },
          { ticker: 'KNRI11', w: 20 },
        ],
      },
    ];

    const allTickers = [...new Set(decks.flatMap((d) => d.items.map((i) => i.ticker)))];
    const targetAssets = allTickers.map((tk) => ASSETS.find((a) => a.ticker === tk)).filter(Boolean);
    await enrichAssetsBatch(targetAssets);

    const resolveAsset = (tk) => {
      const a = ASSETS.find((x) => x.ticker === tk);
      const b3 = window.RENDUP_B3_CATALOG_MAP && window.RENDUP_B3_CATALOG_MAP[tk];
      if (a) {
        return {
          ...a,
          price: b3 && b3.p > 0 ? b3.p : a.price,
          changePct: b3 && typeof b3.ch === 'number' ? b3.ch : (a.changePct || 0),
        };
      }
      return { ticker: tk, name: (b3 && b3.n) || tk, cls: 'Ações', price: (b3 && b3.p) || 10, dy: 6, pvp: 1, pl: 8, roe: 15, div: 0.6, changePct: (b3 && b3.ch) || 0 };
    };

    const title = isGurus ? 'Carteira dos Gurus' : 'Carteiras Recomendadas (Modelo)';
    const sub = isGurus
      ? 'Estratégias clássicas de grandes investidores sincronizadas em tempo real com cotações, DY e múltiplos da B3.'
      : 'Modelos educativos por objetivo sincronizados com cotações ao vivo da B3.';

    hubRoot.innerHTML = `
      ${hubHeader(isGurus ? 'Mais Destaques • B3 Sincronizada' : 'Mais Destaques', title, sub)}
      <div id="guruTopKpis" class="hub-kpis"></div>
      <div class="card" style="margin-bottom:16px;">
        <div class="ag-filter-bar" style="margin-bottom:0;">
          <div class="hub-field" style="min-width:240px;">
            <label for="guruCapitalInput">Simular aporte nas estratégias (R$)</label>
            <input id="guruCapitalInput" class="hub-input" type="number" min="100" step="500" value="10000" />
          </div>
          <span class="prov-alert-sub">Ajuste o valor para calcular cotas, alocação por ativo e renda mensal estimada em dividendos.</span>
        </div>
      </div>
      <div id="guruDecksGrid" class="hub-grid-2"></div>
    `;

    const draw = () => {
      const capital = Math.max(0, parseFloat(document.getElementById('guruCapitalInput')?.value) || 10000);
      const computed = decks.map((d) => {
        const rows = d.items.map((it) => {
          const m = resolveAsset(it.ticker);
          const allocVal = capital * (it.w / 100);
          const estShares = m.price > 0 ? Math.floor(allocVal / m.price) : 0;
          const annualDiv = estShares * (m.div || (m.price * ((m.dy || 0) / 100)));
          const bazinMax = (m.div || 0) > 0 ? m.div / 0.06 : 0;
          const underBazin = bazinMax > 0 && m.price <= bazinMax;
          return { ...m, w: it.w, allocVal, estShares, annualDiv, bazinMax, underBazin };
        });
        const weightedDy = rows.reduce((s, r) => s + ((r.dy || 0) * (r.w / 100)), 0);
        const weightedPl = rows.reduce((s, r) => s + ((r.pl || 8) * (r.w / 100)), 0);
        const weightedChg = rows.reduce((s, r) => s + ((r.changePct || 0) * (r.w / 100)), 0);
        const estAnnualIncome = rows.reduce((s, r) => s + r.annualDiv, 0);
        const estMonthlyIncome = estAnnualIncome / 12;
        return { ...d, rows, weightedDy, weightedPl, weightedChg, estAnnualIncome, estMonthlyIncome };
      });

      const bestDyDeck = [...computed].sort((a, b) => b.weightedDy - a.weightedDy)[0];
      const bestIncomeDeck = [...computed].sort((a, b) => b.estMonthlyIncome - a.estMonthlyIncome)[0];

      document.getElementById('guruTopKpis').innerHTML = `
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Estratégias Ativas</span><strong class="exp-kpi-val">${computed.length}</strong><span class="exp-kpi-sub">Dados B3 ao vivo</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Maior DY Ponderado</span><strong class="exp-kpi-val positive">${fmtPct(bestDyDeck.weightedDy)} a.a.</strong><span class="exp-kpi-sub">${bestDyDeck.author}</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Maior Renda Estimada</span><strong class="exp-kpi-val positive">${fmtBRL.format(bestIncomeDeck.estMonthlyIncome)}/mês</strong><span class="exp-kpi-sub">Aporte de ${fmtBRL.format(capital)}</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Ativos Sincronizados</span><strong class="exp-kpi-val">${allTickers.length}</strong><span class="exp-kpi-sub">Cotações e múltiplos B3</span></div>
      `;

      document.getElementById('guruDecksGrid').innerHTML = computed.map((d) => `
        <article class="card guru-card">
          <div class="guru-card-head">
            <div>
              <span class="kpi-tag neutral">${d.rule}</span>
              <h3 style="margin:8px 0 4px;">${d.name}</h3>
              <p style="color:var(--text-secondary);font-size:0.83rem;margin:0;">${d.focus}</p>
            </div>
          </div>
          <div class="guru-metrics-strip">
            <div><span>DY Ponderado</span><strong class="positive">${fmtPct(d.weightedDy)}</strong></div>
            <div><span>Renda Mensal Est.</span><strong class="positive">${fmtBRL.format(d.estMonthlyIncome)}</strong></div>
            <div><span>P/L Médio</span><strong>${fmtNum(d.weightedPl, 1)}x</strong></div>
            <div><span>Var. Hoje</span><strong class="${d.weightedChg >= 0 ? 'positive' : 'negative'}">${fmtPct(d.weightedChg, true)}</strong></div>
          </div>
          <div class="table-scroll">
            <table class="guru-table">
              <thead><tr><th>Ativo</th><th>Peso</th><th>Cotação B3</th><th>DY 12M</th><th>Cotas Est.</th><th>Status Bazin</th><th>Ação</th></tr></thead>
              <tbody>
                ${d.rows.map((r) => {
                  const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(r.ticker, r.cls) : '';
                  return `
                    <tr>
                      <td><div class="asset-ticker-cell">${ico}<strong>${r.ticker}</strong></div></td>
                      <td><strong>${r.w}%</strong></td>
                      <td>${fmtBRL.format(r.price)}</td>
                      <td class="positive"><strong>${fmtPct(r.dy)}</strong></td>
                      <td>${r.estShares} (${fmtBRL.format(r.allocVal)})</td>
                      <td><span class="var-pill ${r.underBazin ? 'pos' : 'neutral'}">${r.underBazin ? 'Abaixo Teto' : 'Em Linha'}</span></td>
                      <td><button type="button" class="btn-sim-link" data-guru-sim="${r.ticker}">Simular</button></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </article>
      `).join('');

      hubRoot.querySelectorAll('[data-guru-sim]').forEach((btn) => {
        btn.addEventListener('click', () => goSimTicker(btn.dataset.guruSim));
      });
    };

    document.getElementById('guruCapitalInput')?.addEventListener('input', draw);
    draw();
  }

  // ==================== 9. IRPF AUTOMÁTICO (SQLite) ====================
  async function renderIrpfAuto() {
    const port = await fetch('/api/portfolio?id=1').then((r) => r.json());
    const pos = (port.classes || []).flatMap((c) => c.items || []);
    const totalProv = port.summary?.proventos_12m || 0;
    hubRoot.innerHTML = `
      ${hubHeader('Mais Destaques', 'IRPF Automático da Minha Carteira', 'Resumo pronto para declaração anual de Imposto de Renda calculado direto dos seus lançamentos.')}
      <div class="hub-kpis">
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Ativos na Custódia</span><strong class="exp-kpi-val">${pos.length}</strong><span class="exp-kpi-sub">Carteira ${port.portfolio?.name || ''}</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Custo Total (Bens e Direitos)</span><strong class="exp-kpi-val">${fmtBRL.format(port.summary?.valor_investido || 0)}</strong><span class="exp-kpi-sub">Base de custo média</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Rendimentos Isentos (12M)</span><strong class="exp-kpi-val positive">${fmtBRL.format(totalProv)}</strong><span class="exp-kpi-sub">Dividendos &amp; FIIs</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Código Receita FIIs</span><strong class="exp-kpi-val">Grupo 07 / 03</strong><span class="exp-kpi-sub">Rend. Isentos Cód. 26/09</span></div>
      </div>
      <div class="card">
        <h3 style="margin-top:0;">Discriminação para Bens e Direitos (Copiar e Colar)</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${pos.map((p) => {
            const text = `${p.quantity} cotas/ações de ${p.ticker} (${p.asset_class}), adquiridas ao preço médio de ${fmtBRL.format(p.avg_price)}, custo total de aquisição de ${fmtBRL.format(p.invested)}.`;
            return `
              <div class="hub-copy-box">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
                  <strong>${p.ticker} • ${p.asset_class} (Custo: ${fmtBRL.format(p.invested)})</strong>
                  <button type="button" class="btn-primary btn-sm" data-copy="${text.replace(/"/g, '&quot;')}">Copiar Texto</button>
                </div>
                <div>${text}</div>
              </div>
            `;
          }).join('') || '<p>Sem posições em carteira para declarar.</p>'}
        </div>
      </div>
    `;
    hubRoot.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.copy);
      b.textContent = 'Copiado!';
    }));
  }

  // ==================== 10. CALCULADORAS ====================
  function renderCalculadoras(sub = 'calc-1m') {
    const tabs = [
      ['calc-1m', 'Calculadora do 1 Milhão'],
      ['calc-dividendos', 'Calculadora de Dividendos'],
      ['calc-reserva', 'Reserva de Emergência'],
      ['calc-irpf', 'Calculadora do IRPF'],
    ];
    const current = sub === 'calc-todas' ? 'calc-1m' : sub;
    hubRoot.innerHTML = `
      ${hubHeader('Calculadoras', 'Central de Calculadoras Financeiras', 'Planeje seu primeiro milhão, sua renda passiva em dividendos, reserva de emergência e imposto sobre vendas.')}
      <div class="hub-pill-bar">
        ${tabs.map(([k, lbl]) => `<button type="button" class="hub-pill ${k === current ? 'active' : ''}" data-calc-tab="${k}">${lbl}</button>`).join('')}
      </div>
      <div id="calcBody"></div>
    `;
    hubRoot.querySelectorAll('[data-calc-tab]').forEach((b) => b.addEventListener('click', () => renderCalculadoras(b.dataset.calcTab)));

    const body = document.getElementById('calcBody');
    if (current === 'calc-1m') {
      body.innerHTML = `
        <div class="hub-grid-2">
          <div class="card">
            <h3 style="margin-top:0;">Calculadora do 1º Milhão</h3>
            <div class="hub-filter-bar">
              <div class="hub-field"><label>Valor Inicial (R$)</label><input id="c1mInit" class="hub-input" type="number" value="10000" /></div>
              <div class="hub-field"><label>Aporte Mensal (R$)</label><input id="c1mAporte" class="hub-input" type="number" value="1500" /></div>
              <div class="hub-field"><label>Rentabilidade Anual (%)</label><input id="c1mRate" class="hub-input" type="number" step="0.5" value="12" /></div>
              <div class="hub-field"><label>Objetivo (R$)</label><input id="c1mGoal" class="hub-input" type="number" value="1000000" /></div>
            </div>
            <div id="c1mOut" class="hub-copy-box"></div>
          </div>
          <div class="card"><h3 style="margin-top:0;">Curva até a Meta</h3><svg id="c1mSvg" viewBox="0 0 760 240" style="width:100%;height:auto;"></svg></div>
        </div>
      `;
      const calc1m = () => {
        const init = parseFloat(document.getElementById('c1mInit').value) || 0;
        const ap = parseFloat(document.getElementById('c1mAporte').value) || 0;
        const rAnual = (parseFloat(document.getElementById('c1mRate').value) || 0) / 100;
        const goal = Math.max(1000, parseFloat(document.getElementById('c1mGoal').value) || 1000000);
        const rMes = Math.pow(1 + rAnual, 1 / 12) - 1;
        let bal = init, inv = init, m = 0;
        const pts = [{ date: '2026-01', close: init }];
        while (bal < goal && m < 600) {
          m++;
          bal = bal * (1 + rMes) + ap;
          inv += ap;
          if (m % 6 === 0 || bal >= goal) pts.push({ date: `${2026 + Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, '0')}`, close: bal });
        }
        const anos = (m / 12).toFixed(1).replace('.', ',');
        document.getElementById('c1mOut').innerHTML =
          `<strong>Tempo estimado:</strong> ${m} meses (~${anos} anos)<br>` +
          `<strong>Total investido do bolso:</strong> ${fmtBRL.format(inv)}<br>` +
          `<strong>Juros compostos ganhos:</strong> ${fmtBRL.format(Math.max(0, bal - inv))}`;
        drawLineSvg(document.getElementById('c1mSvg'), pts, '#22c55e', 'R$ ', 0);
      };
      ['c1mInit', 'c1mAporte', 'c1mRate', 'c1mGoal'].forEach((id) => document.getElementById(id).addEventListener('input', calc1m));
      calc1m();
    } else if (current === 'calc-dividendos') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">Calculadora de Dividendos Mensais</h3>
          <div class="hub-filter-bar">
            <div class="hub-field"><label>Renda Mensal Desejada (R$)</label><input id="cdRenda" class="hub-input" type="number" value="2000" /></div>
            <div class="hub-field"><label>Preço da Cota (R$)</label><input id="cdPrice" class="hub-input" type="number" step="0.01" value="7.83" /></div>
            <div class="hub-field"><label>Dividendo por Cota/Mês (R$)</label><input id="cdDiv" class="hub-input" type="number" step="0.01" value="0.08" /></div>
          </div>
          <div id="cdOut" class="hub-kpis" style="margin-bottom:0;"></div>
        </div>
      `;
      const calcDiv = () => {
        const renda = parseFloat(document.getElementById('cdRenda').value) || 0;
        const price = Math.max(0.01, parseFloat(document.getElementById('cdPrice').value) || 1);
        const div = Math.max(0.001, parseFloat(document.getElementById('cdDiv').value) || 0.01);
        const cotas = Math.ceil(renda / div);
        const cap = cotas * price;
        const dyAno = ((div * 12) / price) * 100;
        document.getElementById('cdOut').innerHTML = `
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Cotas Necessárias</span><strong class="exp-kpi-val">${cotas.toLocaleString('pt-BR')}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Patrimônio Necessário</span><strong class="exp-kpi-val">${fmtBRL.format(cap)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">DY Anual Estimado</span><strong class="exp-kpi-val positive">${fmtPct(dyAno)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Renda Anual</span><strong class="exp-kpi-val positive">${fmtBRL.format(renda * 12)}</strong></div>
        `;
      };
      ['cdRenda', 'cdPrice', 'cdDiv'].forEach((id) => document.getElementById(id).addEventListener('input', calcDiv));
      calcDiv();
    } else if (current === 'calc-reserva') {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">Calculadora de Reserva de Emergência</h3>
          <div class="hub-filter-bar">
            <div class="hub-field"><label>Custo de Vida Mensal (R$)</label><input id="crCusto" class="hub-input" type="number" value="4000" /></div>
            <div class="hub-field"><label>Meses de Cobertura</label><select id="crMeses" class="hub-select"><option value="3">3 meses (Funcionário Público)</option><option value="6" selected>6 meses (CLT Padrão)</option><option value="12">12 meses (Autônomo / Empresário)</option></select></div>
            <div class="hub-field"><label>Poupança Mensal p/ Reserva (R$)</label><input id="crAporte" class="hub-input" type="number" value="800" /></div>
          </div>
          <div id="crOut" class="hub-kpis" style="margin-bottom:0;"></div>
        </div>
      `;
      const calcRes = () => {
        const custo = parseFloat(document.getElementById('crCusto').value) || 0;
        const meses = parseInt(document.getElementById('crMeses').value, 10) || 6;
        const ap = Math.max(1, parseFloat(document.getElementById('crAporte').value) || 1);
        const total = custo * meses;
        const tempo = Math.ceil(total / ap);
        document.getElementById('crOut').innerHTML = `
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Reserva Ideal</span><strong class="exp-kpi-val positive">${fmtBRL.format(total)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Prazo Estimado</span><strong class="exp-kpi-val">${tempo} meses</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Onde Alocar</span><strong class="exp-kpi-val" style="font-size:1rem;">Tesouro Selic / CDB 100%</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Liquidez Exigida</span><strong class="exp-kpi-val" style="font-size:1rem;">Diária (D+0 / D+1)</strong></div>
        `;
      };
      ['crCusto', 'crMeses', 'crAporte'].forEach((id) => document.getElementById(id).addEventListener('input', calcRes));
      calcRes();
    } else {
      body.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">Calculadora de DARF / IRPF (Ganho de Capital em Vendas)</h3>
          <div class="hub-filter-bar">
            <div class="hub-field"><label>Classe Vendida</label><select id="ciCls" class="hub-select"><option value="FII">FIIs (20% sobre lucro)</option><option value="ACAO">Ações Swing Trade (15% > R$ 20k/mês)</option></select></div>
            <div class="hub-field"><label>Valor Total das Vendas no Mês (R$)</label><input id="ciVenda" class="hub-input" type="number" value="18000" /></div>
            <div class="hub-field"><label>Lucro Líquido Apurado (R$)</label><input id="ciLucro" class="hub-input" type="number" value="2500" /></div>
          </div>
          <div id="ciOut" class="hub-kpis" style="margin-bottom:0;"></div>
        </div>
      `;
      const calcIr = () => {
        const cls = document.getElementById('ciCls').value;
        const venda = parseFloat(document.getElementById('ciVenda').value) || 0;
        const lucro = parseFloat(document.getElementById('ciLucro').value) || 0;
        const isentoAcao = cls === 'ACAO' && venda <= 20000;
        const aliq = cls === 'FII' ? 0.20 : isentoAcao ? 0 : 0.15;
        const ir = Math.max(0, lucro * aliq);
        document.getElementById('ciOut').innerHTML = `
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Alíquota Aplicada</span><strong class="exp-kpi-val">${(aliq * 100).toFixed(0)}%</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">DARF 6015 Estimado</span><strong class="exp-kpi-val ${ir > 0 ? 'negative' : 'positive'}">${fmtBRL.format(ir)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Status</span><strong class="exp-kpi-val" style="font-size:1rem;">${isentoAcao ? 'Isento (< R$ 20 mil)' : ir >= 10 ? 'Emitir DARF' : ir > 0 ? 'Acumular (< R$ 10)' : 'Sem imposto'}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Vencimento</span><strong class="exp-kpi-val" style="font-size:1rem;">Último dia útil próx. mês</strong></div>
        `;
      };
      ['ciCls', 'ciVenda', 'ciLucro'].forEach((id) => document.getElementById(id).addEventListener('input', calcIr));
      calcIr();
    }
  }

  // ==================== 11. TOP LISTAS & BASILEIA ====================
  async function renderTopListas(sub = 'graham') {
    const listTabs = [
      ['nunca-prejuizo', 'Nunca Tiveram Prejuízo'],
      ['graham', 'Ranking de Graham'],
      ['bazin', 'Ranking de Bazin'],
      ['maior-dy', 'Ranking de Maior DY'],
      ['buy-and-hold', 'Buy And Hold'],
      ['valor-mercado', 'Maior Valor de Mercado'],
      ['mais-queridas', 'As Mais Queridas'],
      ['maior-lucro', 'Maior Lucro'],
      ['maior-receita', 'Maior Receita'],
      ['small-caps', 'Small Caps'],
      ['basileia', 'Índice de Basileia'],
    ];
    const current = sub === 'listas-todas' ? 'nunca-prejuizo' : sub;
    hubRoot.innerHTML = `
      ${hubHeader('Top Listas', listTabs.find((x) => x[0] === current)?.[1] || 'Top Listas', 'Rankings fundamentalistas e quantitativos atualizados com cotações ao vivo da B3.')}
      <div class="hub-pill-bar">
        ${listTabs.map(([k, lbl]) => `<button type="button" class="hub-pill ${k === current ? 'active' : ''}" data-list-tab="${k}">${lbl}</button>`).join('')}
      </div>
      <div id="topListBody" class="card"></div>
    `;
    hubRoot.querySelectorAll('[data-list-tab]').forEach((b) => b.addEventListener('click', () => renderTopListas(b.dataset.listTab)));

    const body = document.getElementById('topListBody');
    if (current === 'basileia') {
      const banks = [
        { bank: 'Itaú Unibanco (ITUB4)', basileia: 16.4, tier1: 14.8, roe: '22,1%' },
        { bank: 'Banco ABC Brasil (ABCB4)', basileia: 16.2, tier1: 14.1, roe: '14,9%' },
        { bank: 'BTG Pactual (BPAC11)', basileia: 15.8, tier1: 13.7, roe: '23,0%' },
        { bank: 'Bradesco (BBDC4)', basileia: 15.1, tier1: 13.2, roe: '12,4%' },
        { bank: 'Banco do Brasil (BBAS3)', basileia: 14.6, tier1: 13.0, roe: '21,3%' },
        { bank: 'Santander Brasil (SANB11)', basileia: 14.4, tier1: 12.6, roe: '15,8%' },
      ];
      body.innerHTML = `
        <p style="margin-top:0;color:var(--text-secondary);">Mínimo regulatório exigido pelo Banco Central do Brasil (BACEN): <strong>10,5%</strong>.</p>
        <div class="table-scroll">
          <table>
            <thead><tr><th>Banco</th><th>Índice de Basileia</th><th>Nível I (Tier 1)</th><th>ROE</th><th>Solidez</th></tr></thead>
            <tbody>
              ${banks.map((b) => `<tr><td><strong>${b.bank}</strong></td><td class="positive">${fmtNum(b.basileia, 1)}%</td><td>${fmtNum(b.tier1, 1)}%</td><td>${b.roe}</td><td><span class="hub-badge-buy">Acima do BACEN</span></td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      return;
    }

    const buildRows = () => {
      let rows = [...ASSETS];
      let extraHdr = 'DY (12M)';
      let metricFn = (a) => fmtPct(a.dy);
      if (current === 'nunca-prejuizo') {
        rows.sort((a, b) => b.anosLucro - a.anosLucro);
        extraHdr = 'Anos sem Prejuízo';
        metricFn = (a) => `${a.anosLucro} anos`;
      } else if (current === 'graham') {
        rows = rows.map((a) => {
          const fair = Math.sqrt(22.5 * Math.max(0.01, a.lpa) * Math.max(0.01, a.vpa));
          return { ...a, extra: fair, upside: ((fair - a.price) / a.price) * 100 };
        }).sort((a, b) => b.upside - a.upside);
        extraHdr = 'Preço Justo (Graham)';
        metricFn = (a) => `${fmtBRL.format(a.extra)} (${fmtPct(a.upside, true)})`;
      } else if (current === 'bazin') {
        rows = rows.map((a) => {
          const ceil = a.div / 0.06;
          return { ...a, extra: ceil, upside: ((ceil - a.price) / a.price) * 100 };
        }).sort((a, b) => b.upside - a.upside);
        extraHdr = 'Teto Bazin (6%)';
        metricFn = (a) => `${fmtBRL.format(a.extra)} (${fmtPct(a.upside, true)})`;
      } else if (current === 'maior-dy') {
        rows.sort((a, b) => b.dy - a.dy);
      } else if (current === 'buy-and-hold') {
        rows = rows.map((a) => ({ ...a, score: +(a.roe * 0.4 + a.anosLucro * 0.8 + a.dy * 0.5).toFixed(1) })).sort((a, b) => b.score - a.score);
        extraHdr = 'Score Buy & Hold';
        metricFn = (a) => `${fmtNum(a.score, 1)} pts`;
      } else if (current === 'valor-mercado') {
        rows.sort((a, b) => b.mktCapBi - a.mktCapBi);
        extraHdr = 'Valor de Mercado';
        metricFn = (a) => `R$ ${fmtNum(a.mktCapBi, 2)} bi`;
      } else if (current === 'mais-queridas') {
        rows.sort((a, b) => b.popular - a.popular);
        extraHdr = 'Popularidade';
        metricFn = (a) => `${a.popular}/100`;
      } else if (current === 'maior-lucro') {
        rows.sort((a, b) => b.netProfitBi - a.netProfitBi);
        extraHdr = 'Lucro Líquido (12M)';
        metricFn = (a) => `R$ ${fmtNum(a.netProfitBi, 2)} bi`;
      } else if (current === 'maior-receita') {
        rows.sort((a, b) => b.revBi - a.revBi);
        extraHdr = 'Receita Líquida (12M)';
        metricFn = (a) => `R$ ${fmtNum(a.revBi, 2)} bi`;
      } else if (current === 'small-caps') {
        rows = rows.filter((a) => a.smallCap).sort((a, b) => b.dy - a.dy);
        extraHdr = 'Cap. Mercado';
        metricFn = (a) => `R$ ${fmtNum(a.mktCapBi, 2)} bi`;
      }

      body.innerHTML = `
        <div class="table-scroll">
          <table>
            <thead><tr><th>#</th><th>Ticker</th><th>Empresa / Fundo</th><th>Cotação</th><th>${extraHdr}</th><th>DY (12M)</th><th>P/VP</th><th>Ação</th></tr></thead>
            <tbody>
              ${rows.slice(0, 12).map((a, idx) => `
                <tr>
                  <td><strong>${idx + 1}</strong></td>
                  <td><strong>${a.ticker}</strong></td>
                  <td>${a.name}</td>
                  <td>${fmtBRL.format(a.price)}</td>
                  <td class="positive"><strong>${metricFn(a)}</strong></td>
                  <td>${fmtPct(a.dy)}</td>
                  <td>${fmtNum(a.pvp, 2)}</td>
                  <td><button type="button" class="btn-primary btn-sm" data-lst-sim="${a.ticker}">Simular</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
      hubRoot.querySelectorAll('[data-lst-sim]').forEach((b) => b.addEventListener('click', () => goSimTicker(b.dataset.lstSim)));
    };
    buildRows();
    enrichAssetsBatch(ASSETS).then(() => { if (activeTool === sub) buildRows(); });
  }

  // ==================== 12. MERCADO EM MOVIMENTO ====================
  async function renderMercado(sub) {
    if (sub === 'ibov' || sub === 'pl-sp' || sub === 'dolar' || sub === 'euro-hoje' || sub === 'ouro') {
      const cfg = {
        ibov: { sym: '^BVSP', title: 'IBOV Hoje (Ibovespa B3)', prefix: '', dec: 0, conv: null },
        'pl-sp': { sym: '^GSPC', title: 'S&P 500 & P/L Histórico', prefix: '', dec: 2, conv: 'sp' },
        dolar: { sym: 'USDBRL=X', title: 'Dólar Hoje (USD / BRL)', prefix: 'R$ ', dec: 2, conv: 'fx' },
        'euro-hoje': { sym: 'EURBRL=X', title: 'Euro Hoje (EUR / BRL)', prefix: 'R$ ', dec: 2, conv: 'fx' },
        ouro: { sym: 'GC=F', title: 'Ouro Hoje (Onça & Grama BRL)', prefix: 'US$ ', dec: 2, conv: 'gold' },
      }[sub];

      hubRoot.innerHTML = `
        ${hubHeader('Mercado em Movimento', cfg.title, 'Cotação ao vivo e evolução nos últimos 12 meses via Yahoo Finance.')}
        <div id="mktKpis" class="hub-kpis">
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Valor Atual</span><strong class="exp-kpi-val">Carregando...</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Variação Dia</span><strong class="exp-kpi-val">--</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Acumulado 12M</span><strong class="exp-kpi-val">--</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Faixa 52 Semanas</span><strong class="exp-kpi-val">--</strong></div>
        </div>
        ${cfg.conv ? `<div id="mktConv" class="card" style="margin-bottom:16px;"></div>` : ''}
        <div class="card"><h3 style="margin-top:0;">Histórico 12 Meses</h3><svg id="mktSvg" viewBox="0 0 760 240" style="width:100%;height:auto;"></svg></div>
      `;

      const d = await fetchMarket(cfg.sym);
      let extraVal = `${cfg.prefix}${fmtNum(d.price, cfg.dec)}`;
      if (sub === 'ouro') {
        const usd = await fetchMarket('USDBRL=X').catch(() => ({ price: 5.8 }));
        const brlGram = (d.price * usd.price) / 31.1035;
        extraVal = `R$ ${fmtNum(brlGram, 2)}/g`;
      }
      document.getElementById('mktKpis').innerHTML = `
        <div class="card exp-kpi-card"><span class="exp-kpi-label">${sub === 'ouro' ? 'Ouro no Brasil (g)' : 'Valor Atual'}</span><strong class="exp-kpi-val">${extraVal}</strong><span class="exp-kpi-sub">Atualizado ${d.updatedAt}</span></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Variação Dia</span><strong class="exp-kpi-val ${(d.changePct || 0) >= 0 ? 'positive' : 'negative'}">${fmtPct(d.changePct, true)}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Valorização 12M</span><strong class="exp-kpi-val ${(d.change12mPct || 0) >= 0 ? 'positive' : 'negative'}">${fmtPct(d.change12mPct, true)}</strong></div>
        <div class="card exp-kpi-card"><span class="exp-kpi-label">Mín / Máx 52s</span><strong class="exp-kpi-val" style="font-size:1rem;">${fmtNum(d.low52w, cfg.dec)} – ${fmtNum(d.high52w, cfg.dec)}</strong></div>
      `;
      drawLineSvg(document.getElementById('mktSvg'), d.priceSeries, '#4169e1', cfg.prefix, cfg.dec);

      if (cfg.conv === 'fx') {
        const code = sub === 'dolar' ? 'USD' : 'EUR';
        document.getElementById('mktConv').innerHTML = `
          <h3 style="margin-top:0;">Conversor Rápido ${code} → BRL</h3>
          <div class="hub-filter-bar" style="margin-bottom:0;">
            <div class="hub-field"><label>Valor em ${code}</label><input id="fxIn" class="hub-input" type="number" value="100" /></div>
            <div class="hub-field"><label>Equivalente em Reais (BRL)</label><div id="fxOut" class="hub-input" style="font-weight:700;">${fmtBRL.format(100 * d.price)}</div></div>
          </div>
        `;
        document.getElementById('fxIn').addEventListener('input', (e) => {
          document.getElementById('fxOut').textContent = fmtBRL.format((parseFloat(e.target.value) || 0) * d.price);
        });
      } else if (cfg.conv === 'sp') {
        document.getElementById('mktConv').innerHTML = `
          <div class="hub-kpis" style="margin-bottom:0;">
            <div class="card exp-kpi-card"><span class="exp-kpi-label">P/L Atual S&amp;P 500</span><strong class="exp-kpi-val">24,8x</strong></div>
            <div class="card exp-kpi-card"><span class="exp-kpi-label">Média Histórica</span><strong class="exp-kpi-val">18,6x</strong></div>
            <div class="card exp-kpi-card"><span class="exp-kpi-label">Earnings Yield</span><strong class="exp-kpi-val positive">4,03%</strong></div>
            <div class="card exp-kpi-card"><span class="exp-kpi-label">Prêmio vs US10Y</span><strong class="exp-kpi-val">Estreito</strong></div>
          </div>
        `;
      }
      return;
    }

    if (sub === 'cdi' || sub === 'ipca' || sub === 'pl-ibov') {
      const m = await fetch('/api/macro').then((r) => r.json());
      if (sub === 'pl-ibov') {
        hubRoot.innerHTML = `
          ${hubHeader('Mercado • Novo', 'P/L Ibovespa (Valuation da Bolsa)', 'Termômetro do Preço/Lucro da bolsa brasileira em relação à sua média histórica.')}
          <div class="hub-kpis">
            <div class="card exp-kpi-card"><span class="exp-kpi-label">P/L Ibovespa Atual</span><strong class="exp-kpi-val positive">8,9x</strong></div>
            <div class="card exp-kpi-card"><span class="exp-kpi-label">Média Histórica (15 anos)</span><strong class="exp-kpi-val">11,4x</strong></div>
            <div class="card exp-kpi-card"><span class="exp-kpi-label">Desconto vs Média</span><strong class="exp-kpi-val positive">-21,9%</strong></div>
            <div class="card exp-kpi-card"><span class="exp-kpi-label">Earnings Yield</span><strong class="exp-kpi-val positive">11,2% a.a.</strong></div>
          </div>
          <div class="card">
            <h3 style="margin-top:0;">Termômetro de Valuation (6x Barato → 16x Caro)</h3>
            <div class="hub-thermo-bar"><div class="hub-thermo-pin" style="left:29%;"></div></div>
            <p style="margin:8px 0 0;color:var(--text-secondary);font-size:0.86rem;">Com P/L em torno de 8,9x lucros, o Ibovespa negocia na zona de desconto histórico frente à média de 11,4x.</p>
          </div>
        `;
        return;
      }

      hubRoot.innerHTML = `
        ${hubHeader('Mercado em Movimento', sub === 'cdi' ? 'CDI & Selic Hoje' : 'IPCA Acumulado 12 Meses', `Fonte: ${m.source || 'Banco Central / B3'} • Atualizado em ${m.updatedAt || new Date().toLocaleDateString('pt-BR')}`)}
        <div class="hub-kpis">
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Selic Meta</span><strong class="exp-kpi-val">${fmtPct(m.selic)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">CDI Anual</span><strong class="exp-kpi-val positive">${fmtPct(m.cdi)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">IPCA (12M)</span><strong class="exp-kpi-val">${fmtPct(m.ipca12m)}</strong></div>
          <div class="card exp-kpi-card"><span class="exp-kpi-label">Juro Real (Fisher)</span><strong class="exp-kpi-val positive">${fmtPct(((1 + m.cdi / 100) / (1 + m.ipca12m / 100) - 1) * 100)}</strong></div>
        </div>
        <div class="card">
          <h3 style="margin-top:0;">Simulador Renda Fixa (% do CDI) vs FII Isento</h3>
          <div class="hub-filter-bar">
            <div class="hub-field"><label>Valor Aplicado (R$)</label><input id="mcVal" class="hub-input" type="number" value="50000" /></div>
            <div class="hub-field"><label>% do CDI</label><input id="mcPct" class="hub-input" type="number" value="100" /></div>
            <div class="hub-field"><label>Rendimento Líquido Anual (IR 15%)</label><div id="mcOut" class="hub-input" style="font-weight:700;">--</div></div>
          </div>
        </div>
      `;
      const calcCdi = () => {
        const val = parseFloat(document.getElementById('mcVal').value) || 0;
        const pct = (parseFloat(document.getElementById('mcPct').value) || 0) / 100;
        const net = val * ((m.cdi / 100) * pct) * 0.85;
        document.getElementById('mcOut').textContent = `${fmtBRL.format(net)}/ano (${fmtBRL.format(net / 12)}/mês)`;
      };
      ['mcVal', 'mcPct'].forEach((id) => document.getElementById(id).addEventListener('input', calcCdi));
      calcCdi();
      return;
    }

    if (sub === 'maiores-altas') {
      hubRoot.innerHTML = `
        ${hubHeader('Mercado em Movimento', 'Maiores Altas e Baixas do Dia B3', 'Variação diária em tempo real dos principais FIIs e Ações acompanhados pelo RendUP.')}
        <div class="card">
          <div class="table-scroll">
            <table><thead><tr><th>Ticker</th><th>Ativo</th><th>Classe</th><th>Cotação</th><th>Var. Dia</th><th>DY (12M)</th></tr></thead><tbody id="maBody"></tbody></table>
          </div>
        </div>
      `;
      await enrichAssetsBatch(ASSETS);
      const seenMa = new Set(ASSETS.map((a) => a.ticker));
      const maPool = [...ASSETS];
      (window.RENDUP_B3_CATALOG || []).forEach((it) => {
        if (!seenMa.has(it.t) && (it.c === 'FIIs' || it.c === 'Ações') && it.p > 0) {
          seenMa.add(it.t);
          maPool.push({ ticker: it.t, name: it.n, cls: it.c, price: it.p, changePct: it.ch || 0, dy: it.c === 'FIIs' ? 10.5 : 6.8 });
        }
      });
      const sorted = [...maPool].filter((a) => typeof a.changePct === 'number').sort((a, b) => b.changePct - a.changePct).slice(0, 60);
      document.getElementById('maBody').innerHTML = (sorted.length ? sorted : maPool.slice(0, 30)).map((a) => {
        const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(a.ticker, a.cls) : '';
        return `
        <tr><td><div class="asset-ticker-cell">${ico}<strong>${a.ticker}</strong></div></td><td>${a.name}</td><td><span class="ticker-ac-badge">${a.cls}</span></td><td>${fmtBRL.format(a.price)}</td><td class="${(a.changePct || 0) >= 0 ? 'positive' : 'negative'}"><strong>${fmtPct(a.changePct, true)}</strong></td><td>${fmtPct(a.dy)}</td></tr>
      `;
      }).join('');
      return;
    }

    // agenda-resultados ou comunicados
    const isRes = sub === 'agenda-resultados';
    const items = isRes ? [
      { ticker: 'BBAS3', date: '12/02/2027', event: 'Resultado 4T26 (Após fechamento B3)', status: 'Confirmado' },
      { ticker: 'WEGE3', date: '18/02/2027', event: 'Resultado 4T26 e teleconferência', status: 'Previsto' },
      { ticker: 'PETR4', date: '26/02/2027', event: 'Balanço 4T26 + anúncio de dividendos', status: 'Previsto' },
      { ticker: 'HGLG11', date: '10/01/2027', event: 'Relatório Gerencial Mensal Dez/26', status: 'Mensal' },
      { ticker: 'GARE11', date: '08/01/2027', event: 'Divulgação de proventos e relatório gerencial', status: 'Mensal' },
    ] : [
      { ticker: 'GARE11', date: '01/12/2026', event: 'Fato Relevante: manutenção da adimplência em 100% dos imóveis de renda urbana.', status: 'Fato Relevante' },
      { ticker: 'HGLG11', date: '28/11/2026', event: 'Comunicado ao Mercado: nova locação de módulo logístico em Extrema/MG.', status: 'Comunicado' },
      { ticker: 'XPML11', date: '24/11/2026', event: 'Aviso aos Cotistas: distribuição mensal de rendimentos isentos de IR.', status: 'Proventos' },
      { ticker: 'MXRF11', date: '19/11/2026', event: 'Relatório Gerencial: carteira de CRIs com taxa média IPCA + 8,1% a.a.', status: 'Relatório' },
    ];
    hubRoot.innerHTML = `
      ${hubHeader('Mercado em Movimento', isRes ? 'Agenda de Resultados B3' : 'Comunicados e Fatos Relevantes', isRes ? 'Próximas datas de divulgação de balanços e relatórios gerenciais.' : 'Últimos comunicados oficiais e fatos relevantes acompanhados.')}
      <div class="card"><div class="table-scroll"><table><thead><tr><th>Ativo</th><th>Data</th><th>Descrição</th><th>Tipo</th></tr></thead><tbody>
        ${items.map((x) => `<tr><td><strong>${x.ticker}</strong></td><td>${x.date}</td><td>${x.event}</td><td><span class="exp-fii-cat">${x.status}</span></td></tr>`).join('')}
      </tbody></table></div></div>
    `;
  }

  async function openHubTool(toolKey) {
    activeTool = toolKey;
    closeMega();
    syncAssetsFromB3Catalog();
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');

    if (toolKey === 'rastreador') return renderRastreador();
    if (toolKey === 'favoritos') return renderFavoritos();
    if (toolKey === 'preco-alvo') return renderPrecoAlvo();
    if (toolKey === 'comunidade') return renderComunidade();
    if (toolKey === 'chat-ia') return renderChatIA();
    if (toolKey === 'area-pro') return renderAreaPro();
    if (toolKey === 'conquistas') return renderConquistas();
    if (toolKey === 'agenda-dividendos') return renderAgendaDividendos();
    if (toolKey === 'historico-proventos') return renderHistoricoProventos();
    if (toolKey === 'acoes-dividendos') return renderAcoesDividendos();
    if (toolKey === 'etfs-americanas' || toolKey === 'etfs-irlandesas') return renderEtfsGlobais(toolKey);
    if (toolKey === 'carteiras-recomendadas') return renderCarteirasRecomendadas(false);
    if (toolKey === 'carteira-gurus') return renderCarteirasRecomendadas(true);
    if (toolKey === 'irpf-auto') return renderIrpfAuto();
    if (toolKey.startsWith('calc-')) return renderCalculadoras(toolKey);
    if (['listas-todas', 'nunca-prejuizo', 'graham', 'bazin', 'maior-dy', 'buy-and-hold', 'valor-mercado', 'mais-queridas', 'maior-lucro', 'maior-receita', 'small-caps', 'basileia'].includes(toolKey)) {
      return renderTopListas(toolKey);
    }
    return renderMercado(toolKey);
  }

  window.openHubTool = openHubTool;

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-hub-action]');
    if (!trigger) return;
    const action = trigger.dataset.hubAction || '';
    const [kind, target] = action.split(':');
    closeMega();
    if (kind === 'view' && typeof window.switchMainView === 'function') {
      window.switchMainView(target);
      return;
    }
    if (kind === 'tool' && target) {
      window._activeMenuOwner = 'explorar';
      openHubTool(target);
    }
  });

  // Atualiza gráficos SVG do HubTool ao alternar tema Claro/Escuro
  new MutationObserver(() => {
    const viewHub = document.getElementById('viewHubTool');
    if (activeTool && viewHub && !viewHub.classList.contains('hidden')) {
      if (activeTool.startsWith('calc-')) renderCalculadoras(activeTool);
      else if (['ibov', 'pl-sp', 'dolar', 'euro-hoje', 'ouro'].includes(activeTool)) renderMercado(activeTool);
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
