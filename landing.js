(() => {
  const FEATURED_TICKERS = ['GARE11', 'MXRF11', 'HGLG11', 'XPML11', 'BTLG11', 'KNRI11', 'VISC11', 'KNCR11'];

  const fmtBRL = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const fmtPct = (v) =>
    `${Number(v || 0).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}%`;

  function goToView(viewName) {
    if (typeof window.switchMainView === 'function') {
      window.switchMainView(viewName);
      return;
    }
    const tab = document.querySelector(`.main-nav-tab[data-view="${viewName}"]`);
    if (tab && document.getElementById('viewSimulador')) {
      tab.click();
      return;
    }
    window.location.href = `/?view=${encodeURIComponent(viewName)}`;
  }

  function goToSimulatorTicker(ticker) {
    const clean = (ticker || '').trim().toUpperCase();
    if (!clean) return;
    goToView('simulador');
    const input = document.getElementById('inputFundo');
    const btn = document.getElementById('btnFetchTicker');
    if (input && btn) {
      input.value = clean;
      btn.click();
    }
  }

  function goToCarteiraSubtab(subtab) {
    goToView('carteira');
    const subBtn = document.querySelector(`.c-subtab[data-ctab="${subtab}"]`);
    if (subBtn) subBtn.click();
  }

  function renderRankList(containerId, items, metricFn) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="lp-rank-row" data-sim-fii="${item.ticker}">
        <div class="lp-rank-left">
          <span class="lp-rank-pos">${idx + 1}</span>
          <div>
            <strong>${item.ticker}</strong>
            <div style="font-size:0.72rem;color:var(--text-muted);">${(item.shortName || '').slice(0, 20)}</div>
          </div>
        </div>
        <div class="lp-rank-right">
          <div><strong>${fmtBRL.format(item.price)}</strong></div>
          <div class="val-emerald">${metricFn(item)}</div>
        </div>
      </button>
    `
      )
      .join('');

    container.querySelectorAll('[data-sim-fii]').forEach((btn) => {
      btn.addEventListener('click', () => goToSimulatorTicker(btn.dataset.simFii));
    });
  }

  async function loadLandingData() {
    // 1. Fetch live B3 quotes for featured FIIs
    const quotes = (
      await Promise.all(
        FEATURED_TICKERS.map(async (t) => {
          try {
            const res = await fetch(`/api/fii?ticker=${encodeURIComponent(t)}`);
            return res.ok ? await res.json() : null;
          } catch (_) {
            return null;
          }
        })
      )
    ).filter(Boolean);

    // Ticker strip (duplicado para efeito carrossel contínuo sem barra de rolagem)
    const strip = document.getElementById('lpTickerStrip');
    if (strip && quotes.length) {
      const itemsHtml = quotes
        .map((q) => {
          const chg = typeof q.changePct === 'number' ? q.changePct : 0;
          const cls = chg >= 0 ? 'val-emerald' : 'val-neg';
          const sign = chg > 0 ? '+' : '';
          return `
            <button type="button" class="lp-strip-item" data-sim-fii="${q.ticker}">
              <span>${q.ticker}</span>
              <span>${fmtBRL.format(q.price)}</span>
              <span class="${cls}">${sign}${fmtPct(chg)}</span>
            </button>
          `;
        })
        .join('');
      strip.innerHTML = itemsHtml + itemsHtml;
      strip.querySelectorAll('[data-sim-fii]').forEach((btn) => {
        btn.addEventListener('click', () => goToSimulatorTicker(btn.dataset.simFii));
      });
    }

    if (quotes.length) {
      const byDy12 = [...quotes].sort((a, b) => (b.dy12m || 0) - (a.dy12m || 0)).slice(0, 5);
      const byPop = quotes.slice(0, 5);
      const byDyMo = [...quotes].sort((a, b) => (b.dyMonthly || 0) - (a.dyMonthly || 0)).slice(0, 5);

      renderRankList('lpRankDy', byDy12, (x) => `${fmtPct(x.dy12m || 0)} a.a.`);
      renderRankList('lpRankPop', byPop, (x) => `Div: ${fmtBRL.format(x.lastDividend || 0)}`);
      renderRankList('lpRankOpp', byDyMo, (x) => `${fmtPct(x.dyMonthly || 0)} a.m.`);

      // Agenda de Dividendos sincronizada + Alerta visual + Filtro de categorias
      const PAYOUT_DAYS = {
        GARE11: { comDay: 30, payDay: 7 },
        MXRF11: { comDay: 30, payDay: 14 },
        HGLG11: { comDay: 30, payDay: 14 },
        XPML11: { comDay: 30, payDay: 15 },
        BTLG11: { comDay: 30, payDay: 15 },
        KNRI11: { comDay: 30, payDay: 14 },
        VISC11: { comDay: 30, payDay: 14 },
        KNCR11: { comDay: 30, payDay: 13 },
        BBAS3: { comDay: 28, payDay: 12 },
        PETR4: { comDay: 28, payDay: 20 },
        VALE3: { comDay: 28, payDay: 18 },
        ITSA4: { comDay: 28, payDay: 15 },
        TAEE11: { comDay: 28, payDay: 18 },
      };
      const now = new Date();
      const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const fmtDateBR = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      const buildAgendaItem = (q, idx = 0) => {
        const sched = PAYOUT_DAYS[q.ticker] || { comDay: 28, payDay: 10 + (idx % 10) };
        let payDt = new Date(now.getFullYear(), now.getMonth(), sched.payDay);
        if (payDt < todayMid) payDt = new Date(now.getFullYear(), now.getMonth() + 1, sched.payDay);
        const comMonth = payDt.getMonth() === 0 ? 11 : payDt.getMonth() - 1;
        const comYear = payDt.getMonth() === 0 ? payDt.getFullYear() - 1 : payDt.getFullYear();
        const maxComDay = new Date(comYear, comMonth + 1, 0).getDate();
        const comDt = new Date(comYear, comMonth, Math.min(sched.comDay, maxComDay));
        const daysLeft = Math.max(0, Math.round((payDt - todayMid) / 86400000));
        const cls = q.cls || (/^[A-Z]{4}[3456]$/.test(q.ticker) ? 'Ações' : 'FIIs');
        return { ...q, cls, comDate: fmtDateBR(comDt), payDate: fmtDateBR(payDt), daysLeft };
      };

      const extraQuotes = await Promise.all(
        ['BBAS3', 'PETR4', 'VALE3', 'ITSA4', 'TAEE11'].map(async (t) => {
          try {
            const r = await fetch(`/api/fii?ticker=${encodeURIComponent(t)}`);
            return r.ok ? await r.json() : null;
          } catch (_) {
            return null;
          }
        })
      );
      const basePool = [...quotes, ...extraQuotes.filter(Boolean)];
      const seenAgenda = new Set(basePool.map((x) => x.ticker));
      const getFullAgendaRows = () => {
        const list = [...basePool];
        (window.RENDUP_B3_CATALOG || []).slice(0, 120).forEach((it) => {
          if (!seenAgenda.has(it.t)) {
            list.push({
              ticker: it.t,
              shortName: it.n,
              cls: it.c,
              price: it.p || 0,
              lastDividend: it.c === 'FIIs' ? Number(((it.p || 10) * 0.009).toFixed(3)) : (it.c === 'Ações' ? Number(((it.p || 10) * 0.006).toFixed(3)) : 0),
              dyMonthly: it.c === 'FIIs' ? 0.9 : (it.c === 'Ações' ? 0.6 : 0),
              dy12m: it.c === 'FIIs' ? 10.8 : (it.c === 'Ações' ? 7.2 : 0),
            });
          }
        });
        return list.map((q, idx) => buildAgendaItem(q, idx)).sort((a, b) => a.daysLeft - b.daysLeft);
      };

      let lpAgendaCls = 'Todos';
      const lpAgendaSearch = document.getElementById('lpAgendaSearch');
      const renderLandingAgenda = () => {
        const q = (lpAgendaSearch?.value || '').trim().toUpperCase();
        const allRows = getFullAgendaRows();
        const filtered = allRows.filter((r) => (lpAgendaCls === 'Todos' || r.cls === lpAgendaCls) && (!q || r.ticker.includes(q) || (r.shortName || '').toUpperCase().includes(q)));
        const alertEl = document.getElementById('lpUpcomingProventosAlert');
        if (alertEl && filtered.length) {
          const topUpcoming = filtered.slice(0, 4);
          alertEl.innerHTML = `
            <div class="prov-alert-head">
              <div class="prov-alert-title-wrap">
                <span class="prov-alert-ico" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                </span>
                <div>
                  <div class="prov-alert-title">Alerta de Próximos Proventos a Pagar (B3)</div>
                  <div class="prov-alert-sub">Agenda sincronizada (${lpAgendaCls === 'Todos' ? 'FIIs, Ações e ETFs' : lpAgendaCls})</div>
                </div>
              </div>
              <span class="prov-alert-total">${filtered.length} ativos na agenda</span>
            </div>
            <div class="prov-alert-grid">
              ${topUpcoming.map((it) => {
                const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(it.ticker, it.cls) : '';
                return `
                <div class="prov-alert-item">
                  <div class="asset-ticker-cell">
                    ${ico}
                    <div>
                      <strong>${it.ticker}</strong> <span class="ticker-ac-badge">${it.cls}</span>
                      <div class="prov-alert-meta">Pag.: ${it.payDate} • Com: ${it.comDate}</div>
                    </div>
                  </div>
                  <div class="prov-alert-right">
                    <div class="prov-alert-val">${it.lastDividend ? `R$ ${it.lastDividend.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}` : '--'}</div>
                    <span class="prov-alert-badge">${it.daysLeft === 0 ? 'Paga hoje' : `Em ${it.daysLeft} dias`}</span>
                  </div>
                </div>
              `;
              }).join('')}
            </div>
          `;
        }

        const agendaBody = document.getElementById('lpAgendaBody');
        if (agendaBody) {
          agendaBody.innerHTML = filtered.slice(0, 40)
            .map(
              (r) => {
                const ico = typeof window.rendupAssetIconHtml === 'function' ? window.rendupAssetIconHtml(r.ticker, r.cls) : '';
                return `
            <tr>
              <td><div class="asset-ticker-cell">${ico}<strong>${r.ticker}</strong></div></td>
              <td class="val-muted">${r.shortName || r.ticker}</td>
              <td><span class="ticker-ac-badge">${r.cls}</span></td>
              <td>${fmtBRL.format(r.price)}</td>
              <td class="val-emerald">${r.lastDividend ? `R$ ${r.lastDividend.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}` : '--'}</td>
              <td>${r.comDate}</td>
              <td><strong>${r.payDate}</strong> <span class="prov-alert-badge">${r.daysLeft === 0 ? 'Hoje' : `${r.daysLeft}d`}</span></td>
              <td>${r.dyMonthly ? fmtPct(r.dyMonthly) : '--'}</td>
              <td class="val-emerald">${r.dy12m ? fmtPct(r.dy12m) : '--'}</td>
              <td><button type="button" class="btn-sim-link" data-sim-fii="${r.ticker}">Simular</button></td>
            </tr>
          `;
              }
            )
            .join('') || '<tr><td colspan="10" style="text-align:center;padding:18px;">Nenhum ativo encontrado.</td></tr>';
          agendaBody.querySelectorAll('[data-sim-fii]').forEach((btn) => {
            btn.addEventListener('click', () => goToSimulatorTicker(btn.dataset.simFii));
          });
        }
      };

      document.querySelectorAll('[data-lp-ag-cls]').forEach((btn) => {
        btn.addEventListener('click', () => {
          lpAgendaCls = btn.dataset.lpAgCls;
          document.querySelectorAll('[data-lp-ag-cls]').forEach((b) => b.classList.toggle('active', b === btn));
          renderLandingAgenda();
        });
      });
      if (lpAgendaSearch) lpAgendaSearch.addEventListener('input', renderLandingAgenda);
      window.addEventListener('rendup:b3catalog', renderLandingAgenda);
      renderLandingAgenda();
    }

    // 2. Fetch live SQLite portfolio preview
    try {
      const res = await fetch('/api/portfolio?id=1');
      if (res.ok) {
        const data = await res.json();
        const s = data.summary;
        document.getElementById('lpWalletPatrimonio').textContent = fmtBRL.format(s.patrimonio_total);
        document.getElementById('lpWalletVar').textContent = `Carteira ${data.portfolio.name}`;
        document.getElementById('lpWalletLucro').textContent = fmtBRL.format(s.lucro_total);
        document.getElementById('lpWalletProv').textContent = fmtBRL.format(s.proventos_12m);
        document.getElementById('lpWalletRent').textContent = `${s.rentabilidade_total_pct >= 0 ? '+' : ''}${fmtPct(s.rentabilidade_total_pct)}`;
      }
    } catch (_) {}
  }

  // Navigation bindings + Autocomplete na barra de busca da página inicial
  const searchForm = document.getElementById('lpSearchForm');
  const searchInput = document.getElementById('lpSearchInput');
  const searchSuggestions = document.getElementById('lpSearchSuggestions');
  let lpAcMatches = [];
  let lpAcIdx = -1;

  function hideLpSuggestions() {
    if (!searchSuggestions) return;
    searchSuggestions.classList.add('hidden');
    searchSuggestions.innerHTML = '';
    lpAcMatches = [];
    lpAcIdx = -1;
  }

  function renderLpSuggestions(query) {
    if (!searchSuggestions) return;
    const q = String(query || '').trim().toUpperCase();
    const b3Pool = Array.isArray(window.RENDUP_B3_CATALOG) && window.RENDUP_B3_CATALOG.length
      ? window.RENDUP_B3_CATALOG
      : FEATURED_TICKERS.map((tk) => ({ t: tk, n: `${tk} B3`, c: 'FIIs', p: 0 }));

    const filtered = b3Pool.filter((it) => {
      if (!q) return true;
      return it.t.includes(q) || (it.n || '').toUpperCase().includes(q);
    }).sort((a, b) => {
      const aEx = q && a.t === q ? 0 : 1;
      const bEx = q && b.t === q ? 0 : 1;
      if (aEx !== bEx) return aEx - bEx;
      const aPref = q && a.t.startsWith(q) ? 0 : 1;
      const bPref = q && b.t.startsWith(q) ? 0 : 1;
      if (aPref !== bPref) return aPref - bPref;
      return (b.v || 0) - (a.v || 0);
    });

    lpAcMatches = q ? filtered.slice(0, 150) : filtered.slice(0, 20);
    lpAcIdx = lpAcMatches.length ? 0 : -1;
    if (!lpAcMatches.length) {
      hideLpSuggestions();
      return;
    }

    searchSuggestions.innerHTML = '';
    lpAcMatches.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ticker-ac-item' + (idx === lpAcIdx ? ' active' : '');
      btn.setAttribute('role', 'option');
      const iconHtml = typeof window.rendupAssetIconHtml === 'function'
        ? window.rendupAssetIconHtml(item.t, item.c)
        : '';
      const priceStr = item.p > 0 ? fmtBRL.format(item.p) : '';
      btn.innerHTML = `<span class="ticker-ac-left">${iconHtml}<span class="ticker-ac-main"><span class="ticker-ac-ticker">${item.t}</span><span class="ticker-ac-name">${item.n || item.t}</span></span></span><span class="lp-ac-right">${priceStr ? `<span class="lp-ac-price">${priceStr}</span>` : ''}<span class="ticker-ac-badge">${item.c || 'B3'}</span></span>`;
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        searchInput.value = item.t;
        hideLpSuggestions();
        goToSimulatorTicker(item.t);
      });
      searchSuggestions.appendChild(btn);
    });
    searchSuggestions.classList.remove('hidden');
  }

  if (searchForm && searchInput) {
    searchInput.addEventListener('input', () => renderLpSuggestions(searchInput.value));
    searchInput.addEventListener('focus', () => renderLpSuggestions(searchInput.value));
    searchInput.addEventListener('keydown', (e) => {
      if (!searchSuggestions || searchSuggestions.classList.contains('hidden') || !lpAcMatches.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        lpAcIdx = (lpAcIdx + 1) % lpAcMatches.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        lpAcIdx = (lpAcIdx - 1 + lpAcMatches.length) % lpAcMatches.length;
      } else if (e.key === 'Enter' && lpAcIdx >= 0) {
        e.preventDefault();
        const chosen = lpAcMatches[lpAcIdx];
        searchInput.value = chosen.t;
        hideLpSuggestions();
        goToSimulatorTicker(chosen.t);
        return;
      } else if (e.key === 'Escape') {
        hideLpSuggestions();
        return;
      } else {
        return;
      }
      searchSuggestions.querySelectorAll('.ticker-ac-item').forEach((el, i) => el.classList.toggle('active', i === lpAcIdx));
    });
    searchInput.addEventListener('blur', () => setTimeout(hideLpSuggestions, 150));

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hideLpSuggestions();
      const val = searchInput.value.trim().toUpperCase();
      if (val) goToSimulatorTicker(val);
    });
  }

  document.querySelectorAll('[data-go-view]').forEach((el) => {
    el.addEventListener('click', () => goToView(el.dataset.goView));
  });

  document.querySelectorAll('[data-go-carteira]').forEach((el) => {
    el.addEventListener('click', () => goToCarteiraSubtab(el.dataset.goCarteira));
  });

  loadLandingData();
})();
