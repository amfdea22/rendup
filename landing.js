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

      // Agenda de Dividendos
      const agendaBody = document.getElementById('lpAgendaBody');
      if (agendaBody) {
        agendaBody.innerHTML = quotes
          .map(
            (q) => `
          <tr>
            <td><strong>${q.ticker}</strong></td>
            <td class="val-muted">${q.shortName || q.ticker}</td>
            <td>${fmtBRL.format(q.price)}</td>
            <td class="val-emerald">${q.lastDividend ? `R$ ${q.lastDividend.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}` : '--'}</td>
            <td>${q.dyMonthly ? fmtPct(q.dyMonthly) : '--'}</td>
            <td class="val-emerald">${q.dy12m ? fmtPct(q.dy12m) : '--'}</td>
            <td><button type="button" class="btn-sim-link" data-sim-fii="${q.ticker}">Simular</button></td>
          </tr>
        `
          )
          .join('');
        agendaBody.querySelectorAll('[data-sim-fii]').forEach((btn) => {
          btn.addEventListener('click', () => goToSimulatorTicker(btn.dataset.simFii));
        });
      }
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

    lpAcMatches = filtered.slice(0, 10);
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
