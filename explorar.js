(function () {
  const fmtBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmtBRLCompact = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    notation: 'compact',
    maximumFractionDigits: 2,
  });
  const fmtInt = new Intl.NumberFormat('pt-BR');

  const FII_CATALOG = [
    {
      ticker: 'GARE11',
      category: 'Híbrido / Renda Urbana',
      fullName: 'Guardian Real Estate Fundo de Investimento Imobiliário',
      cnpj: '37.295.919/0001-60',
      segmento: 'Imóveis Industriais e Logísticos / Renda Urbana',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,00% a.a.',
      cotistas: 345000,
      vpa: 9.18,
      patrimonioLiquido: 1380000000,
      about: 'O GARE11 é um fundo imobiliário de tijolo com gestão ativa focado em galpões logísticos e imóveis de renda urbana (varejo alimentar) locados em contratos atípicos de longo prazo para grandes empresas.',
    },
    {
      ticker: 'HGLG11',
      category: 'Logística',
      fullName: 'Patria Logística Fundo de Investimento Imobiliário',
      cnpj: '11.728.688/0001-47',
      segmento: 'Logística',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '0,60% a.a.',
      cotistas: 510000,
      vpa: 158.4,
      patrimonioLiquido: 5350000000,
      about: 'O HGLG11 é um dos maiores e mais tradicionais FIIs de galpões logísticos do Brasil, com portfólio pulverizado em regiões estratégicas como São Paulo, Minas Gerais e Sul do país.',
    },
    {
      ticker: 'BTLG11',
      category: 'Logística',
      fullName: 'BTG Pactual Logística Fundo de Investimento Imobiliário',
      cnpj: '11.839.593/0001-09',
      segmento: 'Logística',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '0,90% a.a.',
      cotistas: 365000,
      vpa: 103.5,
      patrimonioLiquido: 4480000000,
      about: 'O BTLG11 investe em imóveis logísticos de alto padrão técnico, com forte concentração em um raio de até 60 km da capital paulista, buscando previsibilidade de renda e ganho de capital.',
    },
    {
      ticker: 'XPLG11',
      category: 'Logística',
      fullName: 'XP Log Fundo de Investimento Imobiliário',
      cnpj: '26.502.794/0001-85',
      segmento: 'Logística',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '0,75% a.a.',
      cotistas: 340000,
      vpa: 109.2,
      patrimonioLiquido: 3240000000,
      about: 'O XPLG11 atua na aquisição e gestão de condomínios logísticos e centros de distribuição modernos locados para grandes players de e-commerce, varejo e indústria.',
    },
    {
      ticker: 'MXRF11',
      category: 'Papel (CRI)',
      fullName: 'Maxi Renda Fundo de Investimento Imobiliário',
      cnpj: '97.521.225/0001-25',
      segmento: 'Títulos e Valores Mobiliários (CRI)',
      tipoFundo: 'Fundo de Papel',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '0,90% a.a.',
      cotistas: 1220000,
      vpa: 9.75,
      patrimonioLiquido: 4250000000,
      about: 'O MXRF11 é o fundo imobiliário com maior número de cotistas da B3, investindo principalmente em Certificados de Recebíveis Imobiliários (CRIs) indexados ao CDI e IPCA, além de permutas financeiras.',
    },
    {
      ticker: 'KNCR11',
      category: 'Papel (CRI)',
      fullName: 'Kinea Rendimentos Imobiliários FII',
      cnpj: '16.706.958/0001-32',
      segmento: 'Títulos e Valores Mobiliários (CRI)',
      tipoFundo: 'Fundo de Papel',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,08% a.a.',
      cotistas: 410000,
      vpa: 101.6,
      patrimonioLiquido: 7200000000,
      about: 'O KNCR11 é um dos maiores fundos de papel da bolsa, focado em operações de crédito imobiliário (CRIs) de baixo risco e majoritariamente atreladas ao CDI.',
    },
    {
      ticker: 'CPTS11',
      category: 'Papel (CRI)',
      fullName: 'Capitânia Securities II Fundo de Investimento Imobiliário',
      cnpj: '18.979.895/0001-13',
      segmento: 'Títulos e Valores Mobiliários (CRI)',
      tipoFundo: 'Fundo de Papel',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,05% a.a.',
      cotistas: 390000,
      vpa: 8.85,
      patrimonioLiquido: 2810000000,
      about: 'O CPTS11 busca retorno consistente através de uma carteira diversificada de CRIs high grade indexados à inflação (IPCA) e posições táticas em cotas de outros FIIs.',
    },
    {
      ticker: 'IRDM11',
      category: 'Papel (CRI)',
      fullName: 'Iridium Recebíveis Imobiliários FII',
      cnpj: '28.830.325/0001-10',
      segmento: 'Títulos e Valores Mobiliários (CRI)',
      tipoFundo: 'Fundo de Papel',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,00% a.a.',
      cotistas: 285000,
      vpa: 82.4,
      patrimonioLiquido: 3000000000,
      about: 'O IRDM11 aplica em Certificados de Recebíveis Imobiliários (CRIs) e outros títulos do setor, com foco na geração de dividendos mensais recorrentes.',
    },
    {
      ticker: 'XPML11',
      category: 'Shopping',
      fullName: 'XP Malls Fundo de Investimento Imobiliário',
      cnpj: '28.757.546/0001-00',
      segmento: 'Shoppings',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '0,75% a.a.',
      cotistas: 560000,
      vpa: 112.8,
      patrimonioLiquido: 6400000000,
      about: 'O XPML11 é o maior FII de shopping centers da B3 em patrimônio, com participações em empreendimentos dominantes voltados às classes A e B nas principais capitais brasileiras.',
    },
    {
      ticker: 'VISC11',
      category: 'Shopping',
      fullName: 'Vinci Shopping Centers Fundo de Investimento Imobiliário',
      cnpj: '17.554.274/0001-25',
      segmento: 'Shoppings',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,15% a.a.',
      cotistas: 350000,
      vpa: 121.9,
      patrimonioLiquido: 3510000000,
      about: 'O VISC11 possui participações em dezenas de shopping centers espalhados por todo o território nacional, priorizando ativos resilientes e gestão operacional especializada.',
    },
    {
      ticker: 'HSML11',
      category: 'Shopping',
      fullName: 'HSI Malls Fundo de Investimento Imobiliário',
      cnpj: '32.892.018/0001-31',
      segmento: 'Shoppings',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,10% a.a.',
      cotistas: 185000,
      vpa: 105.6,
      patrimonioLiquido: 2150000000,
      about: 'O HSML11 investe em shopping centers dominantes e consolidados em capitais e grandes regiões metropolitanas, buscando distribuição consistente de rendimentos.',
    },
    {
      ticker: 'KNRI11',
      category: 'Híbrido / Renda Urbana',
      fullName: 'Kinea Renda Imobiliária Fundo de Investimento Imobiliário',
      cnpj: '12.005.956/0001-65',
      segmento: 'Híbrido (Lajes Corporativas e Logística)',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,25% a.a.',
      cotistas: 280000,
      vpa: 161.2,
      patrimonioLiquido: 4550000000,
      about: 'O KNRI11 combina edifícios corporativos de alto padrão e galpões logísticos em regiões prime, oferecendo diversificação setorial e histórico sólido de pagamentos.',
    },
    {
      ticker: 'HGRU11',
      category: 'Híbrido / Renda Urbana',
      fullName: 'Patria Renda Urbana Fundo de Investimento Imobiliário',
      cnpj: '29.641.226/0001-53',
      segmento: 'Renda Urbana / Varejo e Educação',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '0,70% a.a.',
      cotistas: 230000,
      vpa: 126.8,
      patrimonioLiquido: 2940000000,
      about: 'O HGRU11 investe em imóveis urbanos de varejo alimentar, lojas de rua e instituições de ensino, majoritariamente sob contratos atípicos de longo prazo.',
    },
    {
      ticker: 'TRXF11',
      category: 'Híbrido / Renda Urbana',
      fullName: 'TRX Real Estate Fundo de Investimento Imobiliário',
      cnpj: '28.548.288/0001-52',
      segmento: 'Renda Urbana / Varejo',
      tipoFundo: 'Fundo de Tijolo',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,00% a.a.',
      cotistas: 195000,
      vpa: 105.4,
      patrimonioLiquido: 2110000000,
      about: 'O TRXF11 é referência em imóveis de varejo big-box e atacarejos locados para grandes redes como Assaí, Pão de Açúcar e Mateus com contratos atípicos.',
    },
    {
      ticker: 'KNCA11',
      category: 'Fiagro',
      fullName: 'Kinea Crédito Agro Fiagro-Imobiliário',
      cnpj: '42.456.835/0001-32',
      segmento: 'Agronegócio (CRAs)',
      tipoFundo: 'Fiagro',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,20% a.a.',
      cotistas: 145000,
      vpa: 102.3,
      patrimonioLiquido: 2290000000,
      about: 'O KNCA11 financia as principais cadeias produtivas do agronegócio brasileiro por meio de Certificados de Recebíveis do Agronegócio (CRAs) com foco em baixo risco de crédito.',
    },
    {
      ticker: 'VGIA11',
      category: 'Fiagro',
      fullName: 'Valora CRA Fundo de Investimento nas Cadeias Produtivas Agroindustriais',
      cnpj: '41.081.088/0001-09',
      segmento: 'Agronegócio (CRAs)',
      tipoFundo: 'Fiagro',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: '1,00% a.a.',
      cotistas: 175000,
      vpa: 9.45,
      patrimonioLiquido: 815000000,
      about: 'O VGIA11 é um Fiagro focado em CRAs atrelados ao CDI, distribuindo rendimentos mensais isentos de IR para pessoas físicas com foco em produtores e cooperativas agrícolas.',
    },
  ];

  const els = {
    searchForm: document.getElementById('expSearchForm'),
    searchInput: document.getElementById('expSearchInput'),
    categoryPills: Array.from(document.querySelectorAll('.exp-cat-pill[data-cat]')),
    catalogSection: document.getElementById('expCatalogSection'),
    catalogTitle: document.getElementById('expCatalogTitle'),
    catalogCount: document.getElementById('expCatalogCount'),
    catalogGrid: document.getElementById('expCatalogGrid'),
    detailSection: document.getElementById('expDetailSection'),
    backBtn: document.getElementById('expBackBtn'),
    btnSimulate: document.getElementById('expBtnSimulate'),
    btnAddCarteira: document.getElementById('expBtnAddCarteira'),
    detBadge: document.getElementById('expDetBadge'),
    detTicker: document.getElementById('expDetTicker'),
    detCategory: document.getElementById('expDetCategory'),
    detFullName: document.getElementById('expDetFullName'),
    detLiveStatus: document.getElementById('expDetLiveStatus'),
    kpiPrice: document.getElementById('expKpiPrice'),
    kpiDayVar: document.getElementById('expKpiDayVar'),
    kpiDy: document.getElementById('expKpiDy'),
    kpiLastDiv: document.getElementById('expKpiLastDiv'),
    kpiPvp: document.getElementById('expKpiPvp'),
    kpiVpa: document.getElementById('expKpiVpa'),
    kpiLiq: document.getElementById('expKpiLiq'),
    kpiVal12m: document.getElementById('expKpiVal12m'),
    kpiRange52: document.getElementById('expKpiRange52'),
    chartTickerLabel: document.getElementById('expChartTickerLabel'),
    min52Badge: document.getElementById('expMin52Badge'),
    max52Badge: document.getElementById('expMax52Badge'),
    priceChart: document.getElementById('expPriceChart'),
    infoGrid: document.getElementById('expInfoGrid'),
    divTotal12m: document.getElementById('expDivTotal12m'),
    divChart: document.getElementById('expDivChart'),
    divTableBody: document.getElementById('expDivTableBody'),
    aboutTickerLabel: document.getElementById('expAboutTickerLabel'),
    aboutText: document.getElementById('expAboutText'),
    checklistGrid: document.getElementById('expChecklistGrid'),
    faqList: document.getElementById('expFaqList'),
    relatedGrid: document.getElementById('expRelatedGrid'),
  };

  if (!els.catalogGrid) return;

  let activeCategory = 'Todos';
  let searchQuery = '';
  const liveCache = new Map();
  let currentDetail = null;

  function themePalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    return {
      gridStroke: isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)',
      axisFill: isLight ? '#475569' : '#94a3b8',
    };
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function formatPct(val, withSign = true) {
    if (val === null || val === undefined || Number.isNaN(val)) return '--';
    const sign = withSign && val > 0 ? '+' : '';
    return `${sign}${val.toFixed(2).replace('.', ',')}%`;
  }

  function getFilteredCatalog() {
    const q = searchQuery.trim().toUpperCase();
    return FII_CATALOG.filter((item) => {
      const catOk =
        activeCategory === 'Todos' ||
        (activeCategory === 'Tijolo' ? item.tipoFundo === 'Fundo de Tijolo' : item.category === activeCategory);
      const qOk =
        !q ||
        item.ticker.includes(q) ||
        item.fullName.toUpperCase().includes(q) ||
        item.category.toUpperCase().includes(q);
      return catOk && qOk;
    });
  }

  function renderCatalog() {
    const list = getFilteredCatalog();
    els.catalogTitle.textContent =
      activeCategory === 'Todos' ? 'Todos os Fundos Imobiliários' : `Categoria: ${activeCategory}`;
    els.catalogCount.textContent = `${list.length} ${list.length === 1 ? 'fundo' : 'fundos'}`;
    els.catalogGrid.innerHTML = '';

    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'card';
      empty.style.gridColumn = '1 / -1';
      empty.innerHTML = `<p style="margin:0;color:var(--text-secondary);">Nenhum fundo encontrado para "${searchQuery}" nesta categoria. Pressione <strong>Buscar FII</strong> para consultar qualquer ticker da B3 diretamente na API.</p>`;
      els.catalogGrid.appendChild(empty);
      return;
    }

    list.forEach((item) => {
      const live = liveCache.get(item.ticker);
      const price = live?.price ?? null;
      const dy = live?.dy12m ?? null;
      const pvp = price && item.vpa ? (price / item.vpa).toFixed(2).replace('.', ',') : '--';

      const card = document.createElement('article');
      card.className = 'exp-fii-card';
      card.setAttribute('tabindex', '0');
      card.innerHTML = `
        <div class="exp-fii-card-head">
          <span class="exp-fii-ticker">${item.ticker}</span>
          <span class="exp-fii-cat">${item.category}</span>
        </div>
        <div class="exp-fii-name">${item.fullName}</div>
        <div class="exp-fii-metrics">
          <div class="exp-fii-metric">
            <span>Cotação</span>
            <strong>${price !== null ? fmtBRL.format(price) : live?.error ? '--' : 'Carregando'}</strong>
          </div>
          <div class="exp-fii-metric">
            <span>DY (12M)</span>
            <strong class="positive">${dy !== null ? formatPct(dy, false) : '--'}</strong>
          </div>
          <div class="exp-fii-metric">
            <span>P/VP</span>
            <strong>${pvp}</strong>
          </div>
        </div>
      `;
      card.addEventListener('click', () => openFiiDetail(item.ticker));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFiiDetail(item.ticker);
        }
      });
      els.catalogGrid.appendChild(card);
    });
  }

  async function enrichPopularPrices() {
    const tickers = FII_CATALOG.map((f) => f.ticker);
    const batchSize = 4;
    for (let i = 0; i < tickers.length; i += batchSize) {
      const batch = tickers.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (ticker) => {
          try {
            const res = await fetch(`/api/fii?ticker=${encodeURIComponent(ticker)}`);
            if (!res.ok) {
              liveCache.set(ticker.toUpperCase(), { error: true });
              return;
            }
            const data = await res.json();
            if (data && data.ticker) {
              liveCache.set(data.ticker.toUpperCase(), data);
            }
          } catch (_) {
            // ignore individual ticker fetch errors during background warm-up
          }
        })
      );
      if (els.detailSection.classList.contains('hidden')) {
        renderCatalog();
      } else if (currentDetail) {
        renderRelated(currentDetail.meta);
      }
    }
  }

  function renderPriceChart(series) {
    const svg = els.priceChart;
    svg.innerHTML = '';
    if (!series || series.length < 2) {
      const t = svgEl('text', { x: 380, y: 120, 'text-anchor': 'middle', fill: themePalette().axisFill, 'font-size': 13 });
      t.textContent = 'Série histórica indisponível para este ativo.';
      svg.appendChild(t);
      return;
    }

    const W = 760, H = 240, pad = { top: 20, right: 20, bottom: 32, left: 60 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const closes = series.map((p) => p.close);
    const minVal = Math.min(...closes);
    const maxVal = Math.max(...closes);
    const span = Math.max(0.05, maxVal - minVal);
    const yMin = minVal - span * 0.12;
    const yMax = maxVal + span * 0.12;
    const { gridStroke, axisFill } = themePalette();

    const xFor = (i) => pad.left + (i / (series.length - 1)) * plotW;
    const yFor = (v) => pad.top + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

    for (let i = 0; i <= 4; i++) {
      const val = yMin + ((yMax - yMin) / 4) * i;
      const y = yFor(val);
      svg.appendChild(svgEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridStroke }));
      const lbl = svgEl('text', { x: pad.left - 8, y: y + 4, 'text-anchor': 'end', fill: axisFill, 'font-size': 11 });
      lbl.textContent = fmtBRL.format(val);
      svg.appendChild(lbl);
    }

    const defs = svgEl('defs');
    const grad = svgEl('linearGradient', { id: 'expPriceAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
    grad.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#22C55E', 'stop-opacity': '0.35' }));
    grad.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#22C55E', 'stop-opacity': '0.02' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    const pts = series.map((p, i) => `${xFor(i).toFixed(1)},${yFor(p.close).toFixed(1)}`);
    const areaD = `M ${xFor(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} L ${pts.join(' L ')} L ${xFor(series.length - 1).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;
    svg.appendChild(svgEl('path', { d: areaD, fill: 'url(#expPriceAreaGrad)' }));
    svg.appendChild(svgEl('polyline', {
      points: pts.join(' '),
      fill: 'none',
      stroke: '#22C55E',
      'stroke-width': 2.5,
      'stroke-linejoin': 'round',
    }));

    const labelIdxs = [0, Math.floor(series.length / 3), Math.floor((series.length * 2) / 3), series.length - 1];
    labelIdxs.forEach((idx) => {
      const p = series[idx];
      if (!p) return;
      const txt = svgEl('text', { x: xFor(idx), y: H - 10, 'text-anchor': 'middle', fill: axisFill, 'font-size': 11 });
      txt.textContent = p.date ? (() => { const [yy, mm] = String(p.date).split('-'); return `${mm}/${yy.slice(2)}`; })() : (p.label || '');
      svg.appendChild(txt);
    });
  }

  function renderDivChart(divs) {
    const svg = els.divChart;
    svg.innerHTML = '';
    if (!divs || !divs.length) {
      const t = svgEl('text', { x: 280, y: 110, 'text-anchor': 'middle', fill: themePalette().axisFill, 'font-size': 13 });
      t.textContent = 'Sem histórico de dividendos nos últimos 12 meses.';
      svg.appendChild(t);
      return;
    }

    const W = 560, H = 220, pad = { top: 20, right: 16, bottom: 32, left: 52 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;
    const maxAmt = Math.max(...divs.map((d) => d.amount), 0.05) * 1.18;
    const { gridStroke, axisFill } = themePalette();

    for (let i = 0; i <= 4; i++) {
      const val = (maxAmt / 4) * i;
      const y = pad.top + plotH - (val / maxAmt) * plotH;
      svg.appendChild(svgEl('line', { x1: pad.left, y1: y, x2: W - pad.right, y2: y, stroke: gridStroke }));
      const lbl = svgEl('text', { x: pad.left - 6, y: y + 4, 'text-anchor': 'end', fill: axisFill, 'font-size': 10 });
      lbl.textContent = `R$ ${val.toFixed(2).replace('.', ',')}`;
      svg.appendChild(lbl);
    }

    const slot = plotW / divs.length;
    const barW = Math.max(18, slot * 0.76);
    const maxSingle = Math.max(...divs.map((d) => d.amount));

    divs.forEach((d, idx) => {
      const h = (d.amount / maxAmt) * plotH;
      const x = pad.left + idx * slot + (slot - barW) / 2;
      const y = pad.top + plotH - h;
      const color = d.amount >= maxSingle ? '#22C55E' : '#4169E1';
      svg.appendChild(svgEl('rect', { x, y, width: barW, height: Math.max(2, h), rx: 4, fill: color }));
      if (idx % 2 === 0 || divs.length <= 6) {
        const lbl = svgEl('text', { x: x + barW / 2, y: H - 10, 'text-anchor': 'middle', fill: axisFill, 'font-size': 10 });
        lbl.textContent = d.label;
        svg.appendChild(lbl);
      }
    });
  }

  function renderChecklist(meta, live) {
    const dy = live.dy12m ?? 0;
    const pvp = live.price && meta.vpa ? live.price / meta.vpa : null;
    const checks = [
      {
        ok: (live.avgDailyVolume || 0) >= 1000000,
        text: (live.avgDailyVolume || 0) >= 1000000
          ? 'Alta liquidez diária na B3 (acima de R$ 1M/dia)'
          : 'Liquidez diária moderada — atenção ao spread',
      },
      {
        ok: dy >= 8,
        text: dy >= 8
          ? `Dividend Yield anual atrativo (${formatPct(dy, false)} nos últimos 12M)`
          : `Dividend Yield anual de ${formatPct(dy, false)} nos últimos 12M`,
      },
      {
        ok: pvp !== null && pvp <= 1.05,
        text: pvp !== null && pvp <= 1.05
          ? `Negociado próximo ou abaixo do Valor Patrimonial (P/VP ${pvp.toFixed(2).replace('.', ',')})`
          : `Negociado com ágio sobre o patrimônio (P/VP ${pvp ? pvp.toFixed(2).replace('.', ',') : '--'})`,
      },
      {
        ok: (live.dividends12m || []).length >= 10,
        text: `Histórico consistente de pagamentos (${(live.dividends12m || []).length} proventos nos últimos 12M)`,
      },
    ];

    els.checklistGrid.innerHTML = '';
    checks.forEach((c) => {
      const div = document.createElement('div');
      div.className = `exp-check-item${c.ok ? '' : ' warn'}`;
      div.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          ${c.ok ? '<polyline points="20 6 9 17 4 12"/>' : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'}
        </svg>
        <span>${c.text}</span>
      `;
      els.checklistGrid.appendChild(div);
    });
  }

  function renderFaq(meta, live) {
    const ticker = meta.ticker;
    const faqs = [
      {
        q: `Como funciona o pagamento de dividendos do ${ticker}?`,
        a: `O ${ticker} distribui rendimentos mensalmente aos cotistas posicionados na data-com divulgada pela administradora. Para pessoas físicas, os dividendos de FIIs são isentos de Imposto de Renda conforme legislação vigente.`,
      },
      {
        q: `Qual o valor do último dividendo pago pelo ${ticker}?`,
        a: live.lastDividend
          ? `O último provento registrado foi de ${fmtBRL.format(live.lastDividend)} por cota (data ${live.lastDividendDate || 'recente'}), somando ${fmtBRL.format(live.sumDividend12m || 0)} nos últimos 12 meses.`
          : `Consulte a tabela de proventos acima para os valores históricos mais recentes.`,
      },
      {
        q: `Qual a categoria e estratégia do ${ticker}?`,
        a: `${meta.about}`,
      },
    ];

    els.faqList.innerHTML = '';
    faqs.forEach((f, i) => {
      const item = document.createElement('div');
      item.className = `exp-faq-item${i === 0 ? ' open' : ''}`;
      item.innerHTML = `
        <button type="button" class="exp-faq-q">
          <span>${f.q}</span>
          <span>${i === 0 ? '−' : '+'}</span>
        </button>
        <div class="exp-faq-a">${f.a}</div>
      `;
      const btn = item.querySelector('.exp-faq-q');
      btn.addEventListener('click', () => {
        const opened = item.classList.toggle('open');
        btn.lastElementChild.textContent = opened ? '−' : '+';
      });
      els.faqList.appendChild(item);
    });
  }

  function renderRelated(meta) {
    const related = FII_CATALOG.filter((f) => f.category === meta.category && f.ticker !== meta.ticker).slice(0, 4);
    const list = related.length ? related : FII_CATALOG.filter((f) => f.ticker !== meta.ticker).slice(0, 4);
    els.relatedGrid.innerHTML = '';
    list.forEach((item) => {
      const live = liveCache.get(item.ticker);
      const card = document.createElement('article');
      card.className = 'exp-fii-card';
      card.innerHTML = `
        <div class="exp-fii-card-head">
          <span class="exp-fii-ticker">${item.ticker}</span>
          <span class="exp-fii-cat">${item.category}</span>
        </div>
        <div class="exp-fii-name">${item.fullName}</div>
        <div class="exp-fii-metrics">
          <div class="exp-fii-metric"><span>Cotação</span><strong>${live?.price ? fmtBRL.format(live.price) : '--'}</strong></div>
          <div class="exp-fii-metric"><span>DY (12M)</span><strong class="positive">${live?.dy12m ? formatPct(live.dy12m, false) : '--'}</strong></div>
          <div class="exp-fii-metric"><span>P/VP</span><strong>${live?.price && item.vpa ? (live.price / item.vpa).toFixed(2).replace('.', ',') : '--'}</strong></div>
        </div>
      `;
      card.addEventListener('click', () => openFiiDetail(item.ticker));
      els.relatedGrid.appendChild(card);
    });
  }

  async function openFiiDetail(rawTicker) {
    const ticker = String(rawTicker || '').trim().toUpperCase().replace('.SA', '');
    if (!ticker) return;

    els.catalogSection.classList.add('hidden');
    els.detailSection.classList.remove('hidden');
    els.detTicker.textContent = ticker;
    els.detLiveStatus.textContent = 'Buscando dados ao vivo da B3...';

    let live;
    try {
      const res = await fetch(`/api/fii?ticker=${encodeURIComponent(ticker)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Fundo não encontrado');
      live = data;
      liveCache.set(ticker, data);
    } catch (err) {
      els.detLiveStatus.textContent = err.message || 'Erro ao carregar ticker';
      return;
    }

    const baseMeta = FII_CATALOG.find((f) => f.ticker === ticker) || {
      ticker,
      category: 'Fundos Imobiliários',
      fullName: live.shortName || `${ticker} Fundo de Investimento Imobiliário`,
      cnpj: 'Consulte CVM',
      segmento: 'Fundo Imobiliário B3',
      tipoFundo: 'FII Listado B3',
      publicoAlvo: 'Investidor em Geral',
      mandato: 'Renda',
      gestao: 'Ativa',
      prazo: 'Indeterminado',
      taxaAdm: 'Conforme regulamento',
      cotistas: null,
      vpa: null,
      patrimonioLiquido: null,
      about: `${live.shortName || ticker} é um fundo negociado na B3 sob o código ${ticker}, com dados de cotação e dividendos obtidos em tempo real.`,
    };

    currentDetail = { meta: baseMeta, live };

    els.detBadge.textContent = ticker.slice(0, 4);
    els.detTicker.textContent = ticker;
    els.detCategory.textContent = baseMeta.category;
    els.detFullName.textContent = baseMeta.fullName;
    els.detLiveStatus.textContent = `Atualizado às ${live.updatedAt || '--'} • B3 / Yahoo Finance`;

    els.kpiPrice.textContent = fmtBRL.format(live.price || 0);
    els.kpiDayVar.textContent = `${formatPct(live.changePct)} hoje`;
    els.kpiDayVar.style.color = (live.changePct || 0) >= 0 ? '#22C55E' : '#EF4444';

    els.kpiDy.textContent = live.dy12m !== null && live.dy12m !== undefined ? formatPct(live.dy12m, false) : '--';
    els.kpiLastDiv.textContent = `Último: ${live.lastDividend ? fmtBRL.format(live.lastDividend) : '--'}`;

    const pvp = live.price && baseMeta.vpa ? live.price / baseMeta.vpa : null;
    els.kpiPvp.textContent = pvp ? pvp.toFixed(2).replace('.', ',') : '--';
    els.kpiVpa.textContent = `VP/Cota: ${baseMeta.vpa ? fmtBRL.format(baseMeta.vpa) : '--'}`;

    els.kpiLiq.textContent = live.avgDailyVolume ? fmtBRLCompact.format(live.avgDailyVolume) : '--';

    els.kpiVal12m.textContent = formatPct(live.change12mPct);
    els.kpiVal12m.className = `exp-kpi-val ${(live.change12mPct || 0) >= 0 ? 'positive' : 'negative'}`;
    els.kpiRange52.textContent = `52s: ${live.low52w ? fmtBRL.format(live.low52w) : '--'} – ${live.high52w ? fmtBRL.format(live.high52w) : '--'}`;

    els.chartTickerLabel.textContent = ticker;
    els.min52Badge.textContent = `Mín 52s: ${live.low52w ? fmtBRL.format(live.low52w) : '--'}`;
    els.max52Badge.textContent = `Máx 52s: ${live.high52w ? fmtBRL.format(live.high52w) : '--'}`;
    renderPriceChart(live.priceSeries || []);

    const infoRows = [
      ['Razão Social', baseMeta.fullName],
      ['CNPJ', baseMeta.cnpj],
      ['Tipo de Fundo', baseMeta.tipoFundo],
      ['Segmento', baseMeta.segmento],
      ['Público-Alvo', baseMeta.publicoAlvo],
      ['Mandato', baseMeta.mandato],
      ['Tipo de Gestão', baseMeta.gestao],
      ['Prazo de Duração', baseMeta.prazo],
      ['Taxa de Administração', baseMeta.taxaAdm],
      ['Número de Cotistas', baseMeta.cotistas ? fmtInt.format(baseMeta.cotistas) : '--'],
      ['Valor Patrimonial / Cota', baseMeta.vpa ? fmtBRL.format(baseMeta.vpa) : '--'],
      ['Patrimônio Líquido', baseMeta.patrimonioLiquido ? fmtBRLCompact.format(baseMeta.patrimonioLiquido) : '--'],
    ];
    els.infoGrid.innerHTML = infoRows
      .map(([k, v]) => `<div class="exp-info-row"><span class="exp-info-key">${k}</span><span class="exp-info-val">${v}</span></div>`)
      .join('');

    const divs = live.dividends12m || [];
    els.divTotal12m.textContent = `Total 12M: ${live.sumDividend12m ? fmtBRL.format(live.sumDividend12m) : '--'}`;
    renderDivChart(divs);

    els.divTableBody.innerHTML = [...divs]
      .reverse()
      .map((d) => {
        const dyM = live.price ? ((d.amount / live.price) * 100).toFixed(2).replace('.', ',') + '%' : '--';
        const dStr = d.date ? d.date.split('-').reverse().join('/') : (d.label || '--');
        return `<tr><td>${dStr}</td><td>${fmtBRL.format(d.amount)}</td><td class="positive">${dyM}</td></tr>`;
      })
      .join('') || '<tr><td colspan="3">Sem proventos registrados nos últimos 12M.</td></tr>';

    els.aboutTickerLabel.textContent = ticker;
    els.aboutText.textContent = baseMeta.about;
    renderChecklist(baseMeta, live);
    renderFaq(baseMeta, live);
    renderRelated(baseMeta);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Event listeners
  els.categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCategory = pill.dataset.cat;
      els.categoryPills.forEach((p) => p.classList.toggle('active', p === pill));
      els.detailSection.classList.add('hidden');
      els.catalogSection.classList.remove('hidden');
      renderCatalog();
    });
  });

  els.searchInput.addEventListener('input', () => {
    searchQuery = els.searchInput.value;
    if (els.detailSection.classList.contains('hidden')) {
      renderCatalog();
    }
  });

  els.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = els.searchInput.value.trim().toUpperCase();
    if (!raw) {
      els.detailSection.classList.add('hidden');
      els.catalogSection.classList.remove('hidden');
      renderCatalog();
      return;
    }
    const exactOrFirst = FII_CATALOG.find((f) => f.ticker === raw) || getFilteredCatalog()[0];
    if (/^[A-Z]{4}\d{2}$/.test(raw)) {
      openFiiDetail(raw);
    } else if (exactOrFirst) {
      openFiiDetail(exactOrFirst.ticker);
    } else {
      openFiiDetail(raw);
    }
  });

  els.backBtn.addEventListener('click', () => {
    els.detailSection.classList.add('hidden');
    els.catalogSection.classList.remove('hidden');
    renderCatalog();
  });

  els.btnSimulate.addEventListener('click', () => {
    if (!currentDetail) return;
    const { meta, live } = currentDetail;
    const fName = document.getElementById('fundName');
    const sPrice = document.getElementById('sharePrice');
    const dPerShare = document.getElementById('dividendPerShare');
    if (fName) fName.value = meta.ticker;
    if (sPrice && live.price) sPrice.value = live.price.toFixed(2);
    if (dPerShare && (live.lastDividend || live.avgDividend12m)) {
      dPerShare.value = (live.lastDividend || live.avgDividend12m).toFixed(2);
    }
    if (typeof window.switchMainView === 'function') window.switchMainView('simulador');
    if (fName) fName.dispatchEvent(new Event('input', { bubbles: true }));
  });

  els.btnAddCarteira.addEventListener('click', () => {
    if (!currentDetail) return;
    const { meta, live } = currentDetail;
    const cartTab = document.querySelector('.main-nav-tab[data-view="carteira"]');
    if (cartTab) cartTab.click();
    const openModalBtn = document.getElementById('btnOpenModal');
    if (openModalBtn) openModalBtn.click();
    const mTicker = document.getElementById('mTicker');
    const mPrice = document.getElementById('mPrice');
    if (mTicker) mTicker.value = meta.ticker;
    if (mPrice && live.price) mPrice.value = live.price.toFixed(2);
  });

  const themeBtn = document.getElementById('btnThemeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      if (currentDetail && !els.detailSection.classList.contains('hidden')) {
        setTimeout(() => {
          renderPriceChart(currentDetail.live.priceSeries || []);
          renderDivChart(currentDetail.live.dividends12m || []);
        }, 40);
      }
    });
  }

  window.openExplorarCategory = function (catName) {
    const target = catName || 'Todos';
    activeCategory = target;
    els.categoryPills.forEach((p) => p.classList.toggle('active', p.dataset.cat === target));
    els.detailSection.classList.add('hidden');
    els.catalogSection.classList.remove('hidden');
    if (typeof window.switchMainView === 'function') {
      window.switchMainView('explorar');
    }
    renderCatalog();
  };

  window.FII_CATALOG_DATA = FII_CATALOG;

  window.openExplorarFii = function (ticker) {
    if (typeof window.switchMainView === 'function') {
      window.switchMainView('explorar');
    } else {
      const tab = document.querySelector('.main-nav-tab[data-view="explorar"]');
      if (tab) tab.click();
    }
    openFiiDetail(ticker);
  };

  window.addEventListener('rendup:b3catalog', () => {
    renderCatalog();
  });

  renderCatalog();
  enrichPopularPrices();
})();
