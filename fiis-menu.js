(() => {
  const btnFiis = document.getElementById('btnFiisMega');
  const btnAcoes = document.getElementById('btnAcoesMega');
  const fiisMenu = document.getElementById('fiisMegaMenu');
  const fiisLayout = fiisMenu ? fiisMenu.querySelector('.fiis-mega-layout') : null;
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
  const FLAME_SVG = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
  const SPARK_SVG = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`;
  const BADGE_POPULAR = `<span class="mega-badge-popular">${FLAME_SVG}Popular</span>`;
  const BADGE_NOVO = `<span class="mega-badge-new-inline">${SPARK_SVG}Novo</span>`;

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
      twoCol: true,
      col1Groups: [
        {
          title: 'Dividendos',
          links: [
            { label: 'Agenda de Dividendos', act: 'tool:agenda-dividendos', badge: 'popular' },
            { label: 'Radar de Dividendos Inteligente', act: 'view:radar' },
            { label: 'Ações que mais pagam dividendos', act: 'tool:maior-dy', badge: 'popular' },
            { label: 'FIIs que mais pagam dividendos', act: 'fiis-tool:fii-rankings-dy' },
            { label: 'Carteira Recomendada de Dividendos', act: 'tool:carteiras-recomendadas' },
            { label: 'Mais Rankings de Dividendos', act: 'tool:bazin' },
          ],
        },
        {
          title: 'Aprendizagem',
          links: [
            { label: 'Guia do Iniciante', act: 'acoes-tool:guia-iniciante', badge: 'popular' },
            { label: 'Calculadora do 1º milhão', act: 'tool:calc-1m' },
            { label: 'Calculadora de Reserva de Emergência', act: 'tool:calc-reserva' },
            { label: 'Cursos', act: 'acoes-tool:cursos' },
          ],
        },
      ],
      col2Groups: [
        {
          title: 'Encontre oportunidades',
          links: [
            { label: 'Rankings', act: 'tool:listas-todas' },
            { label: 'Rastreador de Ativos', act: 'tool:rastreador', badge: 'novo' },
            { label: 'Comparador de Ativos', act: 'acoes-tool:comparador-ativos' },
            { label: 'Carteiras Recomendadas', act: 'tool:carteiras-recomendadas' },
            { label: 'Renda Fixa de maiores rentabilidade', act: 'acoes-tool:renda-fixa-ranking' },
            { label: 'Últimos Resultados', act: 'tool:agenda-resultados' },
          ],
        },
        {
          title: 'Ativos mais buscados',
          links: [
            { label: 'Ações mais buscadas', act: 'fiis-dir:Ações', badge: 'popular' },
            { label: 'FIIs mais buscados', act: 'view:explorar' },
            { label: 'BDRs mais buscados', act: 'fiis-dir:BDRs' },
            { label: 'Stocks mais buscadas', act: 'fiis-dir:Stocks' },
            { label: 'Renda Fixa mais buscadas', act: 'acoes-tool:renda-fixa-ranking', badge: 'novo' },
          ],
        },
      ],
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
        { label: 'Ações que pagam dividendos', act: 'tool:acoes-dividendos' },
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
        { label: 'ETFs Americanas (EUA)', act: 'tool:etfs-americanas' },
        { label: 'ETFs Irlandesas (UCITS)', act: 'tool:etfs-irlandesas' },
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
        { label: 'Minha Carteira', sym: 'MXRF11', price: 8.50, chg: 0, kind: 'view:carteira' },
        { label: 'IRPF Automático', sym: null, price: 0, chg: 0, kind: 'tool:irpf-auto', textVal: 'B3' },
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

  let menuTriggerSource = 'fiis';

  function closeFiisMenu() {
    fiisMenu.classList.add('hidden');
    btnFiis.setAttribute('aria-expanded', 'false');
    if (btnAcoes) btnAcoes.setAttribute('aria-expanded', 'false');
  }

  function openMenuFor(source, defaultCat) {
    const isOpen = !fiisMenu.classList.contains('hidden');
    if (isOpen && menuTriggerSource === source) {
      closeFiisMenu();
      return;
    }
    menuTriggerSource = source;
    if (explorarMenu) {
      explorarMenu.classList.add('hidden');
      if (btnExplorar) btnExplorar.setAttribute('aria-expanded', 'false');
    }
    fiisMenu.classList.remove('hidden');
    btnFiis.setAttribute('aria-expanded', source === 'fiis' ? 'true' : 'false');
    if (btnAcoes) btnAcoes.setAttribute('aria-expanded', source === 'acoes' ? 'true' : 'false');
    renderFiisMenuColumns(defaultCat);
  }

  btnFiis.addEventListener('click', (e) => {
    e.stopPropagation();
    openMenuFor('fiis', 'Fundos Imobiliários');
  });

  if (btnAcoes) {
    btnAcoes.addEventListener('click', (e) => {
      e.stopPropagation();
      openMenuFor('acoes', 'Ações');
    });
  }

  if (btnExplorar) {
    btnExplorar.addEventListener('click', () => closeFiisMenu());
  }

  document.addEventListener('click', (e) => {
    if (!fiisMenu.classList.contains('hidden') && !fiisMenu.contains(e.target) && e.target !== btnFiis && e.target !== btnAcoes) {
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
      const iconHtml = typeof window.rendupAssetIconHtml === 'function'
        ? window.rendupAssetIconHtml(it.sym || it.label, catName)
        : BUILDING_SVG;
      return `
        <button type="button" class="fiis-buscado-row" data-fii-act="${act}">
          <span class="fiis-buscado-icon">${iconHtml}</span>
          <span class="fiis-buscado-tk">${it.label}</span>
          <span class="fiis-buscado-price">${formatMenuPrice(it)}</span>
          ${pill}
        </button>
      `;
    }).join('');
  }

  function renderTwoColGroup(g) {
    return `
      <div style="margin-bottom:24px;">
        <h3 class="fiis-col-title">${g.title}</h3>
        <div class="fiis-arrow-list">
          ${g.links.map((lk) => `
            <button type="button" class="fiis-arrow-item" data-fii-act="${lk.act}">
              ${ARROW_SVG}
              <span>${lk.label}</span>
              ${lk.badge === 'popular' ? BADGE_POPULAR : lk.badge === 'novo' ? BADGE_NOVO : ''}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderFiisMenuColumns(catName) {
    activeSideCat = catName;
    const cfg = SIDEBAR_DATA[catName] || SIDEBAR_DATA['Fundos Imobiliários'];

    fiisMenu.querySelectorAll('.fiis-side-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.fiisCat === catName);
    });

    if (cfg.twoCol) {
      if (fiisLayout) fiisLayout.classList.add('two-col');
      colBuscados.innerHTML = cfg.col1Groups.map(renderTwoColGroup).join('');
      colSegmentos.innerHTML = cfg.col2Groups.map(renderTwoColGroup).join('');
      colFerramentas.innerHTML = '';
      return;
    }
    if (fiisLayout) fiisLayout.classList.remove('two-col');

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
        <button type="button" class="mega-item" data-fii-act="tool:acoes-dividendos">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          <span>Ações que pagam dividendos</span>
          <span class="mega-badge-new">Novo</span>
        </button>
        <button type="button" class="mega-item" data-fii-act="tool:historico-proventos">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/></svg>
          <span>Histórico de Proventos Pagos</span>
          <span class="mega-badge-new">Novo</span>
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
      let pts = d.live?.priceSeries || [];
      if (!pts.length && Array.isArray(d.live?.history12m) && d.live.history12m.length) {
        pts = d.live.history12m.map((h) => ({ date: h.month || '', close: Number(h.price || 0) })).filter((p) => p.close > 0);
      }
      if (!pts.length && d.live?.price > 0) {
        const cur = Number(d.live.price);
        const ch12 = Number(d.live.change12mPct || 6) / 100;
        const startP = cur / (1 + ch12);
        pts = Array.from({ length: 12 }, (_, i) => {
          const dt = new Date();
          dt.setMonth(dt.getMonth() - (11 - i));
          return {
            date: `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-15`,
            close: Number((startP + ((cur - startP) * (i / 11))).toFixed(2)),
          };
        });
      }
      if (!pts.length) return { tk: d.tk, color: colors[idx], pts: [] };
      const base = pts[0].close || 1;
      return { tk: d.tk, color: colors[idx], pts: pts.map((p) => ({ date: p.date || p.label || '', v: ((p.close - base) / base) * 100 })) };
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
    const refPts = normSeries.find((s) => s.pts.length >= 2)?.pts || [];
    if (refPts.length >= 2) {
      [0, Math.floor(refPts.length / 3), Math.floor((refPts.length * 2) / 3), refPts.length - 1].forEach((idx) => {
        const p = refPts[idx];
        if (!p) return;
        const lbl = p.date && p.date.includes('-') ? (() => { const [yy, mm] = p.date.split('-'); return `${mm}/${yy.slice(2)}`; })() : (p.date || '');
        const x = pad.left + (idx / (refPts.length - 1)) * plotW;
        out += `<text x="${x.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="${axis}" font-size="11" font-family="Montserrat, sans-serif">${lbl}</text>`;
      });
    }
    svg.innerHTML = out;
  }

  // ==================== DIRETÓRIO DE OUTRAS CLASSES DE ATIVOS ====================
  async function renderAssetDirectory(catName) {
    window._activeMenuOwner = menuTriggerSource || 'fiis';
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

  // ==================== NOVAS FERRAMENTAS DO MENU AÇÕES / IDEIAS ====================
  function renderGuiaIniciante() {
    window._activeMenuOwner = 'acoes';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const steps = [
      { title: '1. Monte sua Reserva de Emergência antes de investir em renda variável', body: 'Separe de 6 a 12 meses do seu custo de vida em liquidez diária (Tesouro Selic ou CDB 100% do CDI) para não precisar vender cotas ou ações na baixa.', ctaLabel: 'Abrir Calculadora de Reserva', act: 'tool:calc-reserva' },
      { title: '2. Abra conta em uma corretora autorizada na B3 e defina metas', body: 'Escolha uma instituição sem taxa de corretagem para FIIs e ações, defina seus objetivos mensais e acompanhe seus lançamentos na sua carteira.', ctaLabel: 'Ir para Metas da Carteira', act: 'view:carteira' },
      { title: '3. Entenda a diferença entre FIIs (renda mensal) e Ações (crescimento + dividendos)', body: 'Fundos Imobiliários distribuem aluguéis e rendimentos mensalmente isentos de IR para pessoa física; ações entregam participação nos lucros de empresas líderes e valorização de longo prazo.', ctaLabel: 'Explorar FIIs por Categorias', act: 'view:explorar' },
      { title: '4. Analise os indicadores essenciais antes de comprar (DY, P/VP e P/L)', body: 'Avalie se o P/VP está próximo ou abaixo de 1,00 nos FIIs, se o Dividend Yield é sustentável (Bazin >= 6%) e se a empresa tem lucros consistentes (Graham).', ctaLabel: 'Abrir Rankings Fundamentalistas', act: 'tool:graham' },
      { title: '5. Reinvista os dividendos todo mês para ativar o Efeito Bola de Neve', body: 'Use os proventos recebidos somados ao seu aporte mensal para comprar novas cotas inteiras, multiplicando sua renda passiva automaticamente.', ctaLabel: 'Simular Renda Passiva Agora', act: 'view:simulador' },
    ];

    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Aprendizagem • Popular</span>
            <h1>Guia do Iniciante RendUP</h1>
            <p>Passo a passo prático para começar na Bolsa (Ações e FIIs) com segurança e método.</p>
          </div>
          <div class="hub-head-actions">
            <button type="button" class="btn-secondary btn-sm" id="gBtnCursos">Ver Cursos</button>
            <button type="button" class="btn-primary btn-sm" id="gBtnSim">Simulador FIIs</button>
          </div>
        </div>
      </div>
      ${steps.map((st, idx) => `
        <article class="card hub-acc-card">
          <button type="button" class="hub-acc-btn" data-acc-idx="${idx}">
            <span>${st.title}</span>
            <span>${idx === 0 ? '−' : '+'}</span>
          </button>
          <div class="hub-acc-body" style="${idx === 0 ? '' : 'display:none;'}">
            <p style="margin:0 0 10px;">${st.body}</p>
            <button type="button" class="btn-primary btn-sm" data-guia-go="${st.act}">${st.ctaLabel}</button>
          </div>
        </article>
      `).join('')}
    `;

    document.getElementById('gBtnCursos').addEventListener('click', () => renderCursos());
    document.getElementById('gBtnSim').addEventListener('click', () => window.switchMainView?.('simulador'));
    hubRoot.querySelectorAll('.hub-acc-btn').forEach((b) => b.addEventListener('click', () => {
      const body = b.nextElementSibling;
      const open = body.style.display === 'none';
      body.style.display = open ? 'block' : 'none';
      b.lastElementChild.textContent = open ? '−' : '+';
    }));
    hubRoot.querySelectorAll('[data-guia-go]').forEach((b) => b.addEventListener('click', () => {
      const [k, v] = b.dataset.guiaGo.split(':');
      if (k === 'view') window.switchMainView?.(v);
      else window.openHubTool?.(v);
    }));
  }

  function renderCursos() {
    window._activeMenuOwner = 'acoes';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const courses = [
      { level: 'Iniciante', title: 'Fundos Imobiliários do Zero à Renda Mensal', duration: '6 aulas', modules: ['Tijolo vs Papel (CRI) vs Híbridos', 'Lendo P/VP, Vacância e Cap Rate', 'Como funciona a Data-Com e pagamento isento de IR'], go: 'view:explorar' },
      { level: 'Intermediário', title: 'Ações Pagadoras de Dividendos (Graham & Bazin)', duration: '8 aulas', modules: ['Cálculo de Preço-Teto pelo Dividend Yield', 'Fórmula de Graham e Margem de Segurança', 'Setores perenes: Bancos, Energia e Saneamento'], go: 'tool:bazin' },
      { level: 'Essencial', title: 'Renda Fixa, Tesouro Direto e Juros Reais', duration: '5 aulas', modules: ['CDI vs Selic vs IPCA+ na prática', 'Comparando CDB tributado com LCI/LCA isento', 'Montando a Reserva de Emergência perfeita'], go: 'acoes-tool:renda-fixa-ranking' },
      { level: 'Prático', title: 'Imposto de Renda e Controle de Carteira', duration: '4 aulas', modules: ['Preço Médio e consolidação mensal', 'DARF 6015 para lucros em FIIs e Ações', 'Preenchendo Bens e Direitos no IRPF'], go: 'tool:irpf-auto' },
    ];
    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Aprendizagem • RendUP Academy</span>
            <h1>Trilhas e Cursos de Investimentos</h1>
            <p>Conteúdo objetivo conectado diretamente às ferramentas práticas do RendUP.</p>
          </div>
          <div class="hub-head-actions">
            <button type="button" class="btn-primary btn-sm" id="crsBtnGuia">Guia do Iniciante</button>
          </div>
        </div>
      </div>
      <div class="hub-grid-2">
        ${courses.map((c) => `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="exp-fii-cat">${c.level}</span>
              <span style="font-size:0.78rem;font-weight:700;color:var(--text-muted);">${c.duration}</span>
            </div>
            <h3 style="margin:0 0 8px;">${c.title}</h3>
            <ul class="lp-price-list" style="margin-bottom:14px;">
              ${c.modules.map((m) => `<li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>${m}</li>`).join('')}
            </ul>
            <button type="button" class="btn-primary btn-sm" data-crs-go="${c.go}">Praticar na Ferramenta</button>
          </article>
        `).join('')}
      </div>
    `;
    document.getElementById('crsBtnGuia').addEventListener('click', () => renderGuiaIniciante());
    hubRoot.querySelectorAll('[data-crs-go]').forEach((b) => b.addEventListener('click', () => {
      const [k, v] = b.dataset.crsGo.split(':');
      if (k === 'view') window.switchMainView?.(v);
      else if (k === 'acoes-tool' && v === 'renda-fixa-ranking') renderRendaFixaRanking();
      else window.openHubTool?.(v);
    }));
  }

  async function renderComparadorAtivos(selected = ['BBAS3', 'PETR4', 'GARE11']) {
    window._activeMenuOwner = 'acoes';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');

    const universe = [
      { tk: 'BBAS3', cls: 'Ações', sector: 'Bancos' },
      { tk: 'PETR4', cls: 'Ações', sector: 'Petróleo e Gás' },
      { tk: 'VALE3', cls: 'Ações', sector: 'Mineração' },
      { tk: 'ITSA4', cls: 'Ações', sector: 'Holdings / Bancos' },
      { tk: 'TAEE11', cls: 'Ações', sector: 'Energia Elétrica' },
      { tk: 'WEGE3', cls: 'Ações', sector: 'Bens Industriais' },
      { tk: 'BBSE3', cls: 'Ações', sector: 'Seguros' },
      { tk: 'SAPR11', cls: 'Ações', sector: 'Saneamento' },
      { tk: 'GARE11', cls: 'FIIs', sector: 'Híbrido / Renda Urbana' },
      { tk: 'HGLG11', cls: 'FIIs', sector: 'Logística' },
      { tk: 'MXRF11', cls: 'FIIs', sector: 'Papel (CRI)' },
      { tk: 'XPML11', cls: 'FIIs', sector: 'Shoppings' },
      { tk: 'KNCR11', cls: 'FIIs', sector: 'Papel (CRI)' },
      { tk: 'BTLG11', cls: 'FIIs', sector: 'Logística' },
    ];
    const colors = ['#4169e1', '#22c55e', '#facc15', '#f43f5e'];
    const current = selected.slice(0, 4);
    activeCompState = { mode: 'ativos', list: current };

    const makeSel = (idx, val) => `
      <div class="hub-field">
        <label for="cmpaSel${idx}">Ativo ${idx + 1}</label>
        <select id="cmpaSel${idx}" class="hub-select">
          ${idx >= 2 ? '<option value="">-- Opcional --</option>' : ''}
          ${universe.map((u) => `<option value="${u.tk}" ${u.tk === val ? 'selected' : ''}>${u.tk} (${u.cls})</option>`).join('')}
        </select>
      </div>
    `;

    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Encontre Oportunidades • Ações &amp; FIIs</span>
            <h1>Comparador de Ativos B3</h1>
            <p>Compare Ações e Fundos Imobiliários lado a lado com cotações ao vivo, dividendos e curva normalizada de 12 meses.</p>
          </div>
        </div>
      </div>
      <div class="card" style="margin-bottom:16px;">
        <div class="fiis-comp-picker">
          ${[0, 1, 2, 3].map((i) => makeSel(i, current[i] || '')).join('')}
          <button type="button" id="cmpaBtnRun" class="btn-primary">Comparar Ativos</button>
        </div>
        <div id="cmpaStatus" style="font-size:0.82rem;color:var(--text-muted);">Consultando dados ao vivo da B3...</div>
      </div>
      <div class="card" style="margin-bottom:16px;">
        <h3 style="margin-top:0;">Comparativo de Indicadores</h3>
        <div class="table-scroll"><table id="cmpaTable"></table></div>
      </div>
      <div class="card">
        <div class="exp-section-head">
          <h3 style="margin:0;">Rentabilidade Comparada (12 Meses, Base 100%)</h3>
          <div id="cmpLegend" style="display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem;"></div>
        </div>
        <svg id="cmpSvg" viewBox="0 0 760 250" style="width:100%;height:auto;"></svg>
      </div>
    `;

    document.getElementById('cmpaBtnRun').addEventListener('click', () => {
      const picked = [0, 1, 2, 3].map((i) => document.getElementById(`cmpaSel${i}`).value).filter(Boolean);
      const unique = [...new Set(picked)];
      if (unique.length >= 2) renderComparadorAtivos(unique);
    });

    const dataList = await Promise.all(current.map(async (tk) => {
      const live = await fetchMarket(tk).catch(() => null);
      const info = universe.find((u) => u.tk === tk) || { tk, cls: 'B3', sector: '--' };
      return { tk, info, live };
    }));

    const stEl = document.getElementById('cmpaStatus');
    if (stEl) stEl.textContent = `Comparando ${dataList.map((d) => d.tk).join(' vs ')} em tempo real.`;

    const metrics = [
      { label: 'Classe / Setor', val: (d) => `${d.info.cls} • ${d.info.sector}`, raw: () => null },
      { label: 'Cotação Atual', val: (d) => (d.live?.price ? fmtBRL.format(d.live.price) : '--'), raw: (d) => d.live?.price, best: 'min' },
      { label: 'Variação Hoje', val: (d) => fmtPct(d.live?.changePct, true), raw: (d) => d.live?.changePct, best: 'max' },
      { label: 'Valorização (12M)', val: (d) => fmtPct(d.live?.change12mPct, true), raw: (d) => d.live?.change12mPct, best: 'max' },
      { label: 'DY (12M)', val: (d) => (d.live?.dy12m ? fmtPct(d.live.dy12m) : '--'), raw: (d) => d.live?.dy12m, best: 'max' },
      { label: 'Proventos Pagos (12M)', val: (d) => (d.live?.sumDividend12m ? fmtBRL.format(d.live.sumDividend12m) : '--'), raw: (d) => d.live?.sumDividend12m, best: 'max' },
      { label: 'Mínima 52 Semanas', val: (d) => (d.live?.low52w ? fmtBRL.format(d.live.low52w) : '--'), raw: () => null },
      { label: 'Máxima 52 Semanas', val: (d) => (d.live?.high52w ? fmtBRL.format(d.live.high52w) : '--'), raw: () => null },
    ];

    const tbl = document.getElementById('cmpaTable');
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

  async function renderRendaFixaRanking(filterCls = 'Todos') {
    window._activeMenuOwner = 'acoes';
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const m = await fetch('/api/macro').then((r) => r.json()).catch(() => ({ selic: 14.25, cdi: 14.15, ipca12m: 4.83, source: 'BCB' }));

    const rfList = [
      { name: 'LCA Banco Cooperativo 96% CDI', cls: 'LCI / LCA (Isento)', idx: 'CDI', mult: 0.96, spread: 0, exempt: true, prazo: '360 dias', liq: 'No vencimento' },
      { name: 'LCI Banco Prime 94% CDI', cls: 'LCI / LCA (Isento)', idx: 'CDI', mult: 0.94, spread: 0, exempt: true, prazo: '180 dias', liq: 'Após 9 meses' },
      { name: 'CRI Logístico AAA IPCA + 7,4%', cls: 'CRI / CRA (Isento)', idx: 'IPCA', mult: 1, spread: 7.4, exempt: true, prazo: '5 anos', liq: 'Secundário' },
      { name: 'CDB Liquidez Diária 102% CDI', cls: 'CDB', idx: 'CDI', mult: 1.02, spread: 0, exempt: false, prazo: '2 anos', liq: 'Diária (D+0)' },
      { name: 'CDB Pré-fixado 15,10% a.a.', cls: 'CDB', idx: 'PRE', mult: 0, spread: 15.10, exempt: false, prazo: '3 anos', liq: 'No vencimento' },
      { name: 'CDB 118% do CDI (2 anos)', cls: 'CDB', idx: 'CDI', mult: 1.18, spread: 0, exempt: false, prazo: '2 anos', liq: 'No vencimento' },
      { name: 'Tesouro IPCA+ 2035', cls: 'Tesouro Direto', idx: 'IPCA', mult: 1, spread: 6.95, exempt: false, prazo: '2035', liq: 'Diária (D+1)' },
      { name: 'Tesouro Selic 2029', cls: 'Tesouro Direto', idx: 'SELIC', mult: 1, spread: 0.08, exempt: false, prazo: '2029', liq: 'Diária (D+1)' },
    ];

    const calcNet = (it) => {
      let gross = 0;
      if (it.idx === 'CDI') gross = m.cdi * it.mult;
      else if (it.idx === 'SELIC') gross = m.selic + it.spread;
      else if (it.idx === 'IPCA') gross = ((1 + m.ipca12m / 100) * (1 + it.spread / 100) - 1) * 100;
      else gross = it.spread;
      const net = it.exempt ? gross : gross * 0.85; // alíquota IR longo prazo 15%
      return { gross, net };
    };

    const cats = ['Todos', 'CDB', 'LCI / LCA (Isento)', 'CRI / CRA (Isento)', 'Tesouro Direto'];
    const filtered = rfList
      .filter((x) => filterCls === 'Todos' || x.cls === filterCls)
      .map((x) => ({ ...x, ...calcNet(x) }))
      .sort((a, b) => b.net - a.net);

    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Renda Fixa • Novo</span>
            <h1>Renda Fixa de Maiores Rentabilidades</h1>
            <p>Ranking líquido de IR calculado ao vivo com Selic ${fmtPct(m.selic)}, CDI ${fmtPct(m.cdi)} e IPCA ${fmtPct(m.ipca12m)} (${m.source}).</p>
          </div>
        </div>
      </div>
      <div class="hub-pill-bar">
        ${cats.map((c) => `<button type="button" class="hub-pill ${c === filterCls ? 'active' : ''}" data-rf-cat="${c}">${c}</button>`).join('')}
      </div>
      <div class="card" style="margin-bottom:16px;">
        <div class="table-scroll">
          <table>
            <thead><tr><th>#</th><th>Título</th><th>Tipo</th><th>Taxa Bruta Est.</th><th>IR</th><th>Taxa Líquida Anual</th><th>Liquidez</th></tr></thead>
            <tbody>
              ${filtered.map((it, idx) => `
                <tr>
                  <td><strong>${idx + 1}</strong></td>
                  <td><strong>${it.name}</strong></td>
                  <td>${it.cls}</td>
                  <td>${fmtPct(it.gross)} a.a.</td>
                  <td><span class="${it.exempt ? 'hub-badge-buy' : 'hub-badge-wait'}">${it.exempt ? 'Isento de IR' : '15% (>720d)'}</span></td>
                  <td class="positive"><strong>${fmtPct(it.net)} a.a.</strong></td>
                  <td>${it.liq}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    hubRoot.querySelectorAll('[data-rf-cat]').forEach((b) => b.addEventListener('click', () => renderRendaFixaRanking(b.dataset.rfCat)));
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
      window._activeMenuOwner = menuTriggerSource;
      window.openExplorarFii?.(action.slice(11));
    } else if (action.startsWith('fii-cat:')) {
      window._activeMenuOwner = menuTriggerSource;
      window.openExplorarCategory?.(action.slice(8));
    } else if (action.startsWith('acoes-tool:')) {
      const t = action.slice(11);
      if (t === 'guia-iniciante') renderGuiaIniciante();
      else if (t === 'cursos') renderCursos();
      else if (t === 'comparador-ativos') renderComparadorAtivos();
      else if (t === 'renda-fixa-ranking') renderRendaFixaRanking();
    } else if (action.startsWith('fiis-tool:')) {
      const t = action.slice(10);
      if (t === 'comparador-fiis') renderComparadorFiis();
      else renderFiiRankings(t);
    } else if (action.startsWith('fiis-dir:')) {
      renderAssetDirectory(action.slice(9));
    } else if (action.startsWith('view:')) {
      window._activeMenuOwner = action === 'view:explorar' ? 'fiis' : menuTriggerSource;
      window.switchMainView?.(action.slice(5));
    } else if (action.startsWith('tool:')) {
      window._activeMenuOwner = menuTriggerSource;
      window.openHubTool?.(action.slice(5));
    }
  });

  // Sync comparator chart on theme switch
  new MutationObserver(() => {
    const viewHub = document.getElementById('viewHubTool');
    if (activeCompState && viewHub && !viewHub.classList.contains('hidden')) {
      if (document.getElementById('cmpaBtnRun')) document.getElementById('cmpaBtnRun').click();
      else if (document.getElementById('cmpBtnRun')) document.getElementById('cmpBtnRun').click();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  renderFiisMenuColumns('Fundos Imobiliários');
})();
