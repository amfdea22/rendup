(() => {
  const DEFAULTS = {
    fundo: 'GARE11',
    aporte: 300,
    preco: 7.98,
    dividendo: 0.08,
    meta: 300,
  };

  const MAX_SIM_MONTHS = 600; // 50 anos

  const els = {
    inputFundo: document.getElementById('inputFundo'),
    inputAporte: document.getElementById('inputAporte'),
    inputPreco: document.getElementById('inputPreco'),
    inputDividendo: document.getElementById('inputDividendo'),
    inputMeta: document.getElementById('inputMeta'),
    dyHint: document.getElementById('dyHint'),
    cotasMetaHint: document.getElementById('cotasMetaHint'),
    kpiFundoTag: document.getElementById('kpiFundoTag'),
    kpiTempoMeta: document.getElementById('kpiTempoMeta'),
    kpiTempoMetaSub: document.getElementById('kpiTempoMetaSub'),
    kpiPrimeiraCota: document.getElementById('kpiPrimeiraCota'),
    kpiPrimeiraCotaSub: document.getElementById('kpiPrimeiraCotaSub'),
    kpiPatrimonioMeta: document.getElementById('kpiPatrimonioMeta'),
    kpiPatrimonioVsGuardado: document.getElementById('kpiPatrimonioVsGuardado'),
    kpiHorasMeta: document.getElementById('kpiHorasMeta'),
    kpiHorasMetaSub: document.getElementById('kpiHorasMetaSub'),
    chartSubtitle: document.getElementById('chartSubtitle'),
    chartWrapper: document.getElementById('chartWrapper'),
    dividendChart: document.getElementById('dividendChart'),
    chartTooltip: document.getElementById('chartTooltip'),
    tableBody: document.getElementById('tableBody'),
    tableSummary: document.getElementById('tableSummary'),
    btnJumpFirst: document.getElementById('btnJumpFirst'),
    btnJumpGoal: document.getElementById('btnJumpGoal'),
    btnReset: document.getElementById('btnReset'),
    btnExportCsv: document.getElementById('btnExportCsv'),
    btnFetchTicker: document.getElementById('btnFetchTicker'),
    btnRefreshQuote: document.getElementById('btnRefreshQuote'),
    btnThemeToggle: document.getElementById('btnThemeToggle'),
    liveStatus: document.getElementById('liveStatus'),
    liveStatusText: document.getElementById('liveStatusText'),
    fundNameHint: document.getElementById('fundNameHint'),
    raioxTicker: document.getElementById('raioxTicker'),
    raioxName: document.getElementById('raioxName'),
    raioxMeta: document.getElementById('raioxMeta'),
    indCotacao: document.getElementById('indCotacao'),
    indVariacao: document.getElementById('indVariacao'),
    indDy12m: document.getElementById('indDy12m'),
    indSum12m: document.getElementById('indSum12m'),
    indDyMensal: document.getElementById('indDyMensal'),
    indUltDiv: document.getElementById('indUltDiv'),
    indUltDivData: document.getElementById('indUltDivData'),
    indMediaDiv: document.getElementById('indMediaDiv'),
    indMin52: document.getElementById('indMin52'),
    indMax52: document.getElementById('indMax52'),
    historyTickerTag: document.getElementById('historyTickerTag'),
    dividendBars: document.getElementById('dividendBars'),
    chartLegend: document.getElementById('chartLegend'),
    tickerChips: Array.from(document.querySelectorAll('.ticker-chip[data-ticker]')),
    horizonBtns: Array.from(document.querySelectorAll('.pill-btn[data-horizon]')),
    modeTabs: Array.from(document.querySelectorAll('.mode-tab[data-chart-mode]')),
  };

  let horizonMode = 'goal';
  let chartMode = 'dividend';
  let lastResult = null;
  let autoSyncQuote = true;

  const fmtBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const fmtInt = new Intl.NumberFormat('pt-BR');

  const round6 = (n) => Math.round(n * 1e6) / 1e6;

  function formatDuration(months) {
    if (!months || months <= 0) return '0 meses';
    const years = Math.floor(months / 12);
    const rem = months % 12;
    const parts = [];
    if (years > 0) parts.push(`${years} ${years === 1 ? 'ano' : 'anos'}`);
    if (rem > 0) parts.push(`${rem} ${rem === 1 ? 'mês' : 'meses'}`);
    return parts.join(' e ');
  }

  function formatHours(hours) {
    return `${hours.toLocaleString('pt-BR', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    })} h`;
  }

  function readParams() {
    const fundo = (els.inputFundo.value || 'FII').trim().toUpperCase();
    const aporte = Math.max(0, parseFloat(els.inputAporte.value) || 0);
    const preco = Math.max(0.01, parseFloat(els.inputPreco.value) || 0.01);
    const dividendo = Math.max(0, parseFloat(els.inputDividendo.value) || 0);
    const meta = Math.max(0.01, parseFloat(els.inputMeta.value) || 0.01);
    return { fundo, aporte, preco, dividendo, meta };
  }

  function simularFII(params, limitMonths) {
    const { aporte, preco, dividendo, meta } = params;
    const rows = [];
    let totalCotas = 0;
    let caixaAcumulado = 0;
    let firstShareMonth = null;
    let goalMonth = null;

    for (let mes = 1; mes <= limitMonths; mes++) {
      // As cotas compradas só rendem a partir do mês seguinte
      const dividendoRecebido = round6(totalCotas * dividendo);
      const cotasPeloDividendo = preco > 0 ? Math.floor((dividendoRecebido + 1e-9) / preco) : 0;

      // Sobra do aporte fica em caixa e soma com dividendo + novo aporte
      const disponivel = round6(caixaAcumulado + dividendoRecebido + aporte);
      const cotasCompradas = preco > 0 ? Math.floor((disponivel + 1e-9) / preco) : 0;
      const gasto = round6(cotasCompradas * preco);
      caixaAcumulado = round6(disponivel - gasto);
      totalCotas += cotasCompradas;

      const patrimonio = round6(totalCotas * preco + caixaAcumulado);
      const semInvestir = round6(mes * aporte);
      const horasTrabalho = aporte > 0 ? (dividendoRecebido / aporte) * 160 : 0;

      const isFirstShare = firstShareMonth === null && cotasPeloDividendo >= 1;
      if (isFirstShare) firstShareMonth = mes;

      const isGoal = goalMonth === null && dividendoRecebido >= meta - 1e-9;
      if (isGoal) goalMonth = mes;

      rows.push({
        mes,
        aporte,
        cotasCompradas,
        totalCotas,
        dividendoRecebido,
        cotasPeloDividendo,
        caixaAcumulado,
        patrimonio,
        semInvestir,
        horasTrabalho,
        isFirstShare,
        isGoal,
      });

      if (horizonMode === 'goal' && goalMonth !== null && firstShareMonth !== null) {
        break;
      }
    }

    return { rows, firstShareMonth, goalMonth };
  }

  function updateHints(params) {
    const dy = params.preco > 0 ? (params.dividendo / params.preco) * 100 : 0;
    els.dyHint.textContent = `DY mensal: ${dy.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}%`;

    if (params.dividendo > 0) {
      const cotasNecessarias = Math.ceil(params.meta / params.dividendo);
      els.cotasMetaHint.textContent = `${fmtInt.format(cotasNecessarias)} cotas necessárias`;
    } else {
      els.cotasMetaHint.textContent = 'Dividendo zerado';
    }
  }

  function updateKPIs(params, fullSim) {
    els.kpiFundoTag.textContent = params.fundo || 'FII';

    if (fullSim.goalMonth !== null) {
      const goalRow = fullSim.rows[fullSim.goalMonth - 1];
      els.kpiTempoMeta.textContent = `${fullSim.goalMonth} ${fullSim.goalMonth === 1 ? 'mês' : 'meses'}`;
      els.kpiTempoMetaSub.textContent = `${formatDuration(fullSim.goalMonth)} • Renda de ${fmtBRL.format(goalRow.dividendoRecebido)}/mês`;

      els.kpiPatrimonioMeta.textContent = fmtBRL.format(goalRow.patrimonio);
      const diff = goalRow.patrimonio - goalRow.semInvestir;
      els.kpiPatrimonioVsGuardado.textContent = `Sem investir: ${fmtBRL.format(goalRow.semInvestir)} (+${fmtBRL.format(diff)} de ganho)`;

      els.kpiHorasMeta.textContent = formatHours(goalRow.horasTrabalho);
      const pctAporte = params.aporte > 0 ? (goalRow.dividendoRecebido / params.aporte) * 100 : 0;
      els.kpiHorasMetaSub.textContent = `${pctAporte.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}% do aporte mensal`;
    } else {
      els.kpiTempoMeta.textContent = `> ${MAX_SIM_MONTHS} meses`;
      els.kpiTempoMetaSub.textContent = 'Meta não atingida em 50 anos com os parâmetros atuais';

      const lastRow = fullSim.rows[fullSim.rows.length - 1];
      els.kpiPatrimonioMeta.textContent = lastRow ? fmtBRL.format(lastRow.patrimonio) : '--';
      els.kpiPatrimonioVsGuardado.textContent = lastRow
        ? `Ao fim de ${lastRow.mes} meses (sem investir: ${fmtBRL.format(lastRow.semInvestir)})`
        : '--';

      els.kpiHorasMeta.textContent = lastRow ? formatHours(lastRow.horasTrabalho) : '--';
      els.kpiHorasMetaSub.textContent = 'No último mês simulado';
    }

    if (fullSim.firstShareMonth !== null) {
      const firstRow = fullSim.rows[fullSim.firstShareMonth - 1];
      els.kpiPrimeiraCota.textContent = `Mês ${fullSim.firstShareMonth}`;
      els.kpiPrimeiraCotaSub.textContent = `${formatDuration(fullSim.firstShareMonth)} • Dividendo de ${fmtBRL.format(firstRow.dividendoRecebido)}`;
    } else {
      els.kpiPrimeiraCota.textContent = 'Não atingido';
      els.kpiPrimeiraCotaSub.textContent = 'Dividendo não alcançou 1 cota no período';
    }
  }

  function renderTable(rows, firstShareMonth, goalMonth) {
    const frag = document.createDocumentFragment();

    for (const r of rows) {
      const tr = document.createElement('tr');
      const isGold = r.isFirstShare || r.isGoal;
      if (isGold) {
        tr.classList.add('row-gold');
        if (r.isFirstShare) tr.id = 'milestone-first-share';
        if (r.isGoal) tr.id = 'milestone-goal';
      }

      let badgesHtml = '';
      if (r.isFirstShare || r.isGoal) {
        badgesHtml = '<span class="row-badges">';
        if (r.isFirstShare) {
          badgesHtml += '<span class="gold-pill outline">1ª cota</span>';
        }
        if (r.isGoal) {
          badgesHtml += '<span class="gold-pill">Meta</span>';
        }
        badgesHtml += '</span>';
      }

      tr.innerHTML = `
        <td>Mês ${r.mes}${badgesHtml}</td>
        <td>${fmtBRL.format(r.aporte)}</td>
        <td>${fmtInt.format(r.cotasCompradas)}</td>
        <td>${fmtInt.format(r.totalCotas)}</td>
        <td class="val-emerald">${fmtBRL.format(r.dividendoRecebido)}</td>
        <td>${fmtInt.format(r.cotasPeloDividendo)}</td>
        <td class="val-muted">${fmtBRL.format(r.caixaAcumulado)}</td>
        <td><strong>${fmtBRL.format(r.patrimonio)}</strong></td>
        <td class="val-muted">${fmtBRL.format(r.semInvestir)}</td>
        <td>${formatHours(r.horasTrabalho)}</td>
      `;

      frag.appendChild(tr);
    }

    els.tableBody.innerHTML = '';
    els.tableBody.appendChild(frag);

    els.btnJumpFirst.disabled = firstShareMonth === null || !rows.some((r) => r.mes === firstShareMonth);
    els.btnJumpGoal.disabled = goalMonth === null || !rows.some((r) => r.mes === goalMonth);

    els.tableSummary.textContent = `Exibindo ${rows.length} ${rows.length === 1 ? 'mês' : 'meses'} • Cotas compradas rendem a partir do mês seguinte; sobras ficam em caixa.`;
  }

  function renderChart(rows, meta) {
    const svg = els.dividendChart;
    svg.innerHTML = '';
    els.chartTooltip.classList.add('hidden');

    if (!rows.length) return;

    const W = 960;
    const H = 320;
    const pad = { top: 24, right: 26, bottom: 38, left: 74 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const isWealth = chartMode === 'wealth';
    const maxY = isWealth
      ? Math.max(...rows.map((r) => Math.max(r.patrimonio, r.semInvestir)), 1)
      : Math.max(...rows.map((r) => r.dividendoRecebido), meta, 1);
    const yMax = maxY * 1.12;

    const xForIndex = (idx) => {
      if (rows.length === 1) return pad.left + plotW / 2;
      return pad.left + (idx / (rows.length - 1)) * plotW;
    };
    const yForVal = (val) => pad.top + plotH - (val / yMax) * plotH;

    const ns = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs = {}) => {
      const node = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, String(v));
      }
      return node;
    };

    // Defs: area gradient
    const defs = el('defs');
    const grad = el('linearGradient', { id: 'divAreaGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
    grad.appendChild(el('stop', { offset: '0%', 'stop-color': '#22c55e', 'stop-opacity': '0.35' }));
    grad.appendChild(el('stop', { offset: '100%', 'stop-color': '#22c55e', 'stop-opacity': '0.01' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const gridStroke = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.06)';
    const axisFill = isLight ? '#475569' : '#9aa5b8';
    const goldColor = isLight ? '#d97706' : '#facc15';
    const hoverStroke = isLight ? 'rgba(15,23,42,0.25)' : 'rgba(255,255,255,0.28)';

    // Horizontal gridlines & Y labels
    const yTicks = 5;
    for (let i = 0; i <= yTicks; i++) {
      const val = (yMax / yTicks) * i;
      const y = yForVal(val);
      svg.appendChild(
        el('line', {
          x1: pad.left,
          y1: y,
          x2: W - pad.right,
          y2: y,
          stroke: gridStroke,
          'stroke-width': 1,
        })
      );
      const label = el('text', {
        x: pad.left - 10,
        y: y + 4,
        'text-anchor': 'end',
        fill: axisFill,
        'font-size': 11,
        'font-family': 'Montserrat, sans-serif',
      });
      label.textContent = fmtBRL.format(val);
      svg.appendChild(label);
    }

    // X-axis labels
    const xTickCount = Math.min(8, rows.length);
    const step = rows.length <= 1 ? 1 : Math.max(1, Math.floor((rows.length - 1) / (xTickCount - 1)));
    const shownIndices = new Set();
    for (let i = 0; i < rows.length; i += step) shownIndices.add(i);
    shownIndices.add(rows.length - 1);

    for (const idx of shownIndices) {
      const x = xForIndex(idx);
      const label = el('text', {
        x,
        y: H - 12,
        'text-anchor': 'middle',
        fill: axisFill,
        'font-size': 11,
        'font-family': 'Montserrat, sans-serif',
      });
      label.textContent = `Mês ${rows[idx].mes}`;
      svg.appendChild(label);
    }

    // Goal dashed line (only in dividend mode)
    if (!isWealth) {
      const yMeta = yForVal(meta);
      if (yMeta >= pad.top && yMeta <= pad.top + plotH) {
        svg.appendChild(
          el('line', {
            x1: pad.left,
            y1: yMeta,
            x2: W - pad.right,
            y2: yMeta,
            stroke: goldColor,
            'stroke-width': 1.6,
            'stroke-dasharray': '6 5',
            opacity: 0.9,
          })
        );
        const pillW = 136;
        const pillX = W - pad.right - pillW;
        const pillY = Math.max(4, yMeta - 26);
        svg.appendChild(
          el('rect', {
            x: pillX,
            y: pillY,
            width: pillW,
            height: 22,
            rx: 6,
            fill: isLight ? '#fef3c7' : 'rgba(250, 204, 21, 0.16)',
            stroke: goldColor,
            'stroke-width': 1,
          })
        );
        const metaLabel = el('text', {
          x: pillX + pillW / 2,
          y: pillY + 15,
          'text-anchor': 'middle',
          fill: isLight ? '#92400e' : '#facc15',
          'font-size': 11,
          'font-weight': 800,
          'font-family': 'Montserrat, sans-serif',
        });
        metaLabel.textContent = `Meta: ${fmtBRL.format(meta)}`;
        svg.appendChild(metaLabel);
      }
    }

    // Area + Line path
    const points = rows.map((r, i) => [xForIndex(i), yForVal(isWealth ? r.patrimonio : r.dividendoRecebido)]);
    const linePath = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1][0].toFixed(2)} ${(pad.top + plotH).toFixed(2)} L ${points[0][0].toFixed(2)} ${(pad.top + plotH).toFixed(2)} Z`;

    svg.appendChild(el('path', { d: areaPath, fill: 'url(#divAreaGrad)' }));

    if (isWealth) {
      const basePoints = rows.map((r, i) => [xForIndex(i), yForVal(r.semInvestir)]);
      const basePath = basePoints.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');
      svg.appendChild(
        el('path', {
          d: basePath,
          fill: 'none',
          stroke: '#9aa5b8',
          'stroke-width': 2,
          'stroke-dasharray': '5 4',
          opacity: 0.85,
        })
      );
    }

    svg.appendChild(
      el('path', {
        d: linePath,
        fill: 'none',
        stroke: '#22c55e',
        'stroke-width': 2.75,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      })
    );

    // Golden milestone markers
    rows.forEach((r, i) => {
      if (!r.isFirstShare && !r.isGoal) return;
      const cx = xForIndex(i);
      const cy = yForVal(isWealth ? r.patrimonio : r.dividendoRecebido);
      svg.appendChild(
        el('circle', {
          cx,
          cy,
          r: 9,
          fill: 'rgba(251, 191, 36, 0.25)',
        })
      );
      svg.appendChild(
        el('circle', {
          cx,
          cy,
          r: 5,
          fill: '#fbbf24',
          stroke: '#07090e',
          'stroke-width': 2,
        })
      );
    });

    // Hover crosshair & dot
    const hoverLine = el('line', {
      x1: 0,
      y1: pad.top,
      x2: 0,
      y2: pad.top + plotH,
      stroke: 'rgba(255,255,255,0.28)',
      'stroke-width': 1,
      'stroke-dasharray': '3 3',
      visibility: 'hidden',
    });
    const hoverDot = el('circle', {
      cx: 0,
      cy: 0,
      r: 5.5,
      fill: '#10b981',
      stroke: '#ffffff',
      'stroke-width': 2,
      visibility: 'hidden',
    });
    svg.appendChild(hoverLine);
    svg.appendChild(hoverDot);

    // Transparent interaction overlay
    const overlay = el('rect', {
      x: pad.left,
      y: pad.top,
      width: plotW,
      height: plotH,
      fill: 'transparent',
      style: 'cursor: crosshair;',
    });

    const showTooltipAt = (clientX) => {
      const rect = svg.getBoundingClientRect();
      const relX = ((clientX - rect.left) / rect.width) * W;
      const clampedX = Math.max(pad.left, Math.min(W - pad.right, relX));
      const ratio = rows.length <= 1 ? 0 : (clampedX - pad.left) / plotW;
      const idx = Math.round(ratio * (rows.length - 1));
      const r = rows[idx];
      const cx = xForIndex(idx);
      const cy = yForVal(isWealth ? r.patrimonio : r.dividendoRecebido);

      hoverLine.setAttribute('x1', cx);
      hoverLine.setAttribute('x2', cx);
      hoverLine.setAttribute('visibility', 'visible');

      hoverDot.setAttribute('cx', cx);
      hoverDot.setAttribute('cy', cy);
      hoverDot.setAttribute('fill', r.isFirstShare || r.isGoal ? '#fbbf24' : '#10b981');
      hoverDot.setAttribute('visibility', 'visible');

      let badge = '';
      if (r.isFirstShare && r.isGoal) badge = '<div class="tooltip-badge">1ª cota + Meta atingida</div>';
      else if (r.isFirstShare) badge = '<div class="tooltip-badge">1ª cota pelo dividendo</div>';
      else if (r.isGoal) badge = '<div class="tooltip-badge">Meta atingida!</div>';

      els.chartTooltip.innerHTML = `
        <div class="tooltip-title">Mês ${r.mes} (${formatDuration(r.mes)})</div>
        <div class="tooltip-row"><span>Dividendo:</span><strong>${fmtBRL.format(r.dividendoRecebido)}</strong></div>
        <div class="tooltip-row"><span>Total cotas:</span><strong>${fmtInt.format(r.totalCotas)}</strong></div>
        <div class="tooltip-row"><span>Patrimônio:</span><strong>${fmtBRL.format(r.patrimonio)}</strong></div>
        <div class="tooltip-row"><span>Horas trab.:</span><strong>${formatHours(r.horasTrabalho)}</strong></div>
        ${badge}
      `;

      const leftPct = (cx / W) * 100;
      const topPct = (cy / H) * 100;
      els.chartTooltip.style.left = `${Math.max(12, Math.min(88, leftPct))}%`;
      els.chartTooltip.style.top = `${Math.max(22, topPct)}%`;
      els.chartTooltip.classList.remove('hidden');
    };

    overlay.addEventListener('mousemove', (e) => showTooltipAt(e.clientX));
    overlay.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) showTooltipAt(e.touches[0].clientX);
    }, { passive: true });
    overlay.addEventListener('mouseleave', () => {
      hoverLine.setAttribute('visibility', 'hidden');
      hoverDot.setAttribute('visibility', 'hidden');
      els.chartTooltip.classList.add('hidden');
    });

    svg.appendChild(overlay);
  }

  function updateChartLegend() {
    if (chartMode === 'wealth') {
      els.chartLegend.innerHTML = `
        <span class="legend-item"><i class="dot emerald"></i> Patrimônio investido</span>
        <span class="legend-item"><i class="line-dashed" style="border-top-color:#9aa5b8;"></i> Sem investir (só aportes)</span>
        <span class="legend-item"><i class="dot gold"></i> Marcos dourados (1ª cota / Meta)</span>
      `;
    } else {
      els.chartLegend.innerHTML = `
        <span class="legend-item"><i class="dot emerald"></i> Dividendo mensal</span>
        <span class="legend-item"><i class="line-dashed"></i> Meta de renda</span>
        <span class="legend-item"><i class="dot gold"></i> Marcos dourados (1ª cota / Meta)</span>
      `;
    }
  }

  function run() {
    const params = readParams();
    updateHints(params);

    // Sempre calcula até MAX_SIM_MONTHS para saber os marcos exatos nos KPIs
    const fullSim = simularFII(params, MAX_SIM_MONTHS);
    updateKPIs(params, fullSim);
    updateChartLegend();

    let displayRows;
    const isWealth = chartMode === 'wealth';
    if (horizonMode === 'goal') {
      displayRows = fullSim.goalMonth !== null
        ? fullSim.rows.slice(0, fullSim.goalMonth)
        : fullSim.rows.slice(0, 120);
      els.chartSubtitle.textContent = fullSim.goalMonth !== null
        ? `${isWealth ? 'Patrimônio acumulado' : 'Crescimento do dividendo mensal'} de ${params.fundo} até atingir ${fmtBRL.format(params.meta)} (${fullSim.goalMonth} meses)`
        : `Projeção de 10 anos de ${params.fundo} (meta não atingida em 50 anos)`;
    } else {
      const limit = parseInt(horizonMode, 10) || 120;
      displayRows = fullSim.rows.slice(0, limit);
      els.chartSubtitle.textContent = `${isWealth ? 'Evolução do patrimônio' : 'Evolução do dividendo mensal'} de ${params.fundo} em ${limit / 12} anos (${limit} meses)`;
    }

    lastResult = { params, displayRows };
    renderChart(displayRows, params.meta);
    renderTable(displayRows, fullSim.firstShareMonth, fullSim.goalMonth);
  }

  function scrollToMilestone(id) {
    const row = document.getElementById(id);
    if (row) {
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function exportCsv() {
    if (!lastResult) return;
    const { params, displayRows } = lastResult;
    const headers = [
      'Mes',
      'Aporte',
      'Cotas compradas',
      'Total de cotas',
      'Dividendo recebido',
      'Cotas pelo dividendo',
      'Caixa acumulado',
      'Patrimonio',
      'Sem investir',
      'Horas de trabalho',
    ];
    const lines = [headers.join(';')];
    for (const r of displayRows) {
      lines.push(
        [
          r.mes,
          r.aporte.toFixed(2).replace('.', ','),
          r.cotasCompradas,
          r.totalCotas,
          r.dividendoRecebido.toFixed(2).replace('.', ','),
          r.cotasPeloDividendo,
          r.caixaAcumulado.toFixed(2).replace('.', ','),
          r.patrimonio.toFixed(2).replace('.', ','),
          r.semInvestir.toFixed(2).replace('.', ','),
          r.horasTrabalho.toFixed(1).replace('.', ','),
        ].join(';')
      );
    }

    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `simulacao-${params.fundo.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function renderDividendBars(dividends12m, ticker) {
    els.historyTickerTag.textContent = ticker || 'FII';
    if (!dividends12m || !dividends12m.length) {
      els.dividendBars.innerHTML = '<div class="bars-empty">Sem histórico recente de proventos.</div>';
      return;
    }

    const maxAmt = Math.max(...dividends12m.map((d) => d.amount), 0.01);
    els.dividendBars.innerHTML = dividends12m
      .map((d) => {
        const pct = Math.max(8, Math.round((d.amount / maxAmt) * 100));
        const valFmt = d.amount.toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 3,
        });
        return `
          <div class="bar-col" title="${d.label}: R$ ${valFmt}">
            <span class="bar-val">R$ ${valFmt}</span>
            <div class="bar-track">
              <div class="bar-fill" style="height: ${pct}%;"></div>
            </div>
            <span class="bar-label">${d.label}</span>
          </div>
        `;
      })
      .join('');
  }

  function updateRaioX(data) {
    els.raioxTicker.textContent = data.ticker;
    els.raioxName.textContent = data.shortName || data.ticker;
    els.raioxMeta.textContent = `${data.source || 'B3'} • Atualizado às ${data.updatedAt}`;
    els.indCotacao.textContent = fmtBRL.format(data.price);

    els.indVariacao.classList.remove('pos', 'neg', 'neutral');
    if (typeof data.changePct === 'number') {
      const sign = data.changePct > 0 ? '+' : '';
      els.indVariacao.textContent = `${sign}${data.changePct.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}%`;
      els.indVariacao.classList.add(data.changePct >= 0 ? 'pos' : 'neg');
    } else {
      els.indVariacao.textContent = '--';
      els.indVariacao.classList.add('neutral');
    }

    els.indDy12m.textContent =
      typeof data.dy12m === 'number'
        ? `${data.dy12m.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`
        : '--';
    els.indSum12m.textContent =
      typeof data.sumDividend12m === 'number'
        ? `Soma 12m: ${fmtBRL.format(data.sumDividend12m)}`
        : 'Soma 12m: --';

    els.indDyMensal.textContent =
      typeof data.dyMonthly === 'number'
        ? `${data.dyMonthly.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`
        : '--';

    els.indUltDiv.textContent =
      typeof data.lastDividend === 'number'
        ? `R$ ${data.lastDividend.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`
        : '--';
    els.indUltDivData.textContent = data.lastDividendDate
      ? `Data: ${data.lastDividendDate.split('-').reverse().join('/')}`
      : 'Data: --';

    els.indMediaDiv.textContent =
      typeof data.avgDividend12m === 'number'
        ? `R$ ${data.avgDividend12m.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`
        : '--';

    els.indMin52.textContent = typeof data.low52w === 'number' ? fmtBRL.format(data.low52w) : '--';
    els.indMax52.textContent = typeof data.high52w === 'number' ? fmtBRL.format(data.high52w) : '--';

    renderDividendBars(data.dividends12m, data.ticker);
  }

  function setLiveStatus(state, text) {
    els.liveStatus.classList.remove('ok', 'loading', 'error');
    els.liveStatus.classList.add(state);
    els.liveStatusText.textContent = text;
  }

  function syncTickerChips(ticker) {
    const upper = (ticker || '').trim().toUpperCase();
    els.tickerChips.forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.ticker === upper);
    });
  }

  async function fetchLiveQuote(rawTicker, forceRefresh = false) {
    const ticker = (rawTicker || '').trim().toUpperCase().replace(/\.SA$/i, '');
    if (!ticker) return;

    els.inputFundo.value = ticker;
    syncTickerChips(ticker);
    setLiveStatus('loading', `Buscando cotação de ${ticker}...`);

    try {
      const res = await fetch(
        `/api/fii?ticker=${encodeURIComponent(ticker)}&refresh=${forceRefresh ? '1' : '0'}`
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Falha ao buscar cotação.');
      }

      autoSyncQuote = true;
      if (typeof data.price === 'number') {
        els.inputPreco.value = data.price.toFixed(2);
      }
      if (typeof data.lastDividend === 'number') {
        els.inputDividendo.value = data.lastDividend;
      }

      els.fundNameHint.textContent = data.shortName || 'Ticker da B3';
      updateRaioX(data);

      const divStr =
        typeof data.lastDividend === 'number'
          ? ` • Últ. div: ${fmtBRL.format(data.lastDividend)}`
          : '';
      const chgStr =
        typeof data.changePct === 'number'
          ? ` (${data.changePct >= 0 ? '+' : ''}${data.changePct.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}%)`
          : '';

      setLiveStatus(
        'ok',
        `Ao vivo • ${data.ticker} ${fmtBRL.format(data.price)}${chgStr}${divStr}`
      );
      run();
    } catch (err) {
      setLiveStatus('error', err.message || 'API de cotações indisponível');
    }
  }

  // Rotação dinâmica na pílula Ao vivo com as posições e ativos mais favoráveis da B3
  let favorableTickers = ['GARE11', 'KNCR11', 'MXRF11', 'PETR4', 'BBAS3', 'HGLG11'];
  let favorableIdx = 0;
  let currentLiveTicker = 'GARE11';

  async function refreshFavorableAssets() {
    const pool = new Map();
    try {
      const pRes = await fetch('/api/portfolio?id=1');
      if (pRes.ok) {
        const pData = await pRes.json();
        const items = (pData.classes || []).flatMap((c) => c.items || []).filter((x) => x.quantity > 0 && x.asset_class !== 'Renda Fixa');
        items.sort((a, b) => (b.variation_pct || 0) - (a.variation_pct || 0));
        items.forEach((it) => {
          pool.set(it.ticker, {
            ticker: it.ticker,
            price: it.current_price,
            chg: it.variation_pct || 0,
            div: null,
            score: 100 + (it.variation_pct || 0),
          });
        });
      }
    } catch (_) {}

    const b3List = Array.isArray(window.RENDUP_B3_CATALOG) ? window.RENDUP_B3_CATALOG : [];
    b3List
      .filter((x) => x && x.p > 0 && (x.c === 'FIIs' || x.c === 'Ações'))
      .sort((a, b) => (b.ch || 0) - (a.ch || 0))
      .slice(0, 8)
      .forEach((x) => {
        if (!pool.has(x.t)) {
          pool.set(x.t, { ticker: x.t, price: x.p, chg: x.ch || 0, div: null, score: x.ch || 0 });
        }
      });

    if (pool.size > 0) {
      favorableTickers = [...pool.values()]
        .sort((a, b) => b.score - a.score)
        .slice(0, 6)
        .map((x) => x.ticker);
    }
  }

  async function rotateLivePill() {
    if (!favorableTickers.length) return;
    const tk = favorableTickers[favorableIdx % favorableTickers.length];
    favorableIdx += 1;
    try {
      const res = await fetch(`/api/fii?ticker=${encodeURIComponent(tk)}`);
      if (!res.ok) return;
      const d = await res.json();
      if (!d || typeof d.price !== 'number') return;
      currentLiveTicker = d.ticker || tk;
      const chg = typeof d.changePct === 'number' ? d.changePct : 0;
      const chgStr = ` (${chg >= 0 ? '+' : ''}${chg.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)`;
      const divStr = typeof d.lastDividend === 'number' && d.lastDividend > 0
        ? ` • Div ${fmtBRL.format(d.lastDividend)}`
        : '';
      setLiveStatus('ok', `Ao vivo • ${currentLiveTicker} ${fmtBRL.format(d.price)}${chgStr}${divStr}`);
    } catch (_) {}
  }

  if (els.liveStatus) {
    els.liveStatus.title = 'Clique para simular este ativo favorável';
    els.liveStatus.addEventListener('click', () => {
      if (typeof window.goToSimulatorTicker === 'function' && currentLiveTicker) {
        window.goToSimulatorTicker(currentLiveTicker);
      }
    });
  }

  setTimeout(() => {
    refreshFavorableAssets().then(() => rotateLivePill());
  }, 1500);
  window.addEventListener('rendup:b3catalog', () => {
    refreshFavorableAssets();
  });
  setInterval(rotateLivePill, 6000);

  // Autocomplete completo de Ativos B3 no campo #inputFundo do Simulador
  const fundoSuggestions = document.getElementById('inputFundoSuggestions');
  let fundoAcMatches = [];
  let fundoAcIdx = -1;

  function hideFundoSuggestions() {
    if (!fundoSuggestions) return;
    fundoSuggestions.classList.add('hidden');
    fundoSuggestions.innerHTML = '';
    fundoAcMatches = [];
    fundoAcIdx = -1;
  }

  function renderFundoSuggestions(query) {
    if (!fundoSuggestions) return;
    const q = String(query || '').trim().toUpperCase();
    const pool = Array.isArray(window.RENDUP_B3_CATALOG) ? window.RENDUP_B3_CATALOG : [];
    const filtered = pool.filter((it) => !q || it.t.includes(q) || (it.n || '').toUpperCase().includes(q))
      .sort((a, b) => {
        const aEx = q && a.t === q ? 0 : 1;
        const bEx = q && b.t === q ? 0 : 1;
        if (aEx !== bEx) return aEx - bEx;
        const aPref = q && a.t.startsWith(q) ? 0 : 1;
        const bPref = q && b.t.startsWith(q) ? 0 : 1;
        if (aPref !== bPref) return aPref - bPref;
        return (b.v || 0) - (a.v || 0);
      });
    fundoAcMatches = q ? filtered.slice(0, 150) : filtered.slice(0, 20);
    fundoAcIdx = fundoAcMatches.length ? 0 : -1;
    if (!fundoAcMatches.length) {
      hideFundoSuggestions();
      return;
    }
    fundoSuggestions.innerHTML = '';
    fundoAcMatches.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ticker-ac-item' + (idx === fundoAcIdx ? ' active' : '');
      btn.setAttribute('role', 'option');
      const iconHtml = typeof window.rendupAssetIconHtml === 'function'
        ? window.rendupAssetIconHtml(item.t, item.c)
        : '';
      const priceStr = item.p > 0 ? fmtBRL.format(item.p) : '';
      btn.innerHTML = `<span class="ticker-ac-left">${iconHtml}<span class="ticker-ac-main"><span class="ticker-ac-ticker">${item.t}</span><span class="ticker-ac-name">${item.n || item.t}</span></span></span><span class="lp-ac-right">${priceStr ? `<span class="lp-ac-price">${priceStr}</span>` : ''}<span class="ticker-ac-badge">${item.c || 'B3'}</span></span>`;
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        hideFundoSuggestions();
        fetchLiveQuote(item.t, true);
      });
      fundoSuggestions.appendChild(btn);
    });
    fundoSuggestions.classList.remove('hidden');
  }

  if (els.inputFundo && fundoSuggestions) {
    els.inputFundo.addEventListener('input', () => renderFundoSuggestions(els.inputFundo.value));
    els.inputFundo.addEventListener('focus', () => renderFundoSuggestions(els.inputFundo.value));
    els.inputFundo.addEventListener('keydown', (e) => {
      if (fundoSuggestions.classList.contains('hidden') || !fundoAcMatches.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        fundoAcIdx = (fundoAcIdx + 1) % fundoAcMatches.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        fundoAcIdx = (fundoAcIdx - 1 + fundoAcMatches.length) % fundoAcMatches.length;
      } else if (e.key === 'Enter' && fundoAcIdx >= 0) {
        e.preventDefault();
        const chosen = fundoAcMatches[fundoAcIdx];
        hideFundoSuggestions();
        fetchLiveQuote(chosen.t, true);
        return;
      } else if (e.key === 'Escape') {
        hideFundoSuggestions();
        return;
      } else {
        return;
      }
      fundoSuggestions.querySelectorAll('.ticker-ac-item').forEach((el, i) => el.classList.toggle('active', i === fundoAcIdx));
    });
    els.inputFundo.addEventListener('blur', () => setTimeout(hideFundoSuggestions, 150));
  }

  // Event listeners
  [els.inputFundo, els.inputAporte, els.inputPreco, els.inputDividendo, els.inputMeta].forEach((input) => {
    input.addEventListener('input', () => {
      if (input === els.inputFundo) {
        syncTickerChips(input.value);
      }
      if (input === els.inputPreco || input === els.inputDividendo) {
        autoSyncQuote = false;
      }
      run();
    });
  });

  els.inputFundo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      fetchLiveQuote(els.inputFundo.value, false);
    }
  });

  els.btnFetchTicker.addEventListener('click', () => {
    fetchLiveQuote(els.inputFundo.value, false);
  });

  if (els.btnRefreshQuote) {
    els.btnRefreshQuote.addEventListener('click', () => {
      fetchLiveQuote(els.inputFundo.value, true);
    });
  }

  els.tickerChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      fetchLiveQuote(chip.dataset.ticker, false);
    });
  });

  els.horizonBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      els.horizonBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      horizonMode = btn.dataset.horizon;
      run();
    });
  });

  els.modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      els.modeTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      chartMode = tab.dataset.chartMode;
      run();
    });
  });

  els.btnJumpFirst.addEventListener('click', () => scrollToMilestone('milestone-first-share'));
  els.btnJumpGoal.addEventListener('click', () => scrollToMilestone('milestone-goal'));
  els.btnExportCsv.addEventListener('click', exportCsv);

  if (els.btnReset) {
    els.btnReset.addEventListener('click', () => {
      els.inputFundo.value = DEFAULTS.fundo;
      els.inputAporte.value = DEFAULTS.aporte;
      els.inputPreco.value = DEFAULTS.preco;
      els.inputDividendo.value = DEFAULTS.dividendo;
      els.inputMeta.value = DEFAULTS.meta;
      horizonMode = 'goal';
      els.horizonBtns.forEach((b) => b.classList.toggle('active', b.dataset.horizon === 'goal'));
      fetchLiveQuote(DEFAULTS.fundo, false);
    });
  }

  function applyTheme(theme) {
    const isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
    if (els.btnThemeToggle) {
      const tip = isLight ? 'Alternar para modo escuro' : 'Alternar para modo claro';
      els.btnThemeToggle.title = tip;
      els.btnThemeToggle.setAttribute('aria-label', tip);
    }
    try {
      localStorage.setItem('hub_fiis_theme', isLight ? 'light' : 'dark');
    } catch (_) {}
    const radarFrame = document.getElementById('radarFrame');
    if (radarFrame && radarFrame.contentWindow) {
      radarFrame.contentWindow.postMessage({ type: 'hub_fiis_theme', theme: isLight ? 'light' : 'dark' }, '*');
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem('hub_fiis_theme') || 'dark';
    } catch (_) {
      return 'dark';
    }
  })();
  applyTheme(savedTheme);

  if (els.btnThemeToggle) {
    els.btnThemeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'light' ? 'dark' : 'light');
      if (lastResult) {
        renderChart(lastResult.displayRows, lastResult.params.meta);
      }
    });
  }

  run();
  fetchLiveQuote(DEFAULTS.fundo, false);

  // Atualiza cotação automaticamente a cada 60s enquanto estiver sincronizado
  setInterval(() => {
    if (autoSyncQuote && document.visibilityState === 'visible') {
      fetchLiveQuote(els.inputFundo.value, true);
    }
  }, 60000);
})();
