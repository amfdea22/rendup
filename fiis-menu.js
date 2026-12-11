(() => {
  const btnFiis = document.getElementById('btnFiisMega');
  const fiisMenu = document.getElementById('fiisMegaMenu');
  const btnExplorar = document.getElementById('btnExplorarMega');
  const explorarMenu = document.getElementById('explorarMegaMenu');
  const colBuscados = document.getElementById('fiisColBuscados');
  const colSegmentos = document.getElementById('fiisColSegmentos');
  const colFerramentas = document.getElementById('fiisColFerramentas');
  const hubRoot = document.getElementById('hubToolRoot');
  if (!btnFiis || !fiisMenu || !colBuscados || !colSegmentos || !colFerramentas || !hubRoot) return;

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

  const liveCache = new Map();
  let activeSideCat = 'Fundos Imobiliários';
  let activeCompState = null;

  const BUILDING_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01"/></svg>`;
  const ARROW_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

  const SIDEBAR_DATA = {
    'Fundos Imobiliários': {
      titleBuscados: 'Mais buscados',
      items: [
        { label: 'KNCR11', sym: 'KNCR11', price: 101.93, chg: -2.69, kind: 'fii' },
        { label: 'GARE11', sym: 'GARE11', price: 7.83, chg: -1.32, kind: 'fii' },
        { label: 'HGLG11', sym: 'HGLG11', price: 140.45, chg: -0.93, kind: 'fii' },
        { label: 'BTLG11', sym: 'BTLG11', price: 95.90, chg: -0.32, kind: 'fii' },
        { label: 'KNIP11', sym: 'KNIP11', price: 86.20, chg: 0.40, kind: 'fii' },
        { label: 'XPML11', sym: 'XPML11', price: 86.50, chg: -1.21, kind: 'fii' },
        { label: 'VISC11', sym: 'VISC11', price: 96.82, chg: 0.41, kind: 'fii' },
        { label: 'MXRF11', sym: 'MXRF11', price: 8.50, chg: 0.24, kind: 'fii' },
        { label: 'TRXF11', sym: 'TRXF11', price: 98.10, chg: -0.55, kind: 'fii' },
        { label: 'XPLG11', sym: 'XPLG11', price: 87.76, chg: -0.49, kind: 'fii' },
      ],
      verTodosItems: 'view:explorar',
      segTitle: 'Tipo/Segmento',
      segs: [
        { label: 'Tijolo', act: 'fii-cat:Tijolo' },
        { label: 'Papel', act: 'fii-cat:Papel (CRI)' },
        { label: 'Logístico', act: 'fii-cat:Logística' },
        { label: 'Híbrido', act: 'fii-cat:Híbrido / Renda Urbana' },
      ],
      verTodosSegs: 'fii-cat:Todos',
      rankTitle: 'Rankings de FIIs',
      ranks: [
        { label: 'Maiores Dividendos', act: 'fiis-tool:fii-rankings-dy' },
        { label: 'Mais Buscados', act: 'fiis-tool:fii-rankings-pop' },
        { label: 'Maior Valor Patrimonial', act: 'fiis-tool:fii-rankings-vp' },
        { label: 'Maiores Liquidez', act: 'fiis-tool:fii-rankings-liq' },
      ],
      verTodosRanks: 'fiis-tool:fii-rankings-dy',
    },
    'Ideias': {
      titleBuscados: 'Ideias em Destaque',
      items: [
        { label: 'GARE11', sym: 'GARE11', price: 7.83, chg: 0.85, kind: 'fii' },
        { label: 'HGLG11', sym: 'HGLG11', price: 140.45, chg: 0.42, kind: 'fii' },
        { label: 'BBAS3', sym: 'BBAS3', price: 27.40, chg: 1.15, kind: 'dir:Ações' },
        { label: 'TAEE11', sym: 'TAEE11', price: 33.90, chg: 0.60, kind: 'dir:Ações' },
      ],
      verTodosItems: 'tool:carteiras-recomendadas',
      segTitle: 'Estratégias',
      segs: [
        { label: 'Renda Mensal com FIIs', act: 'tool:carteiras-recomendadas' },
        { label: 'Carteira dos Gurus', act: 'tool:carteira-gurus' },
        { label: 'Fórmula de Graham', act: 'tool:graham' },
        { label: 'Método Bazin (6% DY)', act: 'tool:bazin' },
      ],
      verTodosSegs: 'tool:carteira-gurus',
      rankTitle: 'Análise & IA',
      ranks: [
        { label: 'Assistente (Chat IA)', act: 'tool:chat-ia' },
        { label: 'Meu Preço-Alvo', act: 'tool:preco-alvo' },
        { label: 'Comunidade RendUP', act: 'tool:comunidade' },
        { label: 'Simulador Renda Passiva', act: 'view:simulador' },
      ],
      verTodosRanks: 'tool:chat-ia',
    },
    'Ações': {
      titleBuscados: 'Mais buscadas na B3',
      items: [
        { label: 'BBAS3', sym: 'BBAS3', price: 27.40, chg: 0.90, kind: 'dir:Ações' },
        { label: 'PETR4', sym: 'PETR4', price: 37.80, chg: 1.40, kind: 'dir:Ações' },
        { label: 'VALE3', sym: 'VALE3', price: 54.60, chg: -0.45, kind: 'dir:Ações' },
        { label: 'ITSA4', sym: 'ITSA4', price: 9.85, chg: 0.62, kind: 'dir:Ações' },
        { label: 'TAEE11', sym: 'TAEE11', price: 33.90, chg: 0.35, kind: 'dir:Ações' },
        { label: 'WEGE3', sym: 'WEGE3', price: 48.20, chg: 1.10, kind: 'dir:Ações' },
      ],
      verTodosItems: 'fiis-dir:Ações',
      segTitle: 'Setores B3',
      segs: [
        { label: 'Bancos & Basileia', act: 'tool:basileia' },
        { label: 'Energia & Saneamento', act: 'fiis-dir:Ações' },
        { label: 'Small Caps', act: 'tool:small-caps' },
        { label: 'Buy & Hold', act: 'tool:buy-and-hold' },
      ],
      verTodosSegs: 'fiis-dir:Ações',
      rankTitle: 'Rankings de Ações',
      ranks: [
        { label: 'Maior Dividend Yield', act: 'tool:maior-dy' },
        { label: 'Ranking de Graham', act: 'tool:graham' },
        { label: 'Ranking de Bazin', act: 'tool:bazin' },
        { label: 'Nunca Tiveram Prejuízo', act: 'tool:nunca-prejuizo' },
      ],
      verTodosRanks: 'tool:listas-todas',
    },
    'Stocks': {
      titleBuscados: 'Stocks Americanas',
      items: [
        { label: 'AAPL', sym: 'AAPL', price: 229.40, chg: 0.72, kind: 'dir:Stocks', usd: true },
        { label: 'MSFT', sym: 'MSFT', price: 424.80, chg: 0.54, kind: 'dir:Stocks', usd: true },
        { label: 'NVDA', sym: 'NVDA', price: 138.20, chg: 1.85, kind: 'dir:Stocks', usd: true },
        { label: 'O (Realty Inc.)', sym: 'O', price: 56.90, chg: 0.31, kind: 'dir:Stocks', usd: true },
        { label: 'KO (Coca-Cola)', sym: 'KO', price: 63.10, chg: 0.18, kind: 'dir:Stocks', usd: true },
      ],
      verTodosItems: 'fiis-dir:Stocks',
      segTitle: 'Mercado EUA',
      segs: [
        { label: 'Big Techs (S&P 500)', act: 'fiis-dir:Stocks' },
        { label: 'REITs de Dividendos', act: 'fiis-dir:Stocks' },
        { label: 'P/L do S&P 500', act: 'tool:pl-sp' },
        { label: 'Dólar Hoje', act: 'tool:dolar' },
      ],
      verTodosSegs: 'fiis-dir:Stocks',
      rankTitle: 'Comparativos',
      ranks: [
        { label: 'S&P 500 Histórico', act: 'tool:pl-sp' },
        { label: 'Câmbio USD/BRL', act: 'tool:dolar' },
      ],
      verTodosRanks: 'tool:pl-sp',
    },
    'ETFs': {
      titleBuscados: 'ETFs Negociados',
      items: [
        { label: 'IVVB11', sym: 'IVVB11', price: 372.50, chg: 0.65, kind: 'dir:ETFs' },
        { label: 'BOVA11', sym: 'BOVA11', price: 126.40, chg: 0.42, kind: 'dir:ETFs' },
        { label: 'SMAL11', sym: 'SMAL11', price: 96.80, chg: -0.35, kind: 'dir:ETFs' },
        { label: 'DIVO11', sym: 'DIVO11', price: 94.20, chg: 0.50, kind: 'dir:ETFs' },
        { label: 'IFIX11', sym: 'XFIX11', price: 11.40, chg: 0.15, kind: 'dir:ETFs' },
      ],
      verTodosItems: 'fiis-dir:ETFs',
      segTitle: 'Categorias de ETFs',
      segs: [
        { label: 'ETFs de Renda Variável BR', act: 'fiis-dir:ETFs' },
        { label: 'ETFs Internacionais (S&P)', act: 'fiis-dir:ETFs' },
        { label: 'ETFs de Dividendos', act: 'fiis-dir:ETFs' },
      ],
      verTodosSegs: 'fiis-dir:ETFs',
      rankTitle: 'Ferramentas',
      ranks: [
        { label: 'IBOV Hoje', act: 'tool:ibov' },
        { label: 'S&P 500 Hoje', act: 'tool:pl-sp' },
      ],
      verTodosRanks: 'fiis-dir:ETFs',
    },
    'BDRs': {
      titleBuscados: 'BDRs Mais Negociados',
      items: [
        { label: 'AAPL34', sym: 'AAPL34', price: 66.40, chg: 0.80, kind: 'dir:BDRs' },
        { label: 'MSFT34', sym: 'MSFT34', price: 102.30, chg: 0.55, kind: 'dir:BDRs' },
        { label: 'NVDC34', sym: 'NVDC34', price: 24.90, chg: 1.95, kind: 'dir:BDRs' },
        { label: 'GOGL34', sym: 'GOGL34', price: 88.10, chg: 0.45, kind: 'dir:BDRs' },
        { label: 'AMZO34', sym: 'AMZO34', price: 61.20, chg: 0.65, kind: 'dir:BDRs' },
      ],
      verTodosItems: 'fiis-dir:BDRs',
      segTitle: 'Investimento Global B3',
      segs: [
        { label: 'Tecnologia & IA', act: 'fiis-dir:BDRs' },
        { label: 'Empresas de Dividendos', act: 'fiis-dir:BDRs' },
        { label: 'Cotação do Dólar', act: 'tool:dolar' },
      ],
      verTodosSegs: 'fiis-dir:BDRs',
      rankTitle: 'Análise',
      ranks: [
        { label: 'P/L do S&P 500', act: 'tool:pl-sp' },
        { label: 'Dólar Hoje', act: 'tool:dolar' },
      ],
      verTodosRanks: 'fiis-dir:BDRs',
    },
    'Criptomoedas': {
      titleBuscados: 'Criptoativos em BRL/USD',
      items: [
        { label: 'Bitcoin (BTC)', sym: 'BTC-USD', price: 96500, chg: 1.45, kind: 'dir:Criptomoedas', usd: true },
        { label: 'Ethereum (ETH)', sym: 'ETH-USD', price: 3420, chg: 0.92, kind: 'dir:Criptomoedas', usd: true },
        { label: 'Solana (SOL)', sym: 'SOL-USD', price: 185, chg: 2.10, kind: 'dir:Criptomoedas', usd: true },
        { label: 'HASH11 (ETF B3)', sym: 'HASH11', price: 68.40, chg: 1.12, kind: 'dir:Criptomoedas' },
      ],
      verTodosItems: 'fiis-dir:Criptomoedas',
      segTitle: 'Exposição Cripto',
      segs: [
        { label: 'Principais Criptomoedas', act: 'fiis-dir:Criptomoedas' },
        { label: 'ETFs de Cripto na B3', act: 'fiis-dir:Criptomoedas' },
      ],
      verTodosSegs: 'fiis-dir:Criptomoedas',
      rankTitle: 'Câmbio',
      ranks: [
        { label: 'Dólar Hoje', act: 'tool:dolar' },
        { label: 'Ouro Hoje', act: 'tool:ouro' },
      ],
      verTodosRanks: 'tool:dolar',
    },
    'Índices': {
      titleBuscados: 'Índices & Taxas',
      items: [
        { label: 'Ibovespa (^BVSP)', sym: '^BVSP', price: 128500, chg: 0.65, kind: 'tool:ibov', dec: 0 },
        { label: 'S&P 500 (^GSPC)', sym: '^GSPC', price: 6040, chg: 0.42, kind: 'tool:pl-sp' },
        { label: 'Dólar (USD/BRL)', sym: 'USDBRL=X', price: 5.78, chg: -0.35, kind: 'tool:dolar' },
        { label: 'Euro (EUR/BRL)', sym: 'EURBRL=X', price: 6.12, chg: -0.22, kind: 'tool:euro-hoje' },
      ],
      verTodosItems: 'tool:ibov',
      segTitle: 'Indicadores B3 & BCB',
      segs: [
        { label: 'IBOV Hoje', act: 'tool:ibov' },
        { label: 'CDI Hoje', act: 'tool:cdi' },
        { label: 'IPCA Acumulado 12M', act: 'tool:ipca' },
        { label: 'P/L Ibovespa', act: 'tool:pl-ibov' },
      ],
      verTodosSegs: 'tool:cdi',
      rankTitle: 'Exterior',
      ranks: [
        { label: 'P/L do S&P', act: 'tool:pl-sp' },
        { label: 'Maiores Altas B3', act: 'tool:maiores-altas' },
      ],
      verTodosRanks: 'tool:maiores-altas',
    },
    'Commodities': {
      titleBuscados: 'Commodities & Câmbio',
      items: [
        { label: 'Ouro (GC=F)', sym: 'GC=F', price: 2680, chg: 0.54, kind: 'tool:ouro', usd: true },
        { label: 'Petróleo Brent (BZ=F)', sym: 'BZ=F', price: 73.20, chg: 0.85, kind: 'dir:Commodities', usd: true },
        { label: 'Prata (SI=F)', sym: 'SI=F', price: 31.40, chg: 0.40, kind: 'dir:Commodities', usd: true },
      ],
      verTodosItems: 'tool:ouro',
      segTitle: 'Metais & Energia',
      segs: [
        { label: 'Ouro Hoje (BRL/g)', act: 'tool:ouro' },
        { label: 'Dólar Hoje', act: 'tool:dolar' },
        { label: 'Euro Hoje', act: 'tool:euro-hoje' },
      ],
      verTodosSegs: 'fiis-dir:Commodities',
      rankTitle: 'Empresas Ligadas',
      ranks: [
        { label: 'PETR4 & VALE3', act: 'fiis-dir:Ações' },
        { label: 'Maior Valor de Mercado', act: 'tool:valor-mercado' },
      ],
      verTodosRanks: 'tool:valor-mercado',
    },
    'Renda Fixa': {
      titleBuscados: 'Referências de Renda Fixa',
      items: [
        { label: 'CDI Anual', sym: null, price: 14.15, chg: 0, pct: true, kind: 'tool:cdi' },
        { label: 'Selic Meta', sym: null, price: 14.25, chg: 0, pct: true, kind: 'tool:cdi' },
        { label: 'IPCA 12M', sym: null, price: 4.83, chg: 0, pct: true, kind: 'tool:ipca' },
      ],
      verTodosItems: 'tool:cdi',
      segTitle: 'Simuladores',
      segs: [
        { label: 'Simulador CDI vs FII', act: 'tool:cdi' },
        { label: 'Reserva de Emergência', act: 'tool:calc-reserva' },
        { label: 'Juro Real (IPCA)', act: 'tool:ipca' },
      ],
      verTodosSegs: 'tool:calc-reserva',
      rankTitle: 'Calculadoras',
      ranks: [
        { label: 'Calculadora do 1 Milhão', act: 'tool:calc-1m' },
        { label: 'Calculadora do IRPF', act: 'tool:calc-irpf' },
      ],
      verTodosRanks: 'tool:calc-todas',
    },
    'Tesouro Direto': {
      titleBuscados: 'Títulos Públicos',
      items: [
        { label: 'Tesouro Selic', sym: null, price: 14.25, chg: 0, pct: true, kind: 'dir:Tesouro Direto' },
        { label: 'Tesouro IPCA+', sym: null, price: 6.95, chg: 0, pct: true, kind: 'dir:Tesouro Direto' },
        { label: 'Tesouro Prefixado', sym: null, price: 14.60, chg: 0, pct: true, kind: 'dir:Tesouro Direto' },
      ],
      verTodosItems: 'fiis-dir:Tesouro Direto',
      segTitle: 'Tipos de Títulos',
      segs: [
        { label: 'Pós-fixado (Selic)', act: 'fiis-dir:Tesouro Direto' },
        { label: 'Inflação (IPCA+)', act: 'fiis-dir:Tesouro Direto' },
        { label: 'Prefixado', act: 'fiis-dir:Tesouro Direto' },
      ],
      verTodosSegs: 'fiis-dir:Tesouro Direto',
      rankTitle: 'Ferramentas',
      ranks: [
        { label: 'Minha Carteira', act: 'view:carteira' },
        { label: 'Reserva de Emergência', act: 'tool:calc-reserva' },
      ],
      verTodosRanks: 'view:carteira',
    },
    'Mais': {
      titleBuscados: 'Recursos da Plataforma',
      items: [
        { label: 'Simulador FIIs', sym: 'GARE11', price: 7.83, chg: 0, kind: 'view:simulador' },
        { label: 'Minha Carteira SQLite', sym: 'MXRF11', price: 8.50, chg: 0, kind: 'view:carteira' },
        { label: 'IRPF Automático', sym: null, price: 0, chg: 0, kind: 'tool:irpf-auto', textVal: 'SQLite' },
      ],
      verTodosItems: 'tool:calc-todas',
      segTitle: 'Calculadoras & Listas',
      segs: [
        { label: 'Todas as Calculadoras', act: 'tool:calc-todas' },
        { label: 'Todas as Top Listas', act: 'tool:listas-todas' },
        { label: 'Comunidade RendUP', act: 'tool:comunidade' },
        { label: 'Minhas Conquistas', act: 'tool:conquistas' },
      ],
      verTodosSegs: 'tool:listas-todas',
      rankTitle: 'Conta & Ativos',
      ranks: [
        { label: 'Meus Favoritos', act: 'tool:favoritos' },
        { label: 'Área PRO', act: 'tool:area-pro' },
      ],
      verTodosRanks: 'tool:favoritos',
    },
  };

  function closeFiisMenu() {
    fiisMenu.classList.add('hidden');
    btnFiis.setAttribute('aria-expanded', 'false');
  }

  function toggleFiisMenu(forceState) {
    const open = forceState !== undefined ? forceState : fiisMenu.classList.contains('hidden');
    if (open && explorarMenu) {
      explorarMenu.classList.add('hidden');
      if (btnExplorar) btnExplorar.setAttribute('aria-expanded', 'false');
    }
    fiisMenu.classList.toggle('hidden', !open);
    btnFiis.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) renderFiisMenuColumns(activeSideCat);
  }

  btnFiis.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFiisMenu();
  });

  if (btnExplorar) {
    btnExplorar.addEventListener('click', () => closeFiisMenu());
  }

  document.addEventListener('click', (e) => {
    if (!fiisMenu.classList.contains('hidden') && !fiisMenu.contains(e.target) && e.target !== btnFiis) {
      closeFiisMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeFiisMenu();
  });

  async function fetchMarket(symbol) {
    const k = String(symbol || '').toUpperCase();
    if (liveCache.has(k)) return liveCache.get(k);
    const res = await fetch(`/api/market?symbol=${encodeURIComponent(k)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao buscar');
    liveCache.set(k, data);
    return data;
  }

  async function hydrateList(items) {
    const syms = items.filter((it) => it.sym && !liveCache.has(it.sym));
    for (let i = 0; i < syms.length; i += 4) {
      await Promise.all(
        syms.slice(i, i + 4).map(async (it) => {
          try {
            const d = await fetchMarket(it.sym);
            if (d && d.price !== undefined) {
              it.price = d.price;
              if (typeof d.changePct === 'number') it.chg = d.changePct;
            }
          } catch (_) {}
        })
      );
      if (!fiisMenu.classList.contains('hidden')) paintBuscadosRows(activeSideCat);
    }
  }

  function formatMenuPrice(it) {
    if (it.textVal) return it.textVal;
    if (it.pct) return `${fmtNum(it.price, 2)}% a.a.`;
    if (it.usd) return `US$ ${fmtNum(it.price, it.price > 100 ? 0 : 2)}`;
    if (it.dec === 0) return `${fmtNum(it.price, 0)} pts`;
    return fmtBRL.format(it.price);
  }

  function paintBuscadosRows(catName) {
    const cfg = SIDEBAR_DATA[catName] || SIDEBAR_DATA['Fundos Imobiliários'];
    const listEl = colBuscados.querySelector('.fiis-buscados-list');
    if (!listEl) return;
    listEl.innerHTML = cfg.items.map((it) => {
      const chg = Number(it.chg || 0);
      const pos = chg >= 0;
      const pill = it.textVal || it.pct ? '' : `<span class="fiis-var-pill ${pos ? 'pos' : 'neg'}">${fmtPct(chg)} ${pos ? '▲' : '▼'}</span>`;
      const act = it.kind === 'fii' ? `fii-detail:${it.sym}` : it.kind.startsWith('dir:') ? `fiis-dir:${it.kind.slice(4)}` : it.kind;
      return `
        <button type="button" class="fiis-buscado-row" data-fii-act="${act}">
          <span class="fiis-buscado-icon">${BUILDING_SVG}</span>
          <span class="fiis-buscado-tk">${it.label}</span>
          <span class="fiis-buscado-price">${formatMenuPrice(it)}</span>
          ${pill}
        </button>
      `;
    }).join('');
  }

  function renderFiisMenuColumns(catName) {
    activeSideCat = catName;
    const cfg = SIDEBAR_DATA[catName] || SIDEBAR_DATA['Fundos Imobiliários'];

    fiisMenu.querySelectorAll('.fiis-side-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.fiisCat === catName);
    });

    colBuscados.innerHTML = `
      <h3 class="fiis-col-title">${cfg.titleBuscados}</h3>
      <div class="fiis-buscados-list"></div>
      <button type="button" class="fiis-outline-btn" data-fii-act="${cfg.verTodosItems}">Ver todos</button>
    `;
    paintBuscadosRows(catName);
    hydrateList(cfg.items);

    colSegmentos.innerHTML = `
      <div>
        <h3 class="fiis-col-title">${cfg.segTitle}</h3>
        <div class="fiis-arrow-list">
          ${cfg.segs.map((s) => `<button type="button" class="fiis-arrow-item" data-fii-act="${s.act}">${ARROW_SVG}<span>${s.label}</span></button>`).join('')}
        </div>
        <button type="button" class="fiis-outline-btn" data-fii-act="${cfg.verTodosSegs}">Ver todos</button>
      </div>
      <div style="margin-top:20px;">
        <h3 class="fiis-col-title">${cfg.rankTitle}</h3>
        <div class="fiis-arrow-list">
          ${cfg.ranks.map((r) => `<button type="button" class="fiis-arrow-item" data-fii-act="${r.act}">${ARROW_SVG}<span>${r.label}</span></button>`).join('')}
        </div>
        <button type="button" class="fiis-outline-btn" data-fii-act="${cfg.verTodosRanks}">Ver todos</button>
      </div>
    `;

    colFerramentas.innerHTML = `
      <h3 class="fiis-col-title">Ferramentas</h3>
      <div class="mega-group">
        <button type="button" class="mega-item" data-fii-act="view:carteira">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/></svg>
          <span>Gerenciador de Carteira</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="fiis-tool:fii-rankings-dy">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="15" r="5"/><path d="M9 10.5 7 3h10l-2 7.5"/></svg>
          <span>Rankings</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="tool:preco-alvo">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>
          <span>Meu Preço-Alvo</span>
          <span class="mega-badge-new">Novo</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="tool:rastreador">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <span>Rastreador de Ativos</span>
          <span class="mega-badge-new">Novo</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="tool:agenda-dividendos">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <span>Agenda de Dividendos</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="view:radar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l5-5"/></svg>
          <span>Radar de Dividendos Inteligentes</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="fiis-tool:comparador-fiis">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
          <span>Comparador de FIIs</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="tool:comunicados">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          <span>Fatos Relevantes e Comunicados</span>
        </button>
      </div>
    `;
  }

  // ==================== RANKINGS DE FIIs ====================
  async function renderFiiRankings(sub = 'fii-rankings-dy') {
    window._activeMenuOwner = 'fiis';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');

    const catalog = (window.FII_CATALOG_DATA || []).map((f) => ({ ...f }));
    const tabs = [
      ['fii-rankings-dy', 'Maiores Dividendos'],
      ['fii-rankings-pop', 'Mais Buscados'],
      ['fii-rankings-vp', 'Maior Valor Patrimonial'],
      ['fii-rankings-liq', 'Maiores Liquidez'],
    ];

    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">FIIs • Rankings</span>
            <h1>Rankings de Fundos Imobiliários</h1>
            <p>Classificação atualizada com cotações, dividend yields, P/VP e liquidez da B3.</p>
          </div>
          <div class="hub-head-actions">
            <button type="button" class="btn-secondary btn-sm" id="rkBtnComp">Comparador de FIIs</button>
            <button type="button" class="btn-primary btn-sm" id="rkBtnCat">Catálogo de FIIs</button>
          </div>
        </div>
      </div>
      <div class="hub-pill-bar">
        ${tabs.map(([k, lbl]) => `<button type="button" class="hub-pill ${k === sub ? 'active' : ''}" data-rk-tab="${k}">${lbl}</button>`).join('')}
      </div>
      <div class="card">
        <div class="table-scroll">
          <table>
            <thead><tr><th>#</th><th>Ticker</th><th>Fundo</th><th>Segmento</th><th>Cotação</th><th>DY (12M)</th><th>P/VP</th><th>Patrimônio Líq.</th><th>Liquidez Diária</th><th>Ações</th></tr></thead>
            <tbody id="fiiRankBody"></tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('rkBtnComp').addEventListener('click', () => renderComparadorFiis());
    document.getElementById('rkBtnCat').addEventListener('click', () => window.openExplorarCategory?.('Todos'));
    hubRoot.querySelectorAll('[data-rk-tab]').forEach((b) => b.addEventListener('click', () => renderFiiRankings(b.dataset.rkTab)));

    const draw = () => {
      const enriched = catalog.map((f) => {
        const live = liveCache.get(f.ticker);
        const price = live?.price ?? null;
        const dy = live?.dy12m ?? 0;
        const pvp = price && f.vpa ? price / f.vpa : null;
        const liq = live?.avgDailyVolume ?? (f.cotistas ? f.cotistas * 18 : 0);
        return { ...f, price, dy, pvp, liq };
      });

      if (sub === 'fii-rankings-dy') enriched.sort((a, b) => b.dy - a.dy);
      else if (sub === 'fii-rankings-pop') enriched.sort((a, b) => (b.cotistas || 0) - (a.cotistas || 0));
      else if (sub === 'fii-rankings-vp') enriched.sort((a, b) => (b.patrimonioLiquido || 0) - (a.patrimonioLiquido || 0));
      else enriched.sort((a, b) => b.liq - a.liq);

      document.getElementById('fiiRankBody').innerHTML = enriched.map((f, idx) => `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td><strong>${f.ticker}</strong></td>
          <td>${f.fullName}</td>
          <td>${f.category}</td>
          <td>${f.price ? fmtBRL.format(f.price) : '--'}</td>
          <td class="positive"><strong>${f.dy ? fmtPct(f.dy) : '--'}</strong></td>
          <td>${f.pvp ? fmtNum(f.pvp, 2) : '--'}</td>
          <td>${f.patrimonioLiquido ? fmtBRLCompact.format(f.patrimonioLiquido) : '--'}</td>
          <td>${f.liq ? fmtBRLCompact.format(f.liq) : '--'}</td>
          <td><button type="button" class="btn-primary btn-sm" data-rk-open="${f.ticker}">Ver Ficha</button></td>
        </tr>
      `).join('');
      hubRoot.querySelectorAll('[data-rk-open]').forEach((b) => b.addEventListener('click', () => window.openExplorarFii?.(b.dataset.rkOpen)));
    };

    draw();
    for (let i = 0; i < catalog.length; i += 4) {
      await Promise.all(catalog.slice(i, i + 4).map((f) => fetch(`/api/fii?ticker=${encodeURIComponent(f.ticker)}`).then((r) => (r.ok ? r.json() : null)).then((d) => d && liveCache.set(f.ticker, d)).catch(() => {})));
      if (document.getElementById('fiiRankBody')) draw();
    }
  }

  // ==================== COMPARADOR DE FIIs ====================
  async function renderComparadorFiis(selectedTickers = ['GARE11', 'HGLG11', 'MXRF11']) {
    window._activeMenuOwner = 'fiis';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');

    const catalog = window.FII_CATALOG_DATA || [];
    const colors = ['#4169e1', '#22c55e', '#facc15', '#f43f5e'];
    const current = selectedTickers.slice(0, 4);
    activeCompState = current;

    const opts = catalog.map((f) => f.ticker);
    const makeSelect = (idx, val) => `
      <div class="hub-field">
        <label for="cmpSel${idx}">FII ${idx + 1}</label>
        <select id="cmpSel${idx}" class="hub-select">
          ${idx >= 2 ? '<option value="">-- Opcional --</option>' : ''}
          ${opts.map((t) => `<option value="${t}" ${t === val ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      </div>
    `;

    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">FIIs • Ferramentas</span>
            <h1>Comparador de FIIs B3</h1>
            <p>Compare múltiplos, dividendos, P/VP, liquidez e performance em 12 meses lado a lado.</p>
          </div>
          <div class="hub-head-actions">
            <button type="button" class="btn-secondary btn-sm" id="cmpBtnRank">Rankings de FIIs</button>
          </div>
        </div>
      </div>
      <div class="card" style="margin-bottom:16px;">
        <div class="fiis-comp-picker">
          ${[0, 1, 2, 3].map((i) => makeSelect(i, current[i] || '')).join('')}
          <button type="button" id="cmpBtnRun" class="btn-primary">Comparar Agora</button>
        </div>
        <div id="cmpStatus" style="font-size:0.82rem;color:var(--text-muted);">Carregando dados ao vivo...</div>
      </div>
      <div class="card" style="margin-bottom:16px;">
        <h3 style="margin-top:0;">Tabela Comparativa (Melhor Indicador Destacado em Verde)</h3>
        <div class="table-scroll"><table id="cmpTable"></table></div>
      </div>
      <div class="card">
        <div class="exp-section-head">
          <h3 style="margin:0;">Desempenho Normalizado (12 Meses, Base 100%)</h3>
          <div id="cmpLegend" style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem;"></div>
        </div>
        <svg id="cmpSvg" viewBox="0 0 760 250" style="width:100%;height:auto;"></svg>
      </div>
    `;

    document.getElementById('cmpBtnRank').addEventListener('click', () => renderFiiRankings('fii-rankings-dy'));
    document.getElementById('cmpBtnRun').addEventListener('click', () => {
      const picked = [0, 1, 2, 3].map((i) => document.getElementById(`cmpSel${i}`).value).filter(Boolean);
      const unique = [...new Set(picked)];
      if (unique.length >= 2) renderComparadorFiis(unique);
    });

    const dataList = await Promise.all(current.map(async (tk) => {
      const live = await fetch(`/api/fii?ticker=${encodeURIComponent(tk)}`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      const meta = catalog.find((f) => f.ticker === tk) || { ticker: tk, fullName: tk, category: 'FII', vpa: null, cotistas: null, patrimonioLiquido: null, taxaAdm: '--' };
      const pvp = live?.price && meta.vpa ? live.price / meta.vpa : null;
      return { tk, live, meta, pvp };
    }));

    const statusEl = document.getElementById('cmpStatus');
    if (statusEl) statusEl.textContent = `Comparando ${dataList.map((d) => d.tk).join(' vs ')} com dados em tempo real da B3.`;

    const metrics = [
      { label: 'Segmento', val: (d) => d.meta.category, raw: () => null },
      { label: 'Cotação Atual', val: (d) => (d.live?.price ? fmtBRL.format(d.live.price) : '--'), raw: (d) => d.live?.price, best: 'min' },
      { label: 'DY (12M)', val: (d) => (d.live?.dy12m ? fmtPct(d.live.dy12m) : '--'), raw: (d) => d.live?.dy12m, best: 'max' },
      { label: 'Último Dividendo', val: (d) => (d.live?.lastDividend ? fmtBRL.format(d.live.lastDividend) : '--'), raw: (d) => d.live?.lastDividend, best: 'max' },
      { label: 'P/VP', val: (d) => (d.pvp ? fmtNum(d.pvp, 2) : '--'), raw: (d) => d.pvp, best: 'min' },
      { label: 'Liquidez Diária', val: (d) => (d.live?.avgDailyVolume ? fmtBRLCompact.format(d.live.avgDailyVolume) : '--'), raw: (d) => d.live?.avgDailyVolume, best: 'max' },
      { label: 'Valorização (12M)', val: (d) => fmtPct(d.live?.change12mPct, true), raw: (d) => d.live?.change12mPct, best: 'max' },
      { label: 'Patrimônio Líquido', val: (d) => (d.meta.patrimonioLiquido ? fmtBRLCompact.format(d.meta.patrimonioLiquido) : '--'), raw: (d) => d.meta.patrimonioLiquido, best: 'max' },
      { label: 'Cotistas', val: (d) => (d.meta.cotistas ? d.meta.cotistas.toLocaleString('pt-BR') : '--'), raw: (d) => d.meta.cotistas, best: 'max' },
      { label: 'Taxa de Administração', val: (d) => d.meta.taxaAdm || '--', raw: () => null },
    ];

    const tbl = document.getElementById('cmpTable');
    if (tbl) {
      tbl.innerHTML = `
        <thead><tr><th>Indicador</th>${dataList.map((d) => `<th>${d.tk}</th>`).join('')}</tr></thead>
        <tbody>
          ${metrics.map((m) => {
            const vals = dataList.map((d) => m.raw(d)).filter((v) => typeof v === 'number' && !Number.isNaN(v));
            const target = vals.length && m.best ? (m.best === 'max' ? Math.max(...vals) : Math.min(...vals)) : null;
            return `<tr><td><strong>${m.label}</strong></td>${dataList.map((d) => {
              const r = m.raw(d);
              const win = target !== null && r === target;
              return `<td class="${win ? 'fiis-comp-winner' : ''}">${m.val(d)}</td>`;
            }).join('')}</tr>`;
          }).join('')}
        </tbody>
      `;
    }

    drawCompChart(dataList, colors);
  }

  function drawCompChart(dataList, colors) {
    const svg = document.getElementById('cmpSvg');
    const leg = document.getElementById('cmpLegend');
    if (!svg || !leg) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const grid = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)';
    const axis = isLight ? '#0b1d45' : '#e2e8f0';

    const normSeries = dataList.map((d, idx) => {
      const pts = d.live?.priceSeries || [];
      if (!pts.length) return { tk: d.tk, color: colors[idx], pts: [] };
      const base = pts[0].close || 1;
      return { tk: d.tk, color: colors[idx], pts: pts.map((p) => ({ date: p.date, v: ((p.close - base) / base) * 100 })) };
    });

    leg.innerHTML = normSeries.map((s) => `<span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;"><i style="width:12px;height:12px;border-radius:3px;background:${s.color};display:inline-block;"></i>${s.tk}</span>`).join('');

    const allV = normSeries.flatMap((s) => s.pts.map((p) => p.v));
    if (!allV.length) {
      svg.innerHTML = `<text x="380" y="125" text-anchor="middle" fill="${axis}" font-size="13">Série histórica indisponível.</text>`;
      return;
    }
    const W = 760, H = 250, pad = { top: 20, right: 20, bottom: 32, left: 60 };
    const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
    const minV = Math.min(...allV, 0) - 2, maxV = Math.max(...allV, 5) + 2;
    const yFor = (v) => pad.top + plotH - ((v - minV) / Math.max(1, maxV - minV)) * plotH;

    let out = '';
    for (let i = 0; i <= 4; i++) {
      const val = minV + ((maxV - minV) / 4) * i;
      const y = yFor(val);
      out += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="${grid}"/>`;
      out += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="${axis}" font-size="11" font-family="Montserrat, sans-serif">${fmtNum(val, 1)}%</text>`;
    }
    normSeries.forEach((s) => {
      if (s.pts.length < 2) return;
      const dStr = s.pts.map((p, i) => `${(pad.left + (i / (s.pts.length - 1)) * plotW).toFixed(1)},${yFor(p.v).toFixed(1)}`).join(' ');
      out += `<polyline points="${dStr}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linejoin="round"/>`;
    });
    svg.innerHTML = out;
  }

  // ==================== DIRETÓRIO DE OUTRAS CLASSES DE ATIVOS ====================
  async function renderAssetDirectory(catName) {
    window._activeMenuOwner = 'fiis';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const cfg = SIDEBAR_DATA[catName] || SIDEBAR_DATA['Ações'];

    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Ativos • ${catName}</span>
            <h1>${cfg.titleBuscados}</h1>
            <p>Cotações em tempo real, variação diária e histórico de 12 meses integrado ao RendUP.</p>
          </div>
          <div class="hub-head-actions">
            <button type="button" class="btn-secondary btn-sm" id="dirBackFiis">Explorar FIIs</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="table-scroll">
          <table>
            <thead><tr><th>Ativo</th><th>Cotação / Taxa</th><th>Var. Dia</th><th>Ação</th></tr></thead>
            <tbody id="dirBody"></tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('dirBackFiis').addEventListener('click', () => window.openExplorarCategory?.('Todos'));

    const draw = () => {
      document.getElementById('dirBody').innerHTML = cfg.items.map((it) => {
        const chg = Number(it.chg || 0);
        return `
          <tr>
            <td><strong>${it.label}</strong></td>
            <td><strong>${formatMenuPrice(it)}</strong></td>
            <td class="${chg >= 0 ? 'positive' : 'negative'}">${it.pct || it.textVal ? '--' : fmtPct(chg, true)}</td>
            <td>${it.kind.startsWith('tool:') ? `<button type="button" class="btn-primary btn-sm" data-dir-tool="${it.kind.slice(5)}">Abrir Ferramenta</button>` : `<button type="button" class="btn-primary btn-sm" data-dir-sim="${it.sym || it.label}">Favoritar</button>`}</td>
          </tr>
        `;
      }).join('');
      hubRoot.querySelectorAll('[data-dir-tool]').forEach((b) => b.addEventListener('click', () => window.openHubTool?.(b.dataset.dirTool)));
      hubRoot.querySelectorAll('[data-dir-sim]').forEach((b) => b.addEventListener('click', async () => {
        await fetch('/api/favorites', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticker: b.dataset.dirSim, asset_class: catName }) });
        b.textContent = 'Salvo';
      }));
    };

    draw();
    await hydrateList(cfg.items);
    if (document.getElementById('dirBody')) draw();
  }

  // Event delegation for left sidebar & submenu actions
  fiisMenu.addEventListener('click', (e) => {
    const side = e.target.closest('.fiis-side-btn[data-fiis-cat]');
    if (side) {
      e.stopPropagation();
      renderFiisMenuColumns(side.dataset.fiisCat);
      return;
    }

    const actBtn = e.target.closest('[data-fii-act]');
    if (!actBtn) return;
    const action = actBtn.dataset.fiiAct || '';
    closeFiisMenu();

    if (action.startsWith('fii-detail:')) {
      window.openExplorarFii?.(action.slice(11));
    } else if (action.startsWith('fii-cat:')) {
      window.openExplorarCategory?.(action.slice(8));
    } else if (action.startsWith('fiis-tool:')) {
      const t = action.slice(10);
      if (t === 'comparador-fiis') renderComparadorFiis();
      else renderFiiRankings(t);
    } else if (action.startsWith('fiis-dir:')) {
      renderAssetDirectory(action.slice(9));
    } else if (action.startsWith('view:')) {
      window._activeMenuOwner = action === 'view:explorar' ? 'fiis' : null;
      window.switchMainView?.(action.slice(5));
    } else if (action.startsWith('tool:')) {
      window._activeMenuOwner = 'fiis';
      window.openHubTool?.(action.slice(5));
    }
  });

  // Sync comparator chart on theme switch
  new MutationObserver(() => {
    const viewHub = document.getElementById('viewHubTool');
    if (activeCompState && viewHub && !viewHub.classList.contains('hidden') && document.getElementById('cmpSvg')) {
      document.getElementById('cmpBtnRun')?.click();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  renderFiisMenuColumns('Fundos Imobiliários');
})();
