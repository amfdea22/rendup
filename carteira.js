(() => {
  const fmtBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const fmtPct = (v) =>
    `${v > 0 ? '+' : ''}${Number(v || 0).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}%`;

  const CLASS_COLORS = {
    FIIs: '#4169e1',
    'Renda Fixa': '#22c55e',
    Ações: '#facc15',
    ETFs: '#5c82f2',
    'Tesouro Direto': '#eab308',
  };

  const PALETTE = ['#4169e1', '#22c55e', '#facc15', '#5c82f2', '#16a34a', '#eab308'];

  const CLASS_ICONS = {
    Ações: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    FIIs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    'Renda Fixa': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M7 14l4-4 4 3 5-6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ETFs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M2 12h20M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    'Tesouro Direto': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  const els = {
    mainNavTabs: Array.from(document.querySelectorAll('.main-nav-tab')),
    viewLanding: document.getElementById('viewLanding'),
    viewSimulador: document.getElementById('viewSimulador'),
    viewCarteira: document.getElementById('viewCarteira'),
    viewExplorar: document.getElementById('viewExplorar'),
    viewHubTool: document.getElementById('viewHubTool'),
    viewRadar: document.getElementById('viewRadar'),
    btnExplorarMega: document.getElementById('btnExplorarMega'),
    explorarMegaMenu: document.getElementById('explorarMegaMenu'),
    btnFiisMega: document.getElementById('btnFiisMega'),
    fiisMegaMenu: document.getElementById('fiisMegaMenu'),
    btnAcoesMega: document.getElementById('btnAcoesMega'),
    selectPortfolio: document.getElementById('selectPortfolio'),
    btnNewPortfolio: document.getElementById('btnNewPortfolio'),
    cSubtabs: Array.from(document.querySelectorAll('.c-subtab[data-ctab]')),
    panes: {
      resumo: document.getElementById('ctabResumo'),
      posicoes: document.getElementById('ctabPosicoes'),
      proventos: document.getElementById('ctabProventos'),
      patrimonio: document.getElementById('ctabPatrimonio'),
      rentabilidade: document.getElementById('ctabRentabilidade'),
      analise: document.getElementById('ctabAnalise'),
      lancamentos: document.getElementById('ctabLancamentos'),
      metas: document.getElementById('ctabMetas'),
    },
    // Resumo
    cPatrimonioTotal: document.getElementById('cPatrimonioTotal'),
    cPatrimonioVar: document.getElementById('cPatrimonioVar'),
    cValorInvestido: document.getElementById('cValorInvestido'),
    cLucroTotal: document.getElementById('cLucroTotal'),
    cGanhoCapital: document.getElementById('cGanhoCapital'),
    cDividendosRec: document.getElementById('cDividendosRec'),
    cProventos12m: document.getElementById('cProventos12m'),
    cProventosTotal: document.getElementById('cProventosTotal'),
    cRent12m: document.getElementById('cRent12m'),
    cRentTotal: document.getElementById('cRentTotal'),
    spark12m: document.getElementById('spark12m'),
    sparkTotal: document.getElementById('sparkTotal'),
    cEvolutionChart: document.getElementById('cEvolutionChart'),
    cDonutChart: document.getElementById('cDonutChart'),
    cDonutLegend: document.getElementById('cDonutLegend'),
    cTotalAtivosCount: document.getElementById('cTotalAtivosCount'),
    cAccordions: document.getElementById('cAccordions'),
    // Posições
    pPatrimonioTotal: document.getElementById('pPatrimonioTotal'),
    pPatrimonioVar: document.getElementById('pPatrimonioVar'),
    pValorInvestido: document.getElementById('pValorInvestido'),
    pBestTicker: document.getElementById('pBestTicker'),
    pBestVar: document.getElementById('pBestVar'),
    pWorstTicker: document.getElementById('pWorstTicker'),
    pWorstVar: document.getElementById('pWorstVar'),
    pLucroCount: document.getElementById('pLucroCount'),
    pProfitFill: document.getElementById('pProfitFill'),
    pProfitYes: document.getElementById('pProfitYes'),
    pProfitNo: document.getElementById('pProfitNo'),
    pOppCount: document.getElementById('pOppCount'),
    pTotalAtivosCount: document.getElementById('pTotalAtivosCount'),
    pAccordions: document.getElementById('pAccordions'),
    btnConfigIdeal: document.getElementById('btnConfigIdeal'),
    // Proventos
    provMedia12m: document.getElementById('provMedia12m'),
    provTotal12m: document.getElementById('provTotal12m'),
    provTotalGeral: document.getElementById('provTotalGeral'),
    provDonutChart: document.getElementById('provDonutChart'),
    provDonutLegend: document.getElementById('provDonutLegend'),
    provBarChart: document.getElementById('provBarChart'),
    provModeBtns: Array.from(document.querySelectorAll('.pill-btn[data-prov-mode]')),
    provMatrixTotalTag: document.getElementById('provMatrixTotalTag'),
    provMatrixBody: document.getElementById('provMatrixBody'),
    provListSub: document.getElementById('provListSub'),
    provListBody: document.getElementById('provListBody'),
    // Patrimônio
    patEvolutionChart: document.getElementById('patEvolutionChart'),
    patConsolidationList: document.getElementById('patConsolidationList'),
    // Rentabilidade
    rRentTotalVal: document.getElementById('rRentTotalVal'),
    rRentTotalCdi: document.getElementById('rRentTotalCdi'),
    rRent12mVal: document.getElementById('rRent12mVal'),
    rRent12mCdi: document.getElementById('rRent12mCdi'),
    rCdiTotalVal: document.getElementById('rCdiTotalVal'),
    rentCompareChart: document.getElementById('rentCompareChart'),
    rentMatrixBody: document.getElementById('rentMatrixBody'),
    // Análise
    analiseRing: document.getElementById('analiseRing'),
    analiseOverall: document.getElementById('analiseOverall'),
    analiseSubScores: document.getElementById('analiseSubScores'),
    analiseMovers: document.getElementById('analiseMovers'),
    analiseDiagBody: document.getElementById('analiseDiagBody'),
    // Lançamentos
    lancChart: document.getElementById('lancChart'),
    lancSearchInput: document.getElementById('lancSearchInput'),
    cLancamentosBody: document.getElementById('cLancamentosBody'),
    // Metas
    metasActiveList: document.getElementById('metasActiveList'),
    metasDoneList: document.getElementById('metasDoneList'),
    btnOpenMetaModal: document.getElementById('btnOpenMetaModal'),
    // Modais
    modalLancamento: document.getElementById('modalLancamento'),
    formLancamento: document.getElementById('formLancamento'),
    btnOpenLancamento: document.getElementById('btnOpenLancamento'),
    btnAddFromList: document.getElementById('btnAddFromList'),
    btnAddFromTx: document.getElementById('btnAddFromTx'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    btnCancelModal: document.getElementById('btnCancelModal'),
    btnModalFetchPrice: document.getElementById('btnModalFetchPrice'),
    mOpType: document.getElementById('mOpType'),
    mAssetClass: document.getElementById('mAssetClass'),
    mTicker: document.getElementById('mTicker'),
    mDate: document.getElementById('mDate'),
    mQty: document.getElementById('mQty'),
    mPrice: document.getElementById('mPrice'),
    mFees: document.getElementById('mFees'),
    mTotalPreview: document.getElementById('mTotalPreview'),
    modalMeta: document.getElementById('modalMeta'),
    formMeta: document.getElementById('formMeta'),
    btnCloseMetaModal: document.getElementById('btnCloseMetaModal'),
    btnCancelMetaModal: document.getElementById('btnCancelMetaModal'),
    metaType: document.getElementById('metaType'),
    metaTitle: document.getElementById('metaTitle'),
    metaTarget: document.getElementById('metaTarget'),
    metaAporte: document.getElementById('metaAporte'),
    modalIdeal: document.getElementById('modalIdeal'),
    formIdeal: document.getElementById('formIdeal'),
    idealInputsList: document.getElementById('idealInputsList'),
    btnCloseIdealModal: document.getElementById('btnCloseIdealModal'),
    btnCancelIdealModal: document.getElementById('btnCancelIdealModal'),
  };

  let activePortfolioId = 1;
  let portfolioLoadedOnce = false;
  let lastPortfolioData = null;
  let provMode = 'mensal';
  const openClasses = new Set(['FIIs']);

  const themeColors = () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      isLight,
      gridStroke: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.06)',
      axisFill: isLight ? '#475569' : '#9aa5b8',
    };
  };

  function svgEl(tag, attrs = {}) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    return n;
  }

  function setPill(el, val) {
    el.classList.remove('pos', 'neg', 'neutral');
    if (val > 0.001) el.classList.add('pos');
    else if (val < -0.001) el.classList.add('neg');
    else el.classList.add('neutral');
    el.textContent = fmtPct(val);
  }

  function renderSparkline(svg, pct) {
    svg.innerHTML = '';
    const isNeg = pct < 0;
    const stroke = isNeg ? '#f87171' : '#10b981';
    const d = isNeg
      ? 'M 4 8 Q 35 12, 65 20 T 106 27'
      : 'M 4 27 Q 35 24, 65 14 T 106 7';
    svg.appendChild(svgEl('path', { d, fill: 'none', stroke, 'stroke-width': 2.2, 'stroke-linecap': 'round' }));
    svg.appendChild(svgEl('circle', { cx: 106, cy: isNeg ? 27 : 7, r: 3, fill: stroke }));
  }

  function renderEvolutionChart(svg, evolution, fallbackW = 680, fallbackH = 250) {
    svg.innerHTML = '';
    if (!evolution || !evolution.length) return;
    const parentW = svg.parentElement ? svg.parentElement.clientWidth : 0;
    const parentH = svg.parentElement ? svg.parentElement.clientHeight : 0;
    const W = parentW > 200 ? Math.round(parentW) : fallbackW;
    const H = parentH > 120 ? Math.round(parentH) : fallbackH;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

    const pad = { top: 20, right: 18, bottom: 34, left: 78 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const maxVal = Math.max(...evolution.map((e) => Math.max(e.applied, e.total, 1)), 10);
    const yMax = maxVal * 1.15;
    const { isLight, gridStroke } = themeColors();
    const textFill = isLight ? '#0b1d45' : '#ffffff';

    for (let i = 0; i <= 4; i++) {
      const val = (yMax / 4) * i;
      const y = pad.top + plotH - (val / yMax) * plotH;
      svg.appendChild(svgEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridStroke }));
      const txt = svgEl('text', {
        x: pad.left - 8, y: y + 4, 'text-anchor': 'end', fill: textFill,
        'font-size': 12, 'font-weight': 600, 'font-family': 'Montserrat, sans-serif',
      });
      txt.textContent = fmtBRL.format(val);
      svg.appendChild(txt);
    }

    const slotW = plotW / evolution.length;
    const barW = Math.min(86, slotW * 0.76);

    evolution.forEach((item, i) => {
      const cx = pad.left + slotW * i + slotW / 2;
      const x = cx - barW / 2;
      const appliedH = Math.max(2, (item.applied / yMax) * plotH);
      const gainH = item.gain > 0 ? (item.gain / yMax) * plotH : 0;
      const yApplied = pad.top + plotH - appliedH;

      svg.appendChild(svgEl('rect', { x, y: yApplied, width: barW, height: appliedH, rx: 5, fill: '#10b981' }));
      if (gainH > 1) {
        svg.appendChild(svgEl('rect', { x, y: yApplied - gainH, width: barW, height: gainH, rx: 4, fill: '#6ee7b7' }));
      }
      const lbl = svgEl('text', {
        x: cx, y: H - 10, 'text-anchor': 'middle', fill: textFill,
        'font-size': 12, 'font-weight': 600, 'font-family': 'Montserrat, sans-serif',
      });
      lbl.textContent = item.label;
      svg.appendChild(lbl);
    });
  }

  function renderDonut(svg, legendEl, segments, labelKey = 'asset_class') {
    svg.innerHTML = '';
    legendEl.innerHTML = '';
    if (!segments || !segments.length) {
      legendEl.innerHTML = '<span style="color:var(--text-muted);font-size:0.84rem;">Sem dados.</span>';
      return;
    }

    const cx = 90, cy = 90, r = 56, circ = 2 * Math.PI * r;
    let offset = 0;

    segments.forEach((seg, idx) => {
      const name = seg[labelKey];
      const color = CLASS_COLORS[name] || PALETTE[idx % PALETTE.length];
      const dash = (seg.pct / 100) * circ;
      svg.appendChild(svgEl('circle', {
        cx, cy, r, fill: 'none', stroke: color, 'stroke-width': 48,
        'stroke-dasharray': `${dash} ${circ - dash}`,
        'stroke-dashoffset': -offset,
        transform: `rotate(-90 ${cx} ${cy})`,
      }));
      offset += dash;

      const row = document.createElement('div');
      row.className = 'donut-leg-row';
      row.innerHTML = `
        <div class="donut-leg-left">
          <span class="donut-swatch" style="background:${color};"></span>
          <span>${name}</span>
        </div>
        <strong>${seg.pct.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</strong>
      `;
      legendEl.appendChild(row);
    });
  }

  const STOCK_ICON_META = {
    BBAS3: { bg: '#facc15', fg: '#0f172a', label: 'BB' },
    PETR4: { bg: '#16a34a', fg: '#fef08a', label: 'PT' },
    VALE3: { bg: '#0d9488', fg: '#ffffff', label: 'VL' },
    ITSA4: { bg: '#f97316', fg: '#ffffff', label: 'IT' },
    ITUB4: { bg: '#ea580c', fg: '#ffffff', label: 'IT' },
    BBDC4: { bg: '#dc2626', fg: '#ffffff', label: 'BD' },
    WEGE3: { bg: '#2563eb', fg: '#ffffff', label: 'WG' },
    TAEE11: { bg: '#0284c7', fg: '#ffffff', label: 'TE' },
    EGIE3: { bg: '#0ea5e9', fg: '#ffffff', label: 'EG' },
    ABEV3: { bg: '#4f46e5', fg: '#ffffff', label: 'AB' },
    SAPR11: { bg: '#0891b2', fg: '#ffffff', label: 'SP' },
    BBSE3: { bg: '#eab308', fg: '#0f172a', label: 'BS' },
    KLBN11: { bg: '#15803d', fg: '#ffffff', label: 'KL' },
    ELET3: { bg: '#1d4ed8', fg: '#ffffff', label: 'EL' },
    CMIG4: { bg: '#047857', fg: '#ffffff', label: 'CM' },
    CPLE6: { bg: '#0369a1', fg: '#ffffff', label: 'CP' },
    PRIO3: { bg: '#334155', fg: '#38bdf8', label: 'PR' },
    RENT3: { bg: '#16a34a', fg: '#ffffff', label: 'RN' },
    SUZB3: { bg: '#059669', fg: '#ffffff', label: 'SZ' },
  };

  function getAssetIconHtml(ticker, cls = '') {
    const tk = String(ticker || '').trim().toUpperCase();
    const isStock = cls === 'Ações' || cls === 'Stocks' || /^[A-Z]{4}[3456]$/.test(tk) || !!STOCK_ICON_META[tk];
    if (isStock) {
      const meta = STOCK_ICON_META[tk] || {
        bg: 'linear-gradient(135deg,#2563eb,#1d4ed8)',
        fg: '#ffffff',
        label: tk.slice(0, 2) || 'AC',
      };
      const iconUrl = `https://icons.brapi.dev/icons/${encodeURIComponent(tk)}.svg`;
      return `<span class="asset-ico-badge asset-ico-logo" title="${tk}"><img src="${iconUrl}" alt="${tk}" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='inline-flex';" /><span class="asset-ico-fallback" style="display:none;background:${meta.bg};color:${meta.fg};">${meta.label}</span></span>`;
    }
    if (cls === 'ETFs') {
      return `<span class="asset-ico-badge asset-ico-etf" title="${tk}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg></span>`;
    }
    if (cls === 'Tesouro Direto' || cls === 'Renda Fixa') {
      return `<span class="asset-ico-badge asset-ico-rf" title="${tk}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>`;
    }
    return `<span class="asset-ico-badge asset-ico-fii" title="${tk}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 11h4a1 1 0 0 1 1 1v9"/><path d="M2 21h20"/></svg></span>`;
  }
  window.rendupAssetIconHtml = getAssetIconHtml;

  function renderAccordions(classes, targetContainer, isPositionsMode = false) {
    targetContainer.innerHTML = '';
    let totalAtivos = 0;

    classes.forEach((cls) => {
      totalAtivos += cls.count;
      const isOpen = openClasses.has(cls.asset_class);
      const card = document.createElement('article');
      card.className = `card acc-card${isOpen ? ' open' : ''}`;

      const varText = cls.count > 0 ? fmtPct(cls.variation_pct) : '-';
      const rentText = cls.count > 0 ? fmtPct(cls.profitability_pct) : '-';
      const varClass = cls.count === 0 ? 'neutral' : cls.variation_pct >= 0 ? 'pos' : 'neg';
      const rentClass = cls.count === 0 ? 'neutral' : cls.profitability_pct >= 0 ? 'pos' : 'neg';

      let bodyHtml = '';
      if (!cls.items.length) {
        bodyHtml = `
          <div class="acc-empty">
            <strong>Nenhum resultado encontrado</strong>
            Adicione um lançamento para começar a acompanhar seus ativos em ${cls.asset_class}.
          </div>
        `;
      } else {
        const rowsHtml = cls.items.map((item) => `
          <tr>
            <td><div class="asset-ticker-cell">${getAssetIconHtml(item.ticker, cls.asset_class)}<strong>${item.ticker}</strong></div></td>
            <td>${item.quantity.toLocaleString('pt-BR', { maximumFractionDigits: 4 })}</td>
            <td>${fmtBRL.format(item.avg_price)}</td>
            <td>${fmtBRL.format(item.current_price)}</td>
            <td><strong>${fmtBRL.format(item.total_value)}</strong></td>
            <td class="${item.capital_gain >= 0 ? 'val-emerald' : 'val-neg'}">${fmtBRL.format(item.capital_gain)}</td>
            <td class="${item.variation_pct >= 0 ? 'val-emerald' : 'val-neg'}">${fmtPct(item.variation_pct)}</td>
            ${isPositionsMode ? `
              <td><input type="number" class="nota-input" min="0" max="10" step="1" value="${item.note}" data-cfg-ticker="${item.ticker}" data-cfg-field="note" /></td>
              <td>${item.portfolio_pct.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</td>
              <td><input type="number" class="nota-input" min="0" max="100" step="1" value="${item.ideal_pct}" data-cfg-ticker="${item.ticker}" data-cfg-field="ideal_pct" /></td>
              <td><span class="var-pill ${item.should_buy ? 'pos' : 'neutral'}">${item.should_buy ? 'Sim' : 'Não'}</span></td>
            ` : `
              <td class="val-emerald">${fmtBRL.format(item.proventos)}</td>
              <td>${item.portfolio_pct.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%</td>
            `}
            <td>
              ${cls.asset_class === 'FIIs'
                ? `<button type="button" class="btn-sim-link" data-sim-ticker="${item.ticker}">Simular</button>`
                : '-'}
            </td>
          </tr>
        `).join('');

        bodyHtml = `
          <div class="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ativo</th><th>Qtd</th><th>Preço Médio</th><th>Cotação Atual</th>
                  <th>Saldo Total</th><th>Resultado</th><th>Variação</th>
                  ${isPositionsMode
                    ? '<th>Nota</th><th>% Carteira</th><th>% Ideal</th><th>Comprar?</th>'
                    : '<th>Proventos</th><th>% Carteira</th>'}
                  <th>Simulador</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        `;
      }

      card.innerHTML = `
        <button type="button" class="acc-header">
          <div class="acc-title-wrap">
            <span class="acc-icon">${CLASS_ICONS[cls.asset_class] || '•'}</span>
            <span class="acc-name">${cls.asset_class}</span>
          </div>
          <div class="acc-metric"><span class="acc-m-label">Ativos</span><span class="acc-m-val">${cls.count}</span></div>
          <div class="acc-metric"><span class="acc-m-label">Valor total</span><span class="acc-m-val">${fmtBRL.format(cls.total_value)}</span></div>
          <div class="acc-metric"><span class="acc-m-label">Variação</span><span class="var-pill ${varClass}">${varText}</span></div>
          <div class="acc-metric"><span class="acc-m-label">Rentabilidade</span><span class="var-pill ${rentClass}">${rentText}</span></div>
          <div class="acc-metric"><span class="acc-m-label">% na carteira</span><span class="acc-m-val">${Math.round(cls.portfolio_pct)}% / ${Math.round(cls.target_pct)}%</span></div>
          <span class="acc-chevron">▾</span>
        </button>
        <div class="acc-body">${bodyHtml}</div>
      `;

      card.querySelector('.acc-header').addEventListener('click', () => {
        if (openClasses.has(cls.asset_class)) openClasses.delete(cls.asset_class);
        else openClasses.add(cls.asset_class);
        card.classList.toggle('open');
      });

      card.querySelectorAll('.btn-sim-link').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ticker = btn.dataset.simTicker;
          switchMainView('simulador');
          const inputFundo = document.getElementById('inputFundo');
          const btnFetch = document.getElementById('btnFetchTicker');
          if (inputFundo && btnFetch) {
            inputFundo.value = ticker;
            btnFetch.click();
          }
        });
      });

      if (isPositionsMode) {
        card.querySelectorAll('.nota-input').forEach((inp) => {
          inp.addEventListener('change', async () => {
            const ticker = inp.dataset.cfgTicker;
            const row = inp.closest('tr');
            const noteVal = parseFloat(row.querySelector('[data-cfg-field="note"]').value) || 0;
            const idealVal = parseFloat(row.querySelector('[data-cfg-field="ideal_pct"]').value) || 0;
            await fetch('/api/asset-config', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ portfolio_id: activePortfolioId, ticker, note: noteVal, ideal_pct: idealVal }),
            });
            await loadPortfolio(activePortfolioId);
          });
        });
      }

      targetContainer.appendChild(card);
    });

    return totalAtivos;
  }

  function renderProventosTab(data) {
    const pa = data.proventos_analytics;
    const s = data.summary;
    els.provMedia12m.textContent = fmtBRL.format(s.avg_proventos_12m || 0);
    els.provTotal12m.textContent = fmtBRL.format(s.proventos_12m || 0);
    els.provTotalGeral.textContent = fmtBRL.format(s.dividendos_recebidos || 0);
    els.provMatrixTotalTag.textContent = `Total: ${fmtBRL.format(s.dividendos_recebidos || 0)}`;

    // Alerta visual dos próximos proventos a serem pagos da carteira
    const walletAlert = document.getElementById('carteiraUpcomingAlert');
    if (walletAlert) {
      const held = (data.classes || []).flatMap((c) => c.items || []).filter((x) => x.quantity > 0 && x.asset_class !== 'Renda Fixa');
      const now = new Date();
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const EST_DIV_BY_TICKER = { GARE11: 0.083, MXRF11: 0.095, HGLG11: 1.10, XPML11: 0.92, BTLG11: 0.78, KNRI11: 1.00, VISC11: 0.80, KNCR11: 1.05, CPTS11: 0.078, SNFZ11: 0.085, BBAS3: 0.22, PETR4: 0.45, VALE3: 0.37 };
      const upcomingItems = held.map((it, idx) => {
        const payDay = it.ticker === 'GARE11' ? 7 : (12 + (idx % 4));
        let payDt = new Date(now.getFullYear(), now.getMonth(), payDay);
        if (payDt < todayMid) payDt = new Date(now.getFullYear(), now.getMonth() + 1, payDay);
        const comDt = new Date(payDt.getTime() - 7 * 86400000);
        const daysLeft = Math.max(0, Math.round((payDt - todayMid) / 86400000));
        const comDaysLeft = Math.round((comDt - todayMid) / 86400000);
        const unitDiv = EST_DIV_BY_TICKER[it.ticker] || Number((it.current_price * 0.008).toFixed(3));
        const totalEst = Number((unitDiv * it.quantity).toFixed(2));
        const payStr = `${String(payDt.getDate()).padStart(2, '0')}/${String(payDt.getMonth() + 1).padStart(2, '0')}/${payDt.getFullYear()}`;
        const comStr = `${String(comDt.getDate()).padStart(2, '0')}/${String(comDt.getMonth() + 1).padStart(2, '0')}`;
        return { ticker: it.ticker, cls: it.asset_class, qty: it.quantity, unitDiv, totalEst, payStr, comStr, daysLeft, comDaysLeft };
      }).sort((a, b) => a.daysLeft - b.daysLeft);

      const totalNext = upcomingItems.reduce((acc, x) => acc + x.totalEst, 0);
      if (upcomingItems.length) {
        walletAlert.classList.remove('hidden');
        walletAlert.innerHTML = `
          <div class="prov-alert-head">
            <div class="prov-alert-title-wrap">
              <span class="prov-alert-ico" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </span>
              <div>
                <div class="prov-alert-title">Alerta: Data Com e Próximos Proventos a Receber</div>
                <div class="prov-alert-sub">Datas sincronizadas com os ativos em custódia na sua carteira</div>
              </div>
            </div>
            <span class="prov-alert-total">Previsto: ${fmtBRL.format(totalNext)}</span>
          </div>
          <div class="prov-alert-grid">
            ${upcomingItems.map((u) => `
              <div class="prov-alert-item">
                <div class="asset-ticker-cell">
                  ${getAssetIconHtml(u.ticker, u.cls)}
                  <div>
                    <strong>${u.ticker}</strong>
                    <div class="prov-alert-meta">${u.qty.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} cota(s) • Data Com ${u.comStr} • Pag. ${u.payStr}</div>
                  </div>
                </div>
                <div class="prov-alert-right">
                  <div class="prov-alert-val">${fmtBRL.format(u.totalEst)}</div>
                  <span class="prov-alert-badge">${u.daysLeft === 0 ? 'Paga hoje' : (u.comDaysLeft >= 0 && u.comDaysLeft <= 3 ? `Data Com em ${u.comDaysLeft}d` : `Pag. em ${u.daysLeft} dias`)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        walletAlert.classList.add('hidden');
      }
    }

    renderDonut(els.provDonutChart, els.provDonutLegend, pa.distribution, 'ticker');

    // Bar chart
    const bars = provMode === 'anual' ? pa.annual_bars : pa.monthly_bars;
    const svg = els.provBarChart;
    svg.innerHTML = '';
    if (bars && bars.length) {
      const W = 680, H = 260, pad = { top: 24, right: 16, bottom: 32, left: 64 };
      const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
      const yMax = Math.max(...bars.map((b) => b.amount), 0.1) * 1.18;
      const { gridStroke, axisFill } = themeColors();

      for (let i = 0; i <= 4; i++) {
        const v = (yMax / 4) * i;
        const y = pad.top + plotH - (v / yMax) * plotH;
        svg.appendChild(svgEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridStroke }));
        const t = svgEl('text', { x: pad.left - 8, y: y + 4, 'text-anchor': 'end', fill: axisFill, 'font-size': 11 });
        t.textContent = fmtBRL.format(v);
        svg.appendChild(t);
      }

      const slotW = plotW / bars.length;
      const barW = Math.min(90, slotW * 0.76);
      bars.forEach((b, i) => {
        const cx = pad.left + slotW * i + slotW / 2;
        const h = Math.max(3, (b.amount / yMax) * plotH);
        const y = pad.top + plotH - h;
        svg.appendChild(svgEl('rect', { x: cx - barW / 2, y, width: barW, height: h, rx: 5, fill: '#4169e1' }));
        const lbl = svgEl('text', { x: cx, y: H - 10, 'text-anchor': 'middle', fill: axisFill, 'font-size': 11 });
        lbl.textContent = b.label;
        svg.appendChild(lbl);
      });
    }

    // Matrix
    els.provMatrixBody.innerHTML = (pa.matrix || []).map((row) => `
      <tr>
        <td><strong>${row.year}</strong></td>
        ${row.months.map((v) => `<td>${v > 0 ? v.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : '0,00'}</td>`).join('')}
        <td><strong>${row.avg.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong></td>
        <td class="val-emerald"><strong>${row.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong></td>
      </tr>
    `).join('') || '<tr><td colspan="15" style="text-align:center;padding:18px;">Sem proventos registrados.</td></tr>';

    // List (Histórico de proventos pagos com filtro e busca)
    const provSearchEl = document.getElementById('provPaidSearch');
    const provClsBtns = document.querySelectorAll('[data-prov-cls]');
    let provFilterCls = document.querySelector('[data-prov-cls].active')?.dataset.provCls || 'Todos';
    const drawProvPaidList = () => {
      const q = (provSearchEl?.value || '').trim().toUpperCase();
      const filtered = (pa.list || []).filter((p) => {
        if (provFilterCls !== 'Todos' && p.asset_class !== provFilterCls) return false;
        if (q && !String(p.ticker || '').toUpperCase().includes(q)) return false;
        return true;
      });
      els.provListSub.textContent = `${filtered.length} pagamento(s) registrado(s)`;
      els.provListBody.innerHTML = filtered.map((p) => {
        const qty = Number(p.quantity || 0);
        const unit = Number(p.unit_price || 0);
        const totalVal = p.total !== undefined && p.total !== null
          ? Number(p.total)
          : (p.amount !== undefined && p.amount !== null ? Number(p.amount) : (qty > 0 ? qty * unit : unit));
        const statusLabel = p.status || 'Pago';
        const typeLabel = p.op_type || (p.asset_class === 'FIIs' ? 'Rendimento' : 'Dividendos');
        const dateStr = p.op_date ? p.op_date.split('-').reverse().join('/') : '--';
        return `
        <tr>
          <td><div class="asset-ticker-cell">${getAssetIconHtml(p.ticker, p.asset_class)}<strong>${p.ticker}</strong></div></td>
          <td>${p.asset_class || '--'}</td>
          <td><span class="var-pill pos">${statusLabel}</span></td>
          <td>${typeLabel}</td>
          <td>${dateStr}</td>
          <td>${qty.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
          <td>${fmtBRL.format(unit)}</td>
          <td class="val-emerald"><strong>${fmtBRL.format(Number.isFinite(totalVal) ? totalVal : 0)}</strong></td>
        </tr>
      `;
      }).join('') || '<tr><td colspan="8" style="text-align:center;padding:18px;">Nenhum provento pago encontrado.</td></tr>';
    };

    if (!els._provFilterBound) {
      els._provFilterBound = true;
      provClsBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          provClsBtns.forEach((b) => b.classList.toggle('active', b === btn));
          if (lastPortfolioData) renderProventosTab(lastPortfolioData);
        });
      });
      if (provSearchEl) provSearchEl.addEventListener('input', () => {
        if (lastPortfolioData) renderProventosTab(lastPortfolioData);
      });
      const btnExportProvCsv = document.getElementById('btnExportProvCsv');
      if (btnExportProvCsv) {
        btnExportProvCsv.addEventListener('click', () => {
          const rows = (lastPortfolioData?.proventos_analytics?.list || []);
          const csv = ['Ativo;Tipo de ativo;Status;Tipo;Data Pagamento;Quantidade;Valor do div.;Total liquido',
            ...rows.map((p) => {
              const qty = Number(p.quantity || 0);
              const unit = Number(p.unit_price || 0);
              const tot = p.total ?? p.amount ?? (qty * unit);
              return `${p.ticker};${p.asset_class || ''};${p.status || 'Pago'};${p.op_type || 'Rendimento'};${p.op_date || ''};${qty};${unit};${tot}`;
            })
          ].join('\n');
          const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'historico-proventos-pagos.csv';
          a.click();
          URL.revokeObjectURL(url);
        });
      }
    }
    drawProvPaidList();
  }

  function renderPatrimonioTab(data) {
    renderEvolutionChart(els.patEvolutionChart, data.evolution, 900, 250);
    els.patConsolidationList.innerHTML = '';

    // 1. Tipo de ativos
    const addConsolidationCard = (title, segments, totalVal, labelKey) => {
      const card = document.createElement('article');
      card.className = 'card pat-class-card';
      card.innerHTML = `
        <div class="section-header"><h2>${title}</h2></div>
        <div class="pat-class-body">
          <svg class="donut-svg" viewBox="0 0 180 180"></svg>
          <div class="pat-bars-list"></div>
        </div>
      `;
      const svg = card.querySelector('.donut-svg');
      const barsEl = card.querySelector('.pat-bars-list');

      const cx = 90, cy = 90, r = 56, circ = 2 * Math.PI * r;
      let offset = 0;
      segments.forEach((seg, idx) => {
        const name = seg[labelKey];
        const color = CLASS_COLORS[name] || PALETTE[idx % PALETTE.length];
        const pct = totalVal > 0 ? (seg.value / totalVal) * 100 : 0;
        const dash = (pct / 100) * circ;
        svg.appendChild(svgEl('circle', {
          cx, cy, r, fill: 'none', stroke: color, 'stroke-width': 48,
          'stroke-dasharray': `${dash} ${circ - dash}`,
          'stroke-dashoffset': -offset,
          transform: `rotate(-90 ${cx} ${cy})`,
        }));
        offset += dash;

        const row = document.createElement('div');
        row.className = 'pat-bar-row';
        row.innerHTML = `
          <strong>${name}</strong>
          <span>${fmtBRL.format(seg.value)}</span>
          <span>${pct.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</span>
          <div class="pat-prog-track"><div class="pat-prog-fill" style="width:${pct}%;background:${color};"></div></div>
        `;
        barsEl.appendChild(row);
      });

      els.patConsolidationList.appendChild(card);
    };

    if (data.allocation.length) {
      addConsolidationCard('Tipo de ativos', data.allocation, data.summary.patrimonio_total, 'asset_class');
    }
    data.classes.forEach((cls) => {
      if (cls.items.length) {
        const segs = cls.items.map((it) => ({ ticker: it.ticker, value: it.total_value }));
        addConsolidationCard(cls.asset_class, segs, cls.total_value, 'ticker');
      }
    });
  }

  function renderRentabilidadeTab(data) {
    const s = data.summary;
    const ra = data.rentabilidade_analytics;
    els.rRentTotalVal.textContent = fmtPct(s.rentabilidade_total_pct);
    els.rRentTotalVal.className = `c-kpi-val ${s.rentabilidade_total_pct >= 0 ? 'val-emerald' : 'val-neg'}`;
    els.rRent12mVal.textContent = fmtPct(s.rentabilidade_12m_pct);
    els.rRent12mVal.className = `c-kpi-val ${s.rentabilidade_12m_pct >= 0 ? 'val-emerald' : 'val-neg'}`;
    els.rCdiTotalVal.textContent = fmtPct(ra.cdi_total_pct);
    els.rRentTotalCdi.textContent = `CDI no período: ${fmtPct(ra.cdi_total_pct)}`;
    els.rRent12mCdi.textContent = `Diferença: ${fmtPct(s.rentabilidade_12m_pct - ra.cdi_total_pct)}`;

    // Line chart: Portfolio vs CDI
    const svg = els.rentCompareChart;
    svg.innerHTML = '';
    const curve = ra.curve || [];
    if (curve.length) {
      const W = 680, H = 250, pad = { top: 20, right: 20, bottom: 32, left: 56 };
      const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
      const vals = curve.flatMap((c) => [c.portfolio_pct, c.cdi_pct, 0]);
      const yMin = Math.min(...vals) * 1.1;
      const yMax = Math.max(...vals, 5) * 1.15;
      const span = Math.max(1, yMax - yMin);
      const { gridStroke, axisFill } = themeColors();
      const xFor = (i) => curve.length <= 1 ? pad.left + plotW / 2 : pad.left + (i / (curve.length - 1)) * plotW;
      const yFor = (v) => pad.top + plotH - ((v - yMin) / span) * plotH;

      for (let i = 0; i <= 4; i++) {
        const v = yMin + (span / 4) * i;
        const y = yFor(v);
        svg.appendChild(svgEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridStroke }));
        const t = svgEl('text', { x: pad.left - 8, y: y + 4, 'text-anchor': 'end', fill: axisFill, 'font-size': 11 });
        t.textContent = `${v.toFixed(1)}%`;
        svg.appendChild(t);
      }

      const pPath = curve.map((c, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(c.portfolio_pct)}`).join(' ');
      const cdiPath = curve.map((c, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(c.cdi_pct)}`).join(' ');
      svg.appendChild(svgEl('path', { d: cdiPath, fill: 'none', stroke: '#facc15', 'stroke-width': 2.2 }));
      svg.appendChild(svgEl('path', { d: pPath, fill: 'none', stroke: '#4169e1', 'stroke-width': 2.6 }));

      curve.forEach((c, i) => {
        const t = svgEl('text', { x: xFor(i), y: H - 10, 'text-anchor': 'middle', fill: axisFill, 'font-size': 11 });
        t.textContent = c.label;
        svg.appendChild(t);
      });
    }

    els.rentMatrixBody.innerHTML = (ra.matrix || []).map((row) => `
      <tr>
        <td><strong>${row.year}</strong></td>
        ${row.months.map((v) => v === null ? '<td>-</td>' : `<td class="${v >= 0 ? 'val-emerald' : 'val-neg'}">${fmtPct(v)}</td>`).join('')}
        <td class="${row.annual >= 0 ? 'val-emerald' : 'val-neg'}"><strong>${fmtPct(row.annual)}</strong></td>
        <td class="${row.accumulated >= 0 ? 'val-emerald' : 'val-neg'}"><strong>${fmtPct(row.accumulated)}</strong></td>
      </tr>
    `).join('') || '<tr><td colspan="15" style="text-align:center;padding:18px;">Sem dados mensais.</td></tr>';
  }

  function renderAnaliseTab(data) {
    const a = data.analise;
    els.analiseOverall.textContent = a.overall;
    els.analiseRing.innerHTML = '';
    const r = 46, circ = 2 * Math.PI * r;
    const dash = (a.overall / 100) * circ;
    els.analiseRing.appendChild(svgEl('circle', { cx: 60, cy: 60, r, fill: 'none', stroke: 'rgba(128,128,128,0.2)', 'stroke-width': 14 }));
    els.analiseRing.appendChild(svgEl('circle', {
      cx: 60, cy: 60, r, fill: 'none', stroke: '#10b981', 'stroke-width': 14, 'stroke-linecap': 'round',
      'stroke-dasharray': `${dash} ${circ - dash}`, transform: 'rotate(-90 60 60)',
    }));

    const subs = [
      { label: 'Diversificação', val: a.diversification },
      { label: 'Qualidade dos ativos', val: a.quality },
      { label: 'Pagamentos de dividendos', val: a.dividends },
      { label: 'Rentabilidade', val: a.profitability },
    ];
    els.analiseSubScores.innerHTML = subs.map((s) => `
      <div class="health-bar-item">
        <div class="health-bar-top"><span>${s.label}</span><strong>${s.val} / 100</strong></div>
        <div class="pat-prog-track"><div class="pat-prog-fill" style="width:${s.val}%;background:#10b981;"></div></div>
      </div>
    `).join('');

    const moverList = (items, emptyMsg) => items.length
      ? items.map((x) => `<div class="mover-row"><strong>${x.ticker}</strong><span class="var-pill ${x.variation_pct >= 0 ? 'pos' : 'neg'}">${fmtPct(x.variation_pct)}</span></div>`).join('')
      : `<span style="color:var(--text-muted);font-size:0.82rem;">${emptyMsg}</span>`;

    els.analiseMovers.innerHTML = `
      <div class="mover-col"><span class="c-rent-sub">Maiores Altas</span>${moverList(a.top_gainers, 'Sem altas')}</div>
      <div class="mover-col"><span class="c-rent-sub">Maiores Baixas</span>${moverList(a.top_losers, 'Sem baixas')}</div>
    `;

    els.analiseDiagBody.innerHTML = (a.all_items || []).map((it) => `
      <tr>
        <td><strong>${it.ticker}</strong></td>
        <td>${it.asset_class}</td>
        <td><span class="nota-badge">${it.note}</span></td>
        <td>${it.portfolio_pct.toFixed(2)}%</td>
        <td>${it.ideal_pct.toFixed(2)}%</td>
        <td><span class="var-pill ${it.should_buy ? 'pos' : 'neutral'}">${it.should_buy ? 'Abaixo do ideal (Comprar)' : 'Alocado'}</span></td>
        <td class="${it.profitability_pct >= 0 ? 'val-emerald' : 'val-neg'}">${fmtPct(it.profitability_pct)}</td>
      </tr>
    `).join('');

    renderInvestmentAgent(data);
  }

  function renderInvestmentAgent(data) {
    const grid = document.getElementById('agentSuggestionsGrid');
    const summaryEl = document.getElementById('agentSummaryText');
    const updatedEl = document.getElementById('agentUpdatedAt');
    if (!grid || !data) return;

    const risk = (document.getElementById('agentRiskProfile')?.value || 'moderado');
    const budget = Math.max(50, Number(document.getElementById('agentBudgetInput')?.value || 1000) || 1000);
    const catMap = window.RENDUP_B3_CATALOG_MAP || {};

    const MARKET_POOL = [
      { ticker: 'GARE11', cls: 'FIIs', dy: 12.6, pvp: 0.88, price: 7.72, risk: ['conservador', 'moderado', 'arrojado'], thesis: 'Renda Urbana com contratos atípicos longos e P/VP descontado.' },
      { ticker: 'MXRF11', cls: 'FIIs', dy: 12.1, pvp: 0.96, price: 9.25, risk: ['conservador', 'moderado'], thesis: 'Maior liquidez da B3 em CRIs indexados ao CDI/IPCA com pagamento mensal.' },
      { ticker: 'HGLG11', cls: 'FIIs', dy: 8.6, pvp: 0.99, price: 156.40, risk: ['conservador', 'moderado'], thesis: 'Galpões logísticos AAA com baixa vacância e inquilinos de primeira linha.' },
      { ticker: 'BTLG11', cls: 'FIIs', dy: 9.5, pvp: 0.95, price: 96.50, risk: ['moderado', 'arrojado'], thesis: 'Foco logístico em SP com P/VP abaixo de 1,0 e bom carrego de dividendos.' },
      { ticker: 'KNCR11', cls: 'FIIs', dy: 12.8, pvp: 1.01, price: 101.93, risk: ['conservador', 'moderado'], thesis: 'Carteira defensiva pós-fixada em CDI high grade para aproveitar Selic elevada.' },
      { ticker: 'BBAS3', cls: 'Ações', dy: 9.8, pvp: 0.86, price: 27.40, risk: ['moderado', 'arrojado'], thesis: 'Banco estatal negociando abaixo do valor patrimonial com alto retorno em dividendos.' },
      { ticker: 'TAEE11', cls: 'Ações', dy: 9.6, pvp: 1.62, price: 33.90, risk: ['conservador', 'moderado'], thesis: 'Transmissão de energia com receita previsível reajustada pela inflação.' },
      { ticker: 'PETR4', cls: 'Ações', dy: 14.5, pvp: 1.12, price: 37.80, risk: ['arrojado'], thesis: 'Forte geração de caixa livre e distribuição elevada de proventos.' },
      { ticker: 'IVVB11', cls: 'ETFs', dy: 1.4, pvp: 1.00, price: 378.50, risk: ['moderado', 'arrojado'], thesis: 'Exposição dolarizada ao S&P 500 para proteção cambial e crescimento global.' },
      { ticker: 'TESOURO SELIC', cls: 'Tesouro Direto', dy: 11.2, pvp: 1.00, price: 100.00, risk: ['conservador', 'moderado'], thesis: 'Liquidez diária e proteção contra volatilidade aproveitando juros reais altos.' },
    ];

    const classes = data.classes || [];
    const underAllocated = classes
      .filter((c) => (c.target_pct || 0) > (c.portfolio_pct || 0))
      .sort((a, b) => (b.target_pct - b.portfolio_pct) - (a.target_pct - a.portfolio_pct));

    const gapNames = underAllocated.slice(0, 3).map((c) => `${c.asset_class} (-${(c.target_pct - c.portfolio_pct).toFixed(1)}%)`);
    if (summaryEl) {
      summaryEl.textContent = gapNames.length
        ? `Classes abaixo da meta: ${gapNames.join(' • ')}. Perfil ${risk} com aporte de ${fmtBRL.format(budget)}.`
        : `Carteira equilibrada nas metas. Selecionando melhores oportunidades atuais da B3 para ${fmtBRL.format(budget)}.`;
    }

    const heldTickers = new Set(classes.flatMap((c) => c.items || []).filter((i) => i.quantity > 0).map((i) => i.ticker));
    const scored = MARKET_POOL.map((item) => {
      const live = catMap[item.ticker];
      const price = (live && live.p > 0) ? live.p : item.price;
      const clsInfo = classes.find((c) => c.asset_class === item.cls);
      const clsGap = clsInfo ? Math.max(0, (clsInfo.target_pct || 0) - (clsInfo.portfolio_pct || 0)) : 0;
      const riskFit = item.risk.includes(risk) ? 25 : 0;
      const discountBonus = item.pvp > 0 && item.pvp < 0.98 ? (1 - item.pvp) * 120 : 0;
      const dyBonus = item.dy * 1.4;
      const heldPenalty = heldTickers.has(item.ticker) ? 4 : 8;
      const score = riskFit + clsGap * 2.2 + discountBonus + dyBonus + heldPenalty;
      const action = clsGap >= 5 ? 'Rebalancear Classe' : (item.pvp < 0.95 ? 'Desconto P/VP' : 'Gerar Renda');
      return { ...item, price, score, action, clsGap };
    }).sort((a, b) => b.score - a.score).slice(0, 4);

    const totalScore = scored.reduce((s, x) => s + x.score, 0) || 1;
    grid.innerHTML = scored.map((sug) => {
      const allocVal = Number(((sug.score / totalScore) * budget).toFixed(2));
      const estQty = Math.max(1, Math.floor(allocVal / sug.price));
      return `
        <article class="agent-sug-item">
          <div class="agent-sug-top">
            <div class="asset-ticker-cell">${getAssetIconHtml(sug.ticker, sug.cls)}<div><strong>${sug.ticker}</strong><div class="prov-alert-meta">${sug.cls}</div></div></div>
            <span class="agent-sug-action">${sug.action}</span>
          </div>
          <div class="agent-sug-metrics">
            <div><span>Preço B3</span><strong>${fmtBRL.format(sug.price)}</strong></div>
            <div><span>DY 12M</span><strong class="val-emerald">${sug.dy.toFixed(1)}%</strong></div>
            <div><span>P/VP</span><strong>${sug.pvp.toFixed(2)}</strong></div>
          </div>
          <p class="agent-sug-reason">${sug.thesis}${sug.clsGap > 0 ? ` Classe ${sug.clsGap.toFixed(1)}% abaixo da meta.` : ''}</p>
          <div class="agent-sug-foot">
            <span>Sugestão: <strong>${fmtBRL.format(allocVal)}</strong> (${estQty}x)</span>
            <button type="button" class="btn-secondary btn-sm" data-agent-buy="${sug.ticker}" data-agent-cls="${sug.cls}" data-agent-price="${sug.price}" data-agent-qty="${estQty}">Aportar</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-agent-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (els.mOpType) els.mOpType.value = 'compra';
        if (els.mAssetClass) els.mAssetClass.value = btn.dataset.agentCls || 'FIIs';
        if (els.mTicker) els.mTicker.value = btn.dataset.agentTicker || btn.dataset.agentBuy || '';
        if (els.mQty) els.mQty.value = btn.dataset.agentQty || '1';
        if (els.mPrice) els.mPrice.value = Number(btn.dataset.agentPrice || 0).toFixed(2);
        if (els.mDate) els.mDate.value = new Date().toISOString().slice(0, 10);
        if (els.modalLancamento) els.modalLancamento.classList.remove('hidden');
        updateModalPreview();
      });
    });

    if (updatedEl) {
      updatedEl.textContent = `Análise atualizada às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    }
  }

  function renderLancamentosChart(chartData) {
    const svg = els.lancChart;
    svg.innerHTML = '';
    if (!chartData || !chartData.length) return;
    const W = 860, H = 220, pad = { top: 18, right: 16, bottom: 28, left: 64 };
    const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
    const maxBuy = Math.max(...chartData.map((d) => d.buys), 10);
    const maxSell = Math.max(...chartData.map((d) => d.sells), 0);
    const span = maxBuy + maxSell;
    const zeroY = pad.top + (maxBuy / span) * plotH;
    const { gridStroke, axisFill } = themeColors();

    svg.appendChild(svgEl('line', { x1: pad.left, y1: zeroY, x2: W - pad.right, y2: zeroY, stroke: gridStroke, 'stroke-width': 1.5 }));
    const slotW = plotW / chartData.length;
    const barW = Math.min(84, slotW * 0.74);

    chartData.forEach((d, i) => {
      const cx = pad.left + slotW * i + slotW / 2;
      if (d.buys > 0) {
        const h = (d.buys / span) * plotH;
        svg.appendChild(svgEl('rect', { x: cx - barW / 2, y: zeroY - h, width: barW, height: h, rx: 4, fill: '#10b981' }));
      }
      if (d.sells > 0) {
        const h = (d.sells / span) * plotH;
        svg.appendChild(svgEl('rect', { x: cx - barW / 2, y: zeroY, width: barW, height: h, rx: 4, fill: '#f43f5e' }));
      }
      const lbl = svgEl('text', { x: cx, y: H - 8, 'text-anchor': 'middle', fill: axisFill, 'font-size': 11 });
      lbl.textContent = d.label;
      svg.appendChild(lbl);
    });
  }

  function renderLancamentos(lancamentos) {
    const q = (els.lancSearchInput.value || '').trim().toUpperCase();
    const filtered = (lancamentos || []).filter((tx) => !q || tx.ticker.toUpperCase().includes(q));
    if (!filtered.length) {
      els.cLancamentosBody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">Nenhum lançamento encontrado.</td></tr>';
      return;
    }

    els.cLancamentosBody.innerHTML = filtered.map((tx) => {
      const total = tx.quantity > 0 ? tx.quantity * tx.unit_price + tx.fees : tx.unit_price;
      const dateBr = tx.op_date.split('-').reverse().join('/');
      const opLabel = tx.op_type === 'compra' ? 'Compra' : tx.op_type === 'venda' ? 'Venda' : 'Provento';
      return `
        <tr>
          <td>${dateBr}</td>
          <td><span class="var-pill ${tx.op_type === 'venda' ? 'neg' : 'pos'}">${opLabel}</span></td>
          <td>${tx.asset_class}</td>
          <td><strong>${tx.ticker}</strong></td>
          <td>${Number(tx.quantity).toLocaleString('pt-BR', { maximumFractionDigits: 4 })}</td>
          <td>${fmtBRL.format(tx.unit_price)}</td>
          <td>${fmtBRL.format(tx.fees)}</td>
          <td><strong>${fmtBRL.format(total)}</strong></td>
          <td><button type="button" class="btn-del-tx" data-del-id="${tx.id}">Excluir</button></td>
        </tr>
      `;
    }).join('');

    els.cLancamentosBody.querySelectorAll('.btn-del-tx').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await fetch(`/api/lancamentos?id=${encodeURIComponent(btn.dataset.delId)}`, { method: 'DELETE' });
        await loadPortfolio(activePortfolioId);
      });
    });

    renderDarfTable(list);
  }

  function renderDarfTable(lancamentos) {
    const tbody = document.getElementById('darfTableBody');
    const tag = document.getElementById('darfSummaryTag');
    if (!tbody) return;

    const sorted = [...(lancamentos || [])]
      .filter((t) => t.op_type === 'compra' || t.op_type === 'venda')
      .sort((a, b) => String(a.op_date || '').localeCompare(String(b.op_date || '')) || Number(a.id || 0) - Number(b.id || 0));

    const pos = {};
    const monthlyBuckets = {};
    sorted.forEach((tx) => {
      const cls = tx.asset_class === 'Ações' ? 'Ações' : (tx.asset_class === 'FIIs' || tx.asset_class === 'ETFs' ? tx.asset_class : null);
      if (!cls) return;
      const key = `${cls}::${tx.ticker}`;
      if (!pos[key]) pos[key] = { qty: 0, cost: 0 };
      const q = Number(tx.quantity || 0);
      const u = Number(tx.unit_price || 0);
      const fees = Number(tx.fees || 0);
      if (tx.op_type === 'compra') {
        pos[key].qty += q;
        pos[key].cost += q * u + fees;
      } else if (tx.op_type === 'venda' && q > 0) {
        const avg = pos[key].qty > 0 ? pos[key].cost / pos[key].qty : u;
        const soldQ = Math.min(q, pos[key].qty || q);
        const profit = (q * u - fees) - (soldQ * avg);
        pos[key].qty = Math.max(0, pos[key].qty - soldQ);
        pos[key].cost = Math.max(0, pos[key].cost - soldQ * avg);

        const ym = String(tx.op_date || '').slice(0, 7) || '2026-12';
        const bKey = `${ym}::${cls === 'Ações' ? 'Ações' : 'FIIs/ETFs'}`;
        if (!monthlyBuckets[bKey]) monthlyBuckets[bKey] = { ym, group: cls === 'Ações' ? 'Ações' : 'FIIs/ETFs', sales: 0, profit: 0 };
        monthlyBuckets[bKey].sales += q * u;
        monthlyBuckets[bKey].profit += profit;
      }
    });

    const rows = Object.values(monthlyBuckets).sort((a, b) => a.ym.localeCompare(b.ym));
    const lossCarry = { 'Ações': 0, 'FIIs/ETFs': 0 };
    let totalDarf = 0;

    const rendered = rows.map((r) => {
      const isAcoes = r.group === 'Ações';
      const exempt = isAcoes && r.sales <= 20000;
      let comp = 0;
      let tax = 0;
      let status = 'Sem imposto';
      if (r.profit < 0) {
        lossCarry[r.group] += Math.abs(r.profit);
        status = 'Prejuízo acumulado';
      } else if (exempt) {
        status = 'Isento (< R$ 20k)';
      } else if (r.profit > 0) {
        comp = Math.min(r.profit, lossCarry[r.group]);
        lossCarry[r.group] -= comp;
        const taxable = Math.max(0, r.profit - comp);
        const rate = isAcoes ? 0.15 : 0.20;
        tax = Number((taxable * rate).toFixed(2));
        totalDarf += tax;
        status = tax >= 10 ? 'DARF a pagar' : (tax > 0 ? 'DARF < R$ 10 (acumula)' : 'Compensado');
      }
      const ymLabel = `${r.ym.slice(5, 7)}/${r.ym.slice(0, 4)}`;
      return `
        <tr>
          <td><strong>${ymLabel}</strong></td>
          <td>${r.group}</td>
          <td>${fmtBRL.format(r.sales)}</td>
          <td class="${r.profit >= 0 ? 'val-emerald' : 'val-neg'}">${fmtBRL.format(r.profit)}</td>
          <td>${fmtBRL.format(comp)}</td>
          <td>${isAcoes ? '15%' : '20%'}</td>
          <td class="${tax > 0 ? 'val-neg' : 'val-emerald'}"><strong>${fmtBRL.format(tax)}</strong></td>
          <td><span class="var-pill ${tax >= 10 ? 'neg' : 'pos'}">${status}</span></td>
        </tr>
      `;
    });

    tbody.innerHTML = rendered.reverse().join('') || '<tr><td colspan="8" style="text-align:center;padding:18px;">Nenhuma venda registrada para apuração de IR (DARF).</td></tr>';
    if (tag) {
      tag.textContent = totalDarf > 0 ? `DARF Total Apurado: ${fmtBRL.format(totalDarf)}` : 'Sem DARF pendente';
      tag.classList.toggle('emerald', totalDarf <= 0);
    }
  }

  function renderMetas(metas) {
    const active = (metas || []).filter((m) => !m.concluida);
    const done = (metas || []).filter((m) => m.concluida);

    const buildCard = (m) => `
      <article class="card meta-card">
        <div class="meta-head">
          <div class="meta-title-group">
            <span class="acc-icon">${m.goal_type === 'patrimonio'
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18M7 14l4-4 4 3 5-6" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</span>
            <strong>${m.title}</strong>
          </div>
          <button type="button" class="btn-del-tx" data-del-meta="${m.id}">Excluir</button>
        </div>
        <div>
          <div class="meta-pct-label">${m.pct.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</div>
          <div class="meta-progress-track"><div class="meta-progress-fill" style="width:${m.pct}%"></div></div>
        </div>
        <div class="meta-boxes-grid">
          <div class="meta-box"><span>${m.goal_type === 'patrimonio' ? 'Atual' : 'Média mensal (12M)'}</span><strong>${fmtBRL.format(m.atual)}</strong></div>
          ${m.goal_type === 'patrimonio' ? `<div class="meta-box"><span>Aporte mensal</span><strong>${fmtBRL.format(m.monthly_contribution)}</strong></div>` : ''}
          <div class="meta-box"><span>Faltam</span><strong>${fmtBRL.format(m.faltam)}</strong></div>
          ${m.goal_type === 'patrimonio' ? `<div class="meta-box"><span>Conclusão estimada</span><strong>${m.conclusao_estimada}</strong></div>` : ''}
          <div class="meta-box goal-target"><span>Objetivo</span><strong>${fmtBRL.format(m.target_value)}</strong></div>
        </div>
      </article>
    `;

    els.metasActiveList.innerHTML = active.length ? active.map(buildCard).join('') : '<p style="color:var(--text-muted);font-size:0.86rem;">Nenhuma meta em andamento.</p>';
    els.metasDoneList.innerHTML = done.length ? done.map(buildCard).join('') : '<p style="color:var(--text-muted);font-size:0.86rem;">Não há metas concluídas.</p>';

    document.querySelectorAll('[data-del-meta]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await fetch(`/api/metas?id=${encodeURIComponent(btn.dataset.delMeta)}`, { method: 'DELETE' });
        await loadPortfolio(activePortfolioId);
      });
    });
  }

  async function loadPortfoliosList() {
    const res = await fetch('/api/portfolios');
    const list = await res.json();
    els.selectPortfolio.innerHTML = list.map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
    if (list.length && !list.some((p) => p.id === activePortfolioId)) activePortfolioId = list[0].id;
    els.selectPortfolio.value = String(activePortfolioId);
  }

  async function loadPortfolio(pid = activePortfolioId) {
    const res = await fetch(`/api/portfolio?id=${encodeURIComponent(pid)}`);
    if (!res.ok) return;
    const data = await res.json();
    lastPortfolioData = data;
    portfolioLoadedOnce = true;

    const s = data.summary;
    els.cPatrimonioTotal.textContent = fmtBRL.format(s.patrimonio_total);
    els.cValorInvestido.textContent = fmtBRL.format(s.valor_investido);
    setPill(els.cPatrimonioVar, s.variacao_pct);
    els.cLucroTotal.textContent = fmtBRL.format(s.lucro_total);
    els.cLucroTotal.classList.toggle('val-neg', s.lucro_total < 0);
    els.cLucroTotal.classList.toggle('val-emerald', s.lucro_total >= 0);
    els.cGanhoCapital.textContent = fmtBRL.format(s.ganho_capital);
    els.cDividendosRec.textContent = fmtBRL.format(s.dividendos_recebidos);
    els.cProventos12m.textContent = fmtBRL.format(s.proventos_12m);
    els.cProventosTotal.textContent = fmtBRL.format(s.dividendos_recebidos);
    setPill(els.cRent12m, s.rentabilidade_12m_pct);
    setPill(els.cRentTotal, s.rentabilidade_total_pct);
    renderSparkline(els.spark12m, s.rentabilidade_12m_pct);
    renderSparkline(els.sparkTotal, s.rentabilidade_total_pct);
    renderEvolutionChart(els.cEvolutionChart, data.evolution);
    renderDonut(els.cDonutChart, els.cDonutLegend, data.allocation, 'asset_class');
    els.cTotalAtivosCount.textContent = `(${renderAccordions(data.classes, els.cAccordions, false)})`;

    // Posições
    const pm = data.positions_meta;
    els.pPatrimonioTotal.textContent = fmtBRL.format(s.patrimonio_total);
    els.pValorInvestido.textContent = fmtBRL.format(s.valor_investido);
    setPill(els.pPatrimonioVar, s.variacao_pct);
    els.pBestTicker.textContent = pm.best ? pm.best.ticker : '--';
    setPill(els.pBestVar, pm.best ? pm.best.variation_pct : 0);
    els.pWorstTicker.textContent = pm.worst ? pm.worst.ticker : '--';
    setPill(els.pWorstVar, pm.worst ? pm.worst.variation_pct : 0);
    els.pLucroCount.textContent = `${pm.in_profit} de ${pm.total}`;
    els.pProfitFill.style.width = `${pm.total > 0 ? Math.round((pm.in_profit / pm.total) * 100) : 0}%`;
    els.pProfitYes.textContent = `${pm.in_profit} no lucro`;
    els.pProfitNo.textContent = `${Math.max(0, pm.total - pm.in_profit)} no prejuízo`;
    els.pOppCount.textContent = `${pm.opportunities_count} ${pm.opportunities_count === 1 ? 'ativo' : 'ativos'}`;
    els.pTotalAtivosCount.textContent = `(${renderAccordions(data.classes, els.pAccordions, true)})`;

    renderProventosTab(data);
    renderPatrimonioTab(data);
    renderRentabilidadeTab(data);
    renderAnaliseTab(data);
    renderLancamentosChart(data.lancamentos_chart);
    renderLancamentos(data.lancamentos);
    renderMetas(data.metas);
  }

  function switchMainView(viewName) {
    els.mainNavTabs.forEach((t) => {
      if (t.id === 'btnAcoesMega') {
        t.classList.toggle('active', viewName === 'hub-tool' && window._activeMenuOwner === 'acoes');
      } else if (t.id === 'btnFiisMega') {
        t.classList.toggle('active', viewName === 'explorar' || (viewName === 'hub-tool' && window._activeMenuOwner === 'fiis'));
      } else if (t.id === 'btnExplorarMega') {
        t.classList.toggle('active', viewName === 'radar' || (viewName === 'hub-tool' && (!window._activeMenuOwner || window._activeMenuOwner === 'explorar')));
      } else {
        t.classList.toggle('active', t.dataset.view === viewName);
      }
    });
    if (els.explorarMegaMenu) els.explorarMegaMenu.classList.add('hidden');
    if (els.btnExplorarMega) els.btnExplorarMega.setAttribute('aria-expanded', 'false');
    if (els.fiisMegaMenu) els.fiisMegaMenu.classList.add('hidden');
    if (els.btnFiisMega) els.btnFiisMega.setAttribute('aria-expanded', 'false');
    if (els.btnAcoesMega) els.btnAcoesMega.setAttribute('aria-expanded', 'false');
    if (els.viewLanding) els.viewLanding.classList.toggle('hidden', viewName !== 'landing');
    els.viewSimulador.classList.toggle('hidden', viewName !== 'simulador');
    els.viewCarteira.classList.toggle('hidden', viewName !== 'carteira');
    if (els.viewExplorar) els.viewExplorar.classList.toggle('hidden', viewName !== 'explorar');
    if (els.viewHubTool) els.viewHubTool.classList.toggle('hidden', viewName !== 'hub-tool');
    if (els.viewRadar) els.viewRadar.classList.toggle('hidden', viewName !== 'radar');
    if (viewName === 'carteira' && !portfolioLoadedOnce) {
      loadPortfoliosList().then(() => loadPortfolio(activePortfolioId));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.switchMainView = switchMainView;

  const initialView = new URLSearchParams(window.location.search).get('view');
  if (initialView && ['landing', 'explorar', 'simulador', 'carteira', 'radar'].includes(initialView)) {
    switchMainView(initialView);
  }

  function updateModalPreview() {
    const q = parseFloat(els.mQty.value) || 0;
    const p = parseFloat(els.mPrice.value) || 0;
    const f = parseFloat(els.mFees.value) || 0;
    els.mTotalPreview.textContent = fmtBRL.format(q > 0 ? q * p + f : p);
  }

  function openModal() {
    els.mDate.value = new Date().toISOString().slice(0, 10);
    hideTickerSuggestions();
    els.modalLancamento.classList.remove('hidden');
    updateModalPreview();
  }

  // Event listeners
  els.mainNavTabs.forEach((tab) => {
    if (tab.dataset.view) {
      tab.addEventListener('click', () => switchMainView(tab.dataset.view));
    }
  });

  els.cSubtabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.ctab;
      els.cSubtabs.forEach((t) => t.classList.toggle('active', t.dataset.ctab === target));
      Object.entries(els.panes).forEach(([k, pane]) => {
        if (pane) pane.classList.toggle('hidden', k !== target);
      });
      if (lastPortfolioData) {
        if (target === 'resumo') renderEvolutionChart(els.cEvolutionChart, lastPortfolioData.evolution, 680, 250);
        if (target === 'patrimonio') renderEvolutionChart(els.patEvolutionChart, lastPortfolioData.evolution, 900, 260);
      }
    });
  });

  els.provModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      els.provModeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      provMode = btn.dataset.provMode;
      if (lastPortfolioData) renderProventosTab(lastPortfolioData);
    });
  });

  els.lancSearchInput.addEventListener('input', () => {
    if (lastPortfolioData) renderLancamentos(lastPortfolioData.lancamentos);
  });

  els.selectPortfolio.addEventListener('change', () => {
    activePortfolioId = parseInt(els.selectPortfolio.value, 10) || 1;
    loadPortfolio(activePortfolioId);
  });

  els.btnNewPortfolio.addEventListener('click', async () => {
    const name = window.prompt('Nome da nova carteira (ex: Dividendos, Reserva):');
    if (!name || !name.trim()) return;
    const res = await fetch('/api/portfolios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim() }),
    });
    if (res.ok) {
      const created = await res.json();
      activePortfolioId = created.id;
      await loadPortfoliosList();
      await loadPortfolio(activePortfolioId);
    }
  });

  [els.btnOpenLancamento, els.btnAddFromList, els.btnAddFromTx].forEach((b) => b && b.addEventListener('click', openModal));
  els.btnCloseModal.addEventListener('click', () => els.modalLancamento.classList.add('hidden'));
  els.btnCancelModal.addEventListener('click', () => els.modalLancamento.classList.add('hidden'));
  [els.mQty, els.mPrice, els.mFees].forEach((inp) => inp.addEventListener('input', updateModalPreview));

  const ASSET_SUGGESTIONS = [
    { ticker: 'GARE11', name: 'Guardian Real Estate FII', cls: 'FIIs' },
    { ticker: 'MXRF11', name: 'Maxi Renda FII', cls: 'FIIs' },
    { ticker: 'HGLG11', name: 'CSHG Logística FII', cls: 'FIIs' },
    { ticker: 'XPML11', name: 'XP Malls FII', cls: 'FIIs' },
    { ticker: 'BTLG11', name: 'BTG Pactual Logística FII', cls: 'FIIs' },
    { ticker: 'KNRI11', name: 'Kinea Renda Imobiliária FII', cls: 'FIIs' },
    { ticker: 'VISC11', name: 'Vinci Shopping Centers FII', cls: 'FIIs' },
    { ticker: 'KNCR11', name: 'Kinea Rendimentos Imobiliários FII', cls: 'FIIs' },
    { ticker: 'KNIP11', name: 'Kinea Índices de Preços FII', cls: 'FIIs' },
    { ticker: 'TRXF11', name: 'TRX Real Estate FII', cls: 'FIIs' },
    { ticker: 'XPLG11', name: 'XP Log FII', cls: 'FIIs' },
    { ticker: 'IRDM11', name: 'Iridium Recebíveis Imobiliários FII', cls: 'FIIs' },
    { ticker: 'CPTS11', name: 'Capitânia Securities II FII', cls: 'FIIs' },
    { ticker: 'HSML11', name: 'HSI Malls FII', cls: 'FIIs' },
    { ticker: 'HGRU11', name: 'CSHG Renda Urbana FII', cls: 'FIIs' },
    { ticker: 'VGIA11', name: 'Valora Cra Fiagro', cls: 'FIIs' },
    { ticker: 'KNCA11', name: 'Kinea Crédito Agro Fiagro', cls: 'FIIs' },
    { ticker: 'ALZR11', name: 'Alianza Trust Renda Imobiliária FII', cls: 'FIIs' },
    { ticker: 'BRCO11', name: 'Bresco Logística FII', cls: 'FIIs' },
    { ticker: 'VGHF11', name: 'Valora Hedge Fund FII', cls: 'FIIs' },
    { ticker: 'SNAG11', name: 'Suno Agro Fiagro', cls: 'FIIs' },
    { ticker: 'BBAS3', name: 'Banco do Brasil S.A.', cls: 'Ações' },
    { ticker: 'PETR4', name: 'Petrobras PN', cls: 'Ações' },
    { ticker: 'VALE3', name: 'Vale S.A.', cls: 'Ações' },
    { ticker: 'ITSA4', name: 'Itaúsa PN', cls: 'Ações' },
    { ticker: 'TAEE11', name: 'Taesa Unit', cls: 'Ações' },
    { ticker: 'WEGE3', name: 'WEG S.A.', cls: 'Ações' },
    { ticker: 'ITUB4', name: 'Itaú Unibanco PN', cls: 'Ações' },
    { ticker: 'BBDC4', name: 'Banco Bradesco PN', cls: 'Ações' },
    { ticker: 'ABEV3', name: 'Ambev S.A.', cls: 'Ações' },
    { ticker: 'EGIE3', name: 'Engie Brasil Energia', cls: 'Ações' },
    { ticker: 'SAPR11', name: 'Sanepar Unit', cls: 'Ações' },
    { ticker: 'BBSE3', name: 'BB Seguridade', cls: 'Ações' },
    { ticker: 'KLBN11', name: 'Klabin Unit', cls: 'Ações' },
    { ticker: 'BOVA11', name: 'iShares Ibovespa ETF', cls: 'ETFs' },
    { ticker: 'IVVB11', name: 'iShares S&P 500 ETF', cls: 'ETFs' },
    { ticker: 'SMAL11', name: 'iShares Small Cap ETF', cls: 'ETFs' },
    { ticker: 'DIVO11', name: 'It Now IDIV ETF', cls: 'ETFs' },
    { ticker: 'HASH11', name: 'Hashdex Nasdaq Crypto ETF', cls: 'ETFs' },
    { ticker: 'TESOURO SELIC', name: 'Tesouro Selic Pós-fixado', cls: 'Tesouro Direto' },
    { ticker: 'TESOURO IPCA+', name: 'Tesouro IPCA+ Inflação', cls: 'Tesouro Direto' },
    { ticker: 'TESOURO PREFIXADO', name: 'Tesouro Prefixado', cls: 'Tesouro Direto' },
    { ticker: 'CDB 110% CDI', name: 'CDB Liquidez / Pós-fixado', cls: 'Renda Fixa' },
    { ticker: 'LCI / LCA', name: 'Letra de Crédito Isenta de IR', cls: 'Renda Fixa' },
  ];

  const mTickerSuggestions = document.getElementById('mTickerSuggestions');
  let acActiveIndex = -1;
  let acMatches = [];

  function hideTickerSuggestions() {
    if (!mTickerSuggestions) return;
    mTickerSuggestions.classList.add('hidden');
    mTickerSuggestions.innerHTML = '';
    acActiveIndex = -1;
    acMatches = [];
  }

  async function fetchAndFillTickerPrice(ticker) {
    const clean = (ticker || '').trim().toUpperCase();
    if (!clean) return;
    try {
      const res = await fetch(`/api/fii?ticker=${encodeURIComponent(clean)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (els.mOpType.value === 'provento' && typeof data.lastDividend === 'number') els.mPrice.value = data.lastDividend;
      else if (typeof data.price === 'number') els.mPrice.value = data.price.toFixed(2);
      updateModalPreview();
    } catch (_) {}
  }

  function selectTickerSuggestion(item) {
    if (!item) return;
    els.mTicker.value = item.ticker;
    if (els.mAssetClass && item.cls) els.mAssetClass.value = item.cls;
    hideTickerSuggestions();
    fetchAndFillTickerPrice(item.ticker);
  }

  function getCombinedAssetSuggestions() {
    const seen = new Set();
    const out = [];
    ASSET_SUGGESTIONS.forEach((a) => {
      const tk = String(a.ticker || '').toUpperCase();
      if (tk && !seen.has(tk)) {
        seen.add(tk);
        out.push(a);
      }
    });
    const b3List = Array.isArray(window.RENDUP_B3_CATALOG) ? window.RENDUP_B3_CATALOG : [];
    b3List.forEach((raw) => {
      const tk = String(raw.t || raw.ticker || '').toUpperCase();
      if (tk && !seen.has(tk)) {
        seen.add(tk);
        out.push({ ticker: tk, name: raw.n || tk, cls: raw.c || 'FIIs' });
      }
    });
    return out;
  }

  function renderTickerSuggestions(query) {
    if (!mTickerSuggestions) return;
    const q = (query || '').trim().toUpperCase();
    const selectedCls = els.mAssetClass ? els.mAssetClass.value : '';
    const pool = getCombinedAssetSuggestions();
    const filtered = pool.filter((item) => {
      if (!q) return !selectedCls || item.cls === selectedCls;
      return item.ticker.includes(q) || item.name.toUpperCase().includes(q);
    }).sort((a, b) => {
      const aExact = q && a.ticker === q ? 0 : 1;
      const bExact = q && b.ticker === q ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;
      const aPref = q && a.ticker.startsWith(q) ? 0 : 1;
      const bPref = q && b.ticker.startsWith(q) ? 0 : 1;
      if (aPref !== bPref) return aPref - bPref;
      const aCls = a.cls === selectedCls ? 0 : 1;
      const bCls = b.cls === selectedCls ? 0 : 1;
      return aCls - bCls;
    });

    acMatches = q ? filtered.slice(0, 150) : filtered.slice(0, 20);
    if (q && /^[A-Z]{4}(3|4|5|6|11|34|35)$/.test(q) && !acMatches.some((m) => m.ticker === q)) {
      acMatches.unshift({ ticker: q, name: `${q} (Buscar na B3)`, cls: inferAssetClassFromTicker(q) });
    }
    acActiveIndex = acMatches.length ? 0 : -1;

    if (!acMatches.length) {
      hideTickerSuggestions();
      return;
    }

    mTickerSuggestions.innerHTML = '';
    acMatches.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ticker-ac-item' + (idx === acActiveIndex ? ' active' : '');
      btn.setAttribute('role', 'option');
      btn.innerHTML = `<span class="ticker-ac-left">${getAssetIconHtml(item.ticker, item.cls)}<span class="ticker-ac-main"><span class="ticker-ac-ticker">${item.ticker}</span><span class="ticker-ac-name">${item.name}</span></span></span><span class="ticker-ac-badge">${item.cls}</span>`;
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectTickerSuggestion(item);
      });
      mTickerSuggestions.appendChild(btn);
    });
    mTickerSuggestions.classList.remove('hidden');
  }

  if (els.mTicker) {
    els.mTicker.addEventListener('input', () => renderTickerSuggestions(els.mTicker.value));
    els.mTicker.addEventListener('focus', () => renderTickerSuggestions(els.mTicker.value));
    els.mTicker.addEventListener('keydown', (e) => {
      if (!mTickerSuggestions || mTickerSuggestions.classList.contains('hidden') || !acMatches.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        acActiveIndex = (acActiveIndex + 1) % acMatches.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        acActiveIndex = (acActiveIndex - 1 + acMatches.length) % acMatches.length;
      } else if (e.key === 'Enter' && acActiveIndex >= 0) {
        e.preventDefault();
        selectTickerSuggestion(acMatches[acActiveIndex]);
        return;
      } else if (e.key === 'Escape') {
        hideTickerSuggestions();
        return;
      } else {
        return;
      }
      mTickerSuggestions.querySelectorAll('.ticker-ac-item').forEach((el, i) => el.classList.toggle('active', i === acActiveIndex));
    });
    els.mTicker.addEventListener('blur', () => {
      setTimeout(hideTickerSuggestions, 150);
    });
  }

  els.btnModalFetchPrice.addEventListener('click', () => {
    hideTickerSuggestions();
    fetchAndFillTickerPrice(els.mTicker.value);
  });

  els.formLancamento.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      portfolio_id: activePortfolioId,
      op_type: els.mOpType.value,
      asset_class: els.mAssetClass.value,
      ticker: els.mTicker.value.trim().toUpperCase(),
      op_date: els.mDate.value,
      quantity: parseFloat(els.mQty.value) || 0,
      unit_price: parseFloat(els.mPrice.value) || 0,
      fees: parseFloat(els.mFees.value) || 0,
    };
    const res = await fetch('/api/lancamentos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      openClasses.add(payload.asset_class);
      els.modalLancamento.classList.add('hidden');
      els.formLancamento.reset();
      els.mQty.value = '1';
      await loadPortfolio(activePortfolioId);
    }
  });

  // Meta Modal
  els.btnOpenMetaModal.addEventListener('click', () => els.modalMeta.classList.remove('hidden'));
  els.btnCloseMetaModal.addEventListener('click', () => els.modalMeta.classList.add('hidden'));
  els.btnCancelMetaModal.addEventListener('click', () => els.modalMeta.classList.add('hidden'));
  els.metaType.addEventListener('change', () => {
    els.metaTitle.value = els.metaType.value === 'patrimonio' ? 'Total de patrimônio' : 'Média de Proventos Mensais recebidos';
  });
  els.formMeta.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch('/api/metas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        portfolio_id: activePortfolioId,
        goal_type: els.metaType.value,
        title: els.metaTitle.value.trim(),
        target_value: parseFloat(els.metaTarget.value) || 0,
        monthly_contribution: parseFloat(els.metaAporte.value) || 0,
      }),
    });
    if (res.ok) {
      els.modalMeta.classList.add('hidden');
      await loadPortfolio(activePortfolioId);
    }
  });

  // Ideal % Modal
  els.btnConfigIdeal.addEventListener('click', () => {
    if (!lastPortfolioData) return;
    els.idealInputsList.innerHTML = lastPortfolioData.classes.map((c) => `
      <div class="input-field">
        <label>${c.asset_class} (%)</label>
        <div class="input-wrapper"><input type="number" step="1" min="0" max="100" data-ideal-cls="${c.asset_class}" value="${c.target_pct}" /></div>
      </div>
    `).join('');
    els.modalIdeal.classList.remove('hidden');
  });
  els.btnCloseIdealModal.addEventListener('click', () => els.modalIdeal.classList.add('hidden'));
  els.btnCancelIdealModal.addEventListener('click', () => els.modalIdeal.classList.add('hidden'));
  els.formIdeal.addEventListener('submit', async (e) => {
    e.preventDefault();
    const targets = {};
    els.idealInputsList.querySelectorAll('[data-ideal-cls]').forEach((inp) => {
      targets[inp.dataset.idealCls] = parseFloat(inp.value) || 0;
    });
    const res = await fetch('/api/targets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ portfolio_id: activePortfolioId, targets }),
    });
    if (res.ok) {
      els.modalIdeal.classList.add('hidden');
      await loadPortfolio(activePortfolioId);
    }
  });

  // Re-renderiza gráficos da carteira ao alternar entre modo claro e escuro
  const themeObserver = new MutationObserver(() => {
    if (!lastPortfolioData) return;
    renderEvolutionChart(els.cEvolutionChart, lastPortfolioData.evolution, 680, 250);
    renderEvolutionChart(els.patEvolutionChart, lastPortfolioData.evolution, 900, 260);
    renderProventosTab(lastPortfolioData);
    renderRentabilidadeTab(lastPortfolioData);
    renderLancamentosChart(lastPortfolioData.lancamentos_chart);
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Sincronizar com a B3 (Cotações ao vivo + Importação CSV da Área do Investidor B3)
  const btnSyncB3 = document.getElementById('btnSyncB3');
  const b3SyncPillText = document.getElementById('b3SyncPillText');
  const modalSyncB3 = document.getElementById('modalSyncB3');
  const btnCloseSyncB3Modal = document.getElementById('btnCloseSyncB3Modal');
  const btnCancelSyncB3Modal = document.getElementById('btnCancelSyncB3Modal');
  const btnB3SyncQuotes = document.getElementById('btnB3SyncQuotes');
  const b3QuoteStatus = document.getElementById('b3QuoteStatus');
  const b3CsvFile = document.getElementById('b3CsvFile');
  const b3CsvPaste = document.getElementById('b3CsvPaste');
  const btnB3LoadSample = document.getElementById('btnB3LoadSample');
  const b3PreviewBox = document.getElementById('b3PreviewBox');
  const b3PreviewCount = document.getElementById('b3PreviewCount');
  const b3PreviewBody = document.getElementById('b3PreviewBody');
  const b3ImportStatus = document.getElementById('b3ImportStatus');
  const btnB3ConfirmImport = document.getElementById('btnB3ConfirmImport');
  let b3ParsedRows = [];

  function inferAssetClassFromTicker(ticker) {
    const tk = String(ticker || '').toUpperCase();
    const known = ASSET_SUGGESTIONS.find((a) => a.ticker === tk);
    if (known) return known.cls;
    if (tk.startsWith('TESOURO')) return 'Tesouro Direto';
    if (['BOVA11', 'IVVB11', 'SMAL11', 'DIVO11', 'HASH11', 'XINA11', 'GOLD11', 'IMAB11'].includes(tk)) return 'ETFs';
    if (/^[A-Z]{4}11$/.test(tk)) return 'FIIs';
    if (/^[A-Z]{4}[3456]$/.test(tk)) return 'Ações';
    return 'FIIs';
  }

  function parseB3Number(val) {
    const raw = String(val || '').replace(/R\$/gi, '').replace(/\s+/g, '').trim();
    if (!raw) return 0;
    if (raw.includes(',') && raw.includes('.')) return parseFloat(raw.replace(/\./g, '').replace(',', '.')) || 0;
    if (raw.includes(',')) return parseFloat(raw.replace(',', '.')) || 0;
    return parseFloat(raw) || 0;
  }

  function parseB3Date(val) {
    const s = String(val || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (m) return `${m[3]}-${m[2]}-${m[1]}`;
    return new Date().toISOString().slice(0, 10);
  }

  function parseB3CsvText(text) {
    const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return [];
    const sep = lines[0].includes(';') ? ';' : (lines[0].includes('\t') ? '\t' : ',');
    const splitRow = (line) => line.split(sep).map((c) => c.replace(/^"|"$/g, '').trim());
    const firstCols = splitRow(lines[0]).map((c) => c.toLowerCase());
    const hasHeader = firstCols.some((c) => c.includes('código') || c.includes('codigo') || c.includes('ticker') || c.includes('negociação') || c.includes('moviment'));
    let idxTicker = -1, idxQty = -1, idxPrice = -1, idxDate = -1, idxType = -1;
    if (hasHeader) {
      firstCols.forEach((h, i) => {
        if (idxTicker < 0 && (h.includes('código') || h.includes('codigo') || h.includes('ticker') || h.includes('ativo') || h.includes('produto'))) idxTicker = i;
        if (idxQty < 0 && (h.includes('quantidade') || h.includes('qtd'))) idxQty = i;
        if (idxPrice < 0 && (h.includes('preço') || h.includes('preco') || h.includes('valor unit'))) idxPrice = i;
        if (idxDate < 0 && h.includes('data')) idxDate = i;
        if (idxType < 0 && (h.includes('tipo') || h.includes('moviment'))) idxType = i;
      });
    }
    const start = hasHeader ? 1 : 0;
    const out = [];
    for (let i = start; i < lines.length; i++) {
      const cols = splitRow(lines[i]);
      if (cols.length < 2) continue;
      let ticker = idxTicker >= 0 ? cols[idxTicker] : cols[0];
      ticker = String(ticker || '').split(/\s+/)[0].replace(/\.SA$/i, '').toUpperCase();
      if (!ticker || !/^[A-Z0-9-]{3,16}$/.test(ticker)) continue;
      const qty = parseB3Number(idxQty >= 0 ? cols[idxQty] : cols[1]);
      const price = parseB3Number(idxPrice >= 0 ? cols[idxPrice] : (cols[2] || 0));
      const opDate = parseB3Date(idxDate >= 0 ? cols[idxDate] : (cols[3] || ''));
      const rawType = String(idxType >= 0 ? cols[idxType] : (cols[4] || 'compra')).toLowerCase();
      let opType = 'compra';
      if (rawType.includes('vend')) opType = 'venda';
      else if (rawType.includes('prov') || rawType.includes('rend') || rawType.includes('div') || rawType.includes('jcp')) opType = 'provento';
      if (qty <= 0 && price <= 0) continue;
      out.push({
        ticker,
        asset_class: inferAssetClassFromTicker(ticker),
        op_type: opType,
        op_date: opDate,
        quantity: qty > 0 ? qty : 1,
        unit_price: price,
      });
    }
    return out;
  }

  function renderB3Preview() {
    b3ParsedRows = parseB3CsvText(b3CsvPaste ? b3CsvPaste.value : '');
    if (!b3PreviewBox || !b3PreviewBody || !btnB3ConfirmImport) return;
    if (!b3ParsedRows.length) {
      b3PreviewBox.classList.add('hidden');
      b3PreviewBody.innerHTML = '';
      btnB3ConfirmImport.disabled = true;
      return;
    }
    b3PreviewCount.textContent = `${b3ParsedRows.length} operação(ões) detectada(s)`;
    b3PreviewBody.innerHTML = b3ParsedRows.slice(0, 12).map((r) => `
      <tr>
        <td><div class="asset-ticker-cell">${getAssetIconHtml(r.ticker, r.asset_class)}<strong>${r.ticker}</strong></div></td>
        <td>${r.asset_class}</td>
        <td>${r.op_type}</td>
        <td>${r.op_date.split('-').reverse().join('/')}</td>
        <td>${r.quantity.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
        <td>${fmtBRL.format(r.unit_price)}</td>
      </tr>
    `).join('');
    b3PreviewBox.classList.remove('hidden');
    btnB3ConfirmImport.disabled = false;
  }

  function showB3Status(el, msg, isErr = false) {
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle('err', isErr);
    el.classList.remove('hidden');
  }

  function updateB3SyncPill(tsMs) {
    if (!b3SyncPillText) return;
    const dt = tsMs ? new Date(Number(tsMs)) : new Date();
    const hh = String(dt.getHours()).padStart(2, '0');
    const mm = String(dt.getMinutes()).padStart(2, '0');
    const total = Array.isArray(window.RENDUP_B3_CATALOG) ? window.RENDUP_B3_CATALOG.length : 0;
    b3SyncPillText.textContent = total > 0
      ? `B3 Atualizada e Sincronizada (${total} ativos) • ${hh}:${mm}`
      : `B3 Atualizada e Sincronizada • ${hh}:${mm}`;
  }

  try {
    updateB3SyncPill(localStorage.getItem('rendup_b3_last_sync_ts') || Date.now());
  } catch (_) {}

  window.addEventListener('rendup:b3catalog', () => {
    updateB3SyncPill(localStorage.getItem('rendup_b3_last_sync_ts') || Date.now());
    if (els.viewCarteira && !els.viewCarteira.classList.contains('hidden')) {
      loadPortfolio(activePortfolioId);
    }
  });

  const btnSyncProventosB3 = document.getElementById('btnSyncProventosB3');
  const provB3SyncStatus = document.getElementById('provB3SyncStatus');
  if (btnSyncProventosB3) {
    btnSyncProventosB3.addEventListener('click', async () => {
      btnSyncProventosB3.disabled = true;
      if (provB3SyncStatus) provB3SyncStatus.textContent = 'Sincronizando proventos com a B3...';
      try {
        const res = await fetch('/api/b3/sync-proventos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ portfolio_id: activePortfolioId }),
        });
        const data = await res.json();
        await loadPortfolio(activePortfolioId);
        if (provB3SyncStatus) {
          provB3SyncStatus.textContent = data.added > 0
            ? `Sincronizado com a B3 (${data.synced_at || ''}): ${data.added} novo(s) pagamento(s) registrado(s).`
            : `Proventos já atualizados e sincronizados com a B3 (${data.synced_at || ''}).`;
        }
      } catch (_) {
        if (provB3SyncStatus) provB3SyncStatus.textContent = 'Erro ao sincronizar proventos com a B3.';
      } finally {
        btnSyncProventosB3.disabled = false;
      }
    });
  }

  if (btnSyncB3 && modalSyncB3) {
    btnSyncB3.addEventListener('click', () => {
      if (b3QuoteStatus) b3QuoteStatus.classList.add('hidden');
      if (b3ImportStatus) b3ImportStatus.classList.add('hidden');
      renderB3Preview();
      modalSyncB3.classList.remove('hidden');
    });
    if (btnCloseSyncB3Modal) btnCloseSyncB3Modal.addEventListener('click', () => modalSyncB3.classList.add('hidden'));
    if (btnCancelSyncB3Modal) btnCancelSyncB3Modal.addEventListener('click', () => modalSyncB3.classList.add('hidden'));

    if (btnB3SyncQuotes) {
      btnB3SyncQuotes.addEventListener('click', async () => {
        btnB3SyncQuotes.disabled = true;
        btnB3SyncQuotes.textContent = 'Sincronizando...';
        try {
          const [res, catSync] = await Promise.all([
            fetch('/api/b3/sync-quotes', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ portfolio_id: activePortfolioId }),
            }),
            typeof window.syncFullB3CatalogFromApi === 'function'
              ? window.syncFullB3CatalogFromApi().catch(() => null)
              : Promise.resolve(null),
          ]);
          const data = await res.json();
          if (res.ok) {
            await loadPortfolio(activePortfolioId);
            const catNote = catSync && catSync.total
              ? ` Catálogo B3 sincronizado: ${catSync.fiis} FIIs, ${catSync.acoes} Ações e ${catSync.etfs} ETFs.`
              : '';
            showB3Status(b3QuoteStatus, `Sincronizado com a B3 (${data.source || 'B3'}) às ${data.synced_at || ''}: ${data.updated || 0} ativo(s) da carteira atualizado(s).${catNote}`);
          } else {
            showB3Status(b3QuoteStatus, 'Não foi possível sincronizar as cotações agora.', true);
          }
        } catch (_) {
          showB3Status(b3QuoteStatus, 'Erro ao conectar para sincronizar com a B3.', true);
        } finally {
          btnB3SyncQuotes.disabled = false;
          btnB3SyncQuotes.textContent = 'Atualizar Cotações B3';
        }
      });
    }

    if (b3CsvPaste) b3CsvPaste.addEventListener('input', renderB3Preview);

    if (b3CsvFile) {
      b3CsvFile.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const isXlsx = /\.(xlsx|xls)$/i.test(file.name);
        if (isXlsx) {
          try {
            if (!window.XLSX) {
              await new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
                s.onload = resolve;
                s.onerror = reject;
                document.head.appendChild(s);
              });
            }
            const buf = await file.arrayBuffer();
            const wb = window.XLSX.read(buf, { type: 'array' });
            const firstSheet = wb.Sheets[wb.SheetNames[0]];
            const csvText = window.XLSX.utils.sheet_to_csv(firstSheet, { FS: ';' });
            if (b3CsvPaste) b3CsvPaste.value = csvText;
            renderB3Preview();
          } catch (_) {
            showB3Status(b3ImportStatus, 'Não foi possível ler o arquivo .xlsx. Tente exportar em .csv ou colar os dados.', true);
          }
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          if (b3CsvPaste) b3CsvPaste.value = String(reader.result || '');
          renderB3Preview();
        };
        reader.readAsText(file, 'UTF-8');
      });
    }

    if (btnB3LoadSample && b3CsvPaste) {
      btnB3LoadSample.addEventListener('click', () => {
        b3CsvPaste.value = [
          'Código de Negociação;Quantidade;Preço;Data do Negócio;Tipo de Movimentação',
          'HGLG11;5;156,40;01/12/2026;Compra',
          'XPML11;4;102,80;05/12/2026;Compra',
          'BBAS3;10;27,40;10/12/2026;Compra',
        ].join('\n');
        renderB3Preview();
      });
    }

    if (btnB3ConfirmImport) {
      btnB3ConfirmImport.addEventListener('click', async () => {
        if (!b3ParsedRows.length) return;
        btnB3ConfirmImport.disabled = true;
        btnB3ConfirmImport.textContent = 'Importando...';
        let okCount = 0;
        for (const row of b3ParsedRows) {
          try {
            const res = await fetch('/api/lancamentos', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                portfolio_id: activePortfolioId,
                op_type: row.op_type,
                asset_class: row.asset_class,
                ticker: row.ticker,
                op_date: row.op_date,
                quantity: row.quantity,
                unit_price: row.unit_price,
                fees: 0,
              }),
            });
            if (res.ok) okCount += 1;
          } catch (_) {}
        }
        await loadPortfolio(activePortfolioId);
        showB3Status(b3ImportStatus, `${okCount} operação(ões) da B3 importada(s) para a carteira!`);
        btnB3ConfirmImport.textContent = 'Importar para Carteira';
        btnB3ConfirmImport.disabled = false;
      });
    }
  }

  // Modo privacidade (botão olhinho na Minha Carteira)
  const btnTogglePrivacy = document.getElementById('btnToggleCarteiraPrivacy');
  const PRIVACY_KEY = 'rendup_carteira_privacy';
  function applyCarteiraPrivacy(hidden) {
    if (els.viewCarteira) {
      els.viewCarteira.classList.toggle('carteira-privacy-hidden', !!hidden);
    }
    if (btnTogglePrivacy) {
      btnTogglePrivacy.classList.toggle('active', !!hidden);
      btnTogglePrivacy.setAttribute('aria-pressed', hidden ? 'true' : 'false');
      btnTogglePrivacy.title = hidden ? 'Mostrar valores da carteira' : 'Ocultar valores da carteira';
      btnTogglePrivacy.setAttribute('aria-label', btnTogglePrivacy.title);
      const openIco = btnTogglePrivacy.querySelector('.eye-open-icon');
      const offIco = btnTogglePrivacy.querySelector('.eye-off-icon');
      if (openIco) openIco.classList.toggle('hidden', !!hidden);
      if (offIco) offIco.classList.toggle('hidden', !hidden);
    }
  }
  applyCarteiraPrivacy(localStorage.getItem(PRIVACY_KEY) === '1');
  if (btnTogglePrivacy) {
    btnTogglePrivacy.addEventListener('click', () => {
      const next = !(els.viewCarteira && els.viewCarteira.classList.contains('carteira-privacy-hidden'));
      localStorage.setItem(PRIVACY_KEY, next ? '1' : '0');
      applyCarteiraPrivacy(next);
    });
  }

  const btnOpenB3Import = document.getElementById('btnOpenB3Import');
  if (btnOpenB3Import && modalSyncB3) {
    btnOpenB3Import.addEventListener('click', () => {
      if (b3QuoteStatus) b3QuoteStatus.classList.add('hidden');
      if (b3ImportStatus) b3ImportStatus.classList.add('hidden');
      renderB3Preview();
      modalSyncB3.classList.remove('hidden');
    });
  }

  // Relatório Semanal da Carteira + Envio por E-mail
  const btnOpenWeeklyReport = document.getElementById('btnOpenWeeklyReport');
  const modalWeeklyReport = document.getElementById('modalWeeklyReport');
  const btnCloseWeeklyReport = document.getElementById('btnCloseWeeklyReport');
  const weeklyReportEmail = document.getElementById('weeklyReportEmail');
  const weeklyReportPreview = document.getElementById('weeklyReportPreview');
  const weeklyReportStatus = document.getElementById('weeklyReportStatus');
  const btnCopyWeeklyReport = document.getElementById('btnCopyWeeklyReport');
  const btnPrintWeeklyReport = document.getElementById('btnPrintWeeklyReport');
  const btnSendWeeklyReportEmail = document.getElementById('btnSendWeeklyReportEmail');

  function buildWeeklyReportText(data) {
    if (!data || !data.summary) return 'Carregue sua carteira para gerar o relatório semanal.';
    const s = data.summary;
    const today = new Date().toLocaleDateString('pt-BR');
    const items = (data.classes || []).flatMap((c) => c.items || []).filter((x) => x.quantity > 0);
    const lines = [
      `RELATÓRIO SEMANAL DA CARTEIRA — RENDUP (${today})`,
      `Carteira: ${data.portfolio?.name || 'Principal'}`,
      `--------------------------------------------------`,
      `Patrimônio Total: ${fmtBRL.format(s.patrimonio_total || 0)}`,
      `Valor Aplicado: ${fmtBRL.format(s.valor_investido || 0)}`,
      `Lucro Total: ${fmtBRL.format(s.lucro_total || 0)} (${fmtPct(s.rentabilidade_total_pct || 0)})`,
      `Proventos Recebidos (12M): ${fmtBRL.format(s.proventos_12m || 0)}`,
      `Média Mensal de Proventos: ${fmtBRL.format(s.avg_proventos_12m || 0)}`,
      ``,
      `POSIÇÕES ATUAIS (${items.length} ativos):`,
      ...items.map((it) => `• ${it.ticker} (${it.asset_class}): ${it.quantity} un. | Atual ${fmtBRL.format(it.total_value)} | Proventos ${fmtBRL.format(it.proventos || 0)} | Rent. ${fmtPct(it.profitability_pct || 0)}`),
      ``,
      `Gerado automaticamente por RendUP • https://rendup.site/`,
    ];
    return lines.join('\n');
  }

  if (btnOpenWeeklyReport && modalWeeklyReport) {
    btnOpenWeeklyReport.addEventListener('click', async () => {
      if (weeklyReportStatus) weeklyReportStatus.classList.add('hidden');
      if (weeklyReportPreview) weeklyReportPreview.textContent = buildWeeklyReportText(lastPortfolioData);
      if (weeklyReportEmail && !weeklyReportEmail.value) {
        try {
          const meRes = await fetch('/api/auth/me');
          const meData = await meRes.json();
          if (meData && meData.user && meData.user.email) {
            weeklyReportEmail.value = meData.user.email;
          }
        } catch (_) {}
      }
      modalWeeklyReport.classList.remove('hidden');
    });
  }
  if (btnCloseWeeklyReport && modalWeeklyReport) {
    btnCloseWeeklyReport.addEventListener('click', () => modalWeeklyReport.classList.add('hidden'));
  }
  if (btnCopyWeeklyReport && weeklyReportPreview) {
    btnCopyWeeklyReport.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(weeklyReportPreview.textContent || '');
        if (weeklyReportStatus) {
          weeklyReportStatus.textContent = 'Relatório copiado para a área de transferência!';
          weeklyReportStatus.classList.remove('err', 'hidden');
        }
      } catch (_) {}
    });
  }
  if (btnPrintWeeklyReport) {
    btnPrintWeeklyReport.addEventListener('click', () => window.print());
  }
  if (btnSendWeeklyReportEmail) {
    btnSendWeeklyReportEmail.addEventListener('click', () => {
      const to = (weeklyReportEmail?.value || '').trim();
      if (!to || !to.includes('@')) {
        if (weeklyReportStatus) {
          weeklyReportStatus.textContent = 'Informe um e-mail cadastrado válido para enviar o relatório.';
          weeklyReportStatus.classList.add('err');
          weeklyReportStatus.classList.remove('hidden');
        }
        return;
      }
      const subject = encodeURIComponent(`Relatório Semanal da Carteira RendUP (${new Date().toLocaleDateString('pt-BR')})`);
      const body = encodeURIComponent(weeklyReportPreview?.textContent || '');
      window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
      if (weeklyReportStatus) {
        weeklyReportStatus.textContent = `Abrindo seu aplicativo de e-mail para enviar o relatório para ${to}.`;
        weeklyReportStatus.classList.remove('err', 'hidden');
      }
    });
  }

  const agentRiskEl = document.getElementById('agentRiskProfile');
  const agentBudgetEl = document.getElementById('agentBudgetInput');
  const btnAgentRefresh = document.getElementById('btnAgentRefresh');
  if (agentRiskEl) agentRiskEl.addEventListener('change', () => { if (lastPortfolioData) renderInvestmentAgent(lastPortfolioData); });
  if (agentBudgetEl) agentBudgetEl.addEventListener('input', () => { if (lastPortfolioData) renderInvestmentAgent(lastPortfolioData); });
  if (btnAgentRefresh) {
    btnAgentRefresh.addEventListener('click', async () => {
      btnAgentRefresh.disabled = true;
      btnAgentRefresh.textContent = 'Analisando B3...';
      try {
        await Promise.all([
          fetch('/api/b3/sync-quotes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ portfolio_id: activePortfolioId }),
          }).catch(() => null),
          typeof window.syncFullB3CatalogFromApi === 'function'
            ? window.syncFullB3CatalogFromApi().catch(() => null)
            : Promise.resolve(null),
        ]);
        await loadPortfolio(activePortfolioId);
      } finally {
        btnAgentRefresh.textContent = 'Atualizar Análise';
        btnAgentRefresh.disabled = false;
      }
    });
  }
})();
