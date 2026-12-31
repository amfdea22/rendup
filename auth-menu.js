(() => {
  const btnAuthOpen = document.getElementById('btnAuthOpen');
  const btnAuthOpenLabel = document.getElementById('btnAuthOpenLabel');
  const btnHamburger = document.getElementById('btnHamburgerUser');
  const userDrawer = document.getElementById('userDrawerMenu');
  const navUnreadDot = document.getElementById('navUnreadDot');
  const navUserAvatarImg = document.getElementById('navUserAvatarImg');
  const navUserAvatarFallback = document.getElementById('navUserAvatarFallback');
  const userNotifBadge = document.getElementById('userNotifBadge');
  const udmUserInfo = document.getElementById('udmUserInfo');
  const udmUserSub = document.getElementById('udmUserSub');
  const udmAuthFooterBtn = document.getElementById('udmAuthFooterBtn');
  const udmAuthFooterLabel = document.getElementById('udmAuthFooterLabel');

  const modalAuth = document.getElementById('modalAuth');
  const btnCloseAuthModal = document.getElementById('btnCloseAuthModal');
  const authModeTabs = Array.from(document.querySelectorAll('.auth-mode-tab[data-auth-tab]'));
  const formLogin = document.getElementById('formAuthLogin');
  const formRegister = document.getElementById('formAuthRegister');
  const authFeedback = document.getElementById('authFeedback');
  const btnGoogleLogin = document.getElementById('btnGoogleLogin');
  const googleGsiMount = document.getElementById('googleGsiMount');
  const googleSetupGuide = document.getElementById('googleSetupGuide');
  const inputGoogleClientId = document.getElementById('inputGoogleClientId');
  const btnSaveGoogleClientId = document.getElementById('btnSaveGoogleClientId');
  const hubRoot = document.getElementById('hubToolRoot');

  if (!btnHamburger || !userDrawer || !modalAuth) return;

  const state = {
    authenticated: false,
    user: null,
    googleClientId: '',
    unreadNotifications: 0,
    gsiLoaded: false,
    pendingAvatar: null,
  };

  const BR_STATES = [
    ['AC', 'Acre', ['Rio Branco', 'Cruzeiro do Sul']],
    ['AL', 'Alagoas', ['Maceió', 'Arapiraca']],
    ['AP', 'Amapá', ['Macapá', 'Santana']],
    ['AM', 'Amazonas', ['Manaus', 'Parintins']],
    ['BA', 'Bahia', ['Salvador', 'Feira de Santana', 'Vitória da Conquista', 'Camaçari']],
    ['CE', 'Ceará', ['Fortaleza', 'Caucaia', 'Juazeiro do Norte', 'Sobral']],
    ['DF', 'Distrito Federal', ['Brasília']],
    ['ES', 'Espírito Santo', ['Vitória', 'Vila Velha', 'Serra', 'Cariacica']],
    ['GO', 'Goiás', ['Goiânia', 'Aparecida de Goiânia', 'Anápolis']],
    ['MA', 'Maranhão', ['São Luís', 'Imperatriz']],
    ['MT', 'Mato Grosso', ['Cuiabá', 'Várzea Grande', 'Rondonópolis']],
    ['MS', 'Mato Grosso do Sul', ['Campo Grande', 'Dourados']],
    ['MG', 'Minas Gerais', ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Juiz de Fora', 'Betim']],
    ['PA', 'Pará', ['Belém', 'Ananindeua', 'Santarém']],
    ['PB', 'Paraíba', ['João Pessoa', 'Campina Grande']],
    ['PR', 'Paraná', ['Curitiba', 'Londrina', 'Maringá', 'Cascavel']],
    ['PE', 'Pernambuco', ['Recife', 'Jaboatão dos Guararapes', 'Olinda', 'Caruaru', 'Petrolina', 'Paulista']],
    ['PI', 'Piauí', ['Teresina', 'Parnaíba']],
    ['RJ', 'Rio de Janeiro', ['Rio de Janeiro', 'Niterói', 'São Gonçalo', 'Duque de Caxias', 'Campos dos Goytacazes']],
    ['RN', 'Rio Grande do Norte', ['Natal', 'Mossoró', 'Parnamirim']],
    ['RS', 'Rio Grande do Sul', ['Porto Alegre', 'Caxias do Sul', 'Pelotas', 'Canoas']],
    ['RO', 'Rondônia', ['Porto Velho', 'Ji-Paraná']],
    ['RR', 'Roraima', ['Boa Vista']],
    ['SC', 'Santa Catarina', ['Florianópolis', 'Joinville', 'Blumenau', 'São José']],
    ['SP', 'São Paulo', ['São Paulo', 'Campinas', 'Guarulhos', 'São Bernardo do Campo', 'Santos', 'Sorocaba', 'Ribeirão Preto']],
    ['SE', 'Sergipe', ['Aracaju', 'Nossa Senhora do Socorro']],
    ['TO', 'Tocantins', ['Palmas', 'Araguaína']],
  ];

  const BROKERS = [
    'XP Investimentos', 'Rico', 'Clear Corretora', 'BTG Pactual', 'NuInvest / Nubank',
    'Banco Inter', 'Ágora Investimentos', 'Toro Investimentos', 'Genial Investimentos',
    'Itaú Íon', 'Santander Corretora', 'Safra Corretora', 'Avenue', 'Nomad', 'Outra',
  ];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showFeedback(msg, isOk = false) {
    if (!authFeedback) return;
    authFeedback.textContent = msg;
    authFeedback.className = `auth-feedback ${isOk ? 'ok' : 'err'}`;
    authFeedback.classList.remove('hidden');
  }

  function clearFeedback() {
    if (!authFeedback) return;
    authFeedback.textContent = '';
    authFeedback.className = 'auth-feedback hidden';
  }

  function closeOtherMenus() {
    const fiisMenu = document.getElementById('fiisMegaMenu');
    const explorarMenu = document.getElementById('explorarMegaMenu');
    const btnFiis = document.getElementById('btnFiisMega');
    const btnAcoes = document.getElementById('btnAcoesMega');
    const btnExp = document.getElementById('btnExplorarMega');
    if (fiisMenu) fiisMenu.classList.add('hidden');
    if (explorarMenu) explorarMenu.classList.add('hidden');
    if (btnFiis) btnFiis.setAttribute('aria-expanded', 'false');
    if (btnAcoes) btnAcoes.setAttribute('aria-expanded', 'false');
    if (btnExp) btnExp.setAttribute('aria-expanded', 'false');
  }

  function closeUserDrawer() {
    userDrawer.classList.add('hidden');
    btnHamburger.setAttribute('aria-expanded', 'false');
  }

  function toggleUserDrawer() {
    const willOpen = userDrawer.classList.contains('hidden');
    if (willOpen) {
      closeOtherMenus();
      userDrawer.classList.remove('hidden');
      btnHamburger.setAttribute('aria-expanded', 'true');
    } else {
      closeUserDrawer();
    }
  }

  function setAuthMode(mode) {
    clearFeedback();
    authModeTabs.forEach((t) => t.classList.toggle('active', t.dataset.authTab === mode));
    if (formLogin) formLogin.classList.toggle('hidden', mode !== 'login');
    if (formRegister) formRegister.classList.toggle('hidden', mode !== 'register');
  }

  function openAuthModal(mode = 'login') {
    closeUserDrawer();
    closeOtherMenus();
    setAuthMode(mode);
    if (googleSetupGuide) googleSetupGuide.classList.add('hidden');
    if (inputGoogleClientId && state.googleClientId) {
      inputGoogleClientId.value = state.googleClientId;
    }
    modalAuth.classList.remove('hidden');
  }
  window.openAuthModal = openAuthModal;

  function closeAuthModal() {
    modalAuth.classList.add('hidden');
    clearFeedback();
  }

  function updateAuthUI() {
    const u = state.user;
    if (btnAuthOpen && btnAuthOpenLabel) {
      if (state.authenticated && u) {
        const shortName = String(u.name || '').trim().split(/\s+/)[0] || 'Conta';
        btnAuthOpenLabel.textContent = shortName;
        btnAuthOpen.classList.add('signed-in');
        btnAuthOpen.title = `Conectado como ${u.name}`;
      } else {
        btnAuthOpenLabel.textContent = 'Entrar';
        btnAuthOpen.classList.remove('signed-in');
        btnAuthOpen.title = 'Entrar na conta RendUP';
      }
    }

    if (udmUserInfo && udmUserSub) {
      if (state.authenticated && u) {
        udmUserInfo.textContent = u.name;
        udmUserSub.textContent = u.email + (u.auth_provider === 'google' ? ' • Google' : '');
      } else {
        udmUserInfo.textContent = 'Entrar na RendUP';
        udmUserSub.textContent = 'Clique para acessar com e-mail ou Google';
      }
    }

    if (udmAuthFooterBtn && udmAuthFooterLabel) {
      if (state.authenticated) {
        udmAuthFooterLabel.textContent = 'Sair';
        udmAuthFooterBtn.dataset.userAct = 'logout';
      } else {
        udmAuthFooterLabel.textContent = 'Entrar / Cadastrar';
        udmAuthFooterBtn.dataset.userAct = 'open-login';
      }
    }

    const unread = Number(state.unreadNotifications || 0);
    if (userNotifBadge) {
      userNotifBadge.textContent = String(unread);
      userNotifBadge.classList.toggle('hidden', unread <= 0);
    }
    if (navUnreadDot) {
      navUnreadDot.classList.toggle('hidden', unread <= 0);
    }

    const av = u?.avatar_url || '';
    if (navUserAvatarImg && navUserAvatarFallback) {
      if (av) {
        navUserAvatarImg.src = av;
        navUserAvatarImg.classList.remove('hidden');
        navUserAvatarFallback.classList.add('hidden');
      } else {
        navUserAvatarImg.removeAttribute('src');
        navUserAvatarImg.classList.add('hidden');
        navUserAvatarFallback.classList.remove('hidden');
      }
    }
  }

  function mountGoogleButton() {
    if (!state.googleClientId || !googleGsiMount) return;
    if (window.google?.accounts?.id) {
      initGsi();
      return;
    }
    if (state.gsiLoaded) return;
    state.gsiLoaded = true;
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    s.onload = () => initGsi();
    s.onerror = () => {
      state.gsiLoaded = false;
    };
    document.head.appendChild(s);
  }

  function initGsi() {
    if (!window.google?.accounts?.id || !state.googleClientId || !googleGsiMount) return;
    try {
      window.google.accounts.id.initialize({
        client_id: state.googleClientId,
        callback: async (resp) => {
          if (!resp?.credential) return;
          try {
            const res = await fetch('/api/auth/google', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ credential: resp.credential }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Erro ao autenticar com Google.');
            await refreshAuthState();
            closeAuthModal();
          } catch (err) {
            showFeedback(err.message);
          }
        },
      });
      googleGsiMount.innerHTML = '';
      const gsiWidth = Math.min(350, Math.max(240, window.innerWidth - 76));
      window.google.accounts.id.renderButton(googleGsiMount, {
        theme: 'outline',
        size: 'large',
        width: gsiWidth,
        text: 'continue_with',
        locale: 'pt-BR',
      });
      googleGsiMount.classList.remove('hidden');
      if (btnGoogleLogin) btnGoogleLogin.classList.add('hidden');
    } catch (_) {}
  }

  async function refreshAuthState() {
    try {
      const res = await fetch('/api/auth/me');
      if (!res.ok) return;
      const data = await res.json();
      state.authenticated = Boolean(data.authenticated);
      state.user = data.user || null;
      state.googleClientId = data.google_client_id || '';
      state.unreadNotifications = Number(data.unread_notifications || 0);
      updateAuthUI();
      if (state.googleClientId) {
        mountGoogleButton();
      } else {
        if (googleGsiMount) googleGsiMount.classList.add('hidden');
        if (btnGoogleLogin) btnGoogleLogin.classList.remove('hidden');
      }
    } catch (_) {}
  }

  // ==================== FERRAMENTAS DO MENU DO USUÁRIO ====================
  function renderIndiqueTool() {
    if (!hubRoot) return;
    window._activeMenuOwner = null;
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const code = state.user?.referral_code || 'RENDUP-CONVIDA';
    const shareUrl = `${window.location.origin}/?ref=${encodeURIComponent(code)}`;
    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Conta • Programa de Indicação</span>
            <h1>Indique e Ganhe no RendUP</h1>
            <p>Compartilhe seu link exclusivo com amigos investidores e desbloqueie recursos avançados de carteira e alertas.</p>
          </div>
          <button type="button" class="btn-secondary btn-sm" id="btnBackFromIndique">Voltar à Carteira</button>
        </div>
      </div>
      <div class="card" style="margin-bottom:16px;">
        <h3 style="margin-top:0;">Seu código de convite</h3>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <input id="indiqueLinkInput" type="text" readonly value="${esc(shareUrl)}" style="flex:1;min-width:240px;padding:10px 12px;border-radius:8px;border:1px solid var(--border-subtle);background:var(--bg-elevated);color:var(--text-primary);font-weight:600;" />
          <button type="button" id="btnCopyIndique" class="btn-primary">Copiar Link</button>
        </div>
        <p id="indiqueCopyStatus" style="margin:10px 0 0;font-size:0.84rem;color:var(--text-secondary);">Código ativo: <strong>${esc(code)}</strong></p>
      </div>
    `;
    document.getElementById('btnBackFromIndique')?.addEventListener('click', () => window.switchMainView?.('carteira'));
    document.getElementById('btnCopyIndique')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shareUrl);
        document.getElementById('indiqueCopyStatus').textContent = 'Link copiado para a área de transferência.';
      } catch (_) {
        document.getElementById('indiqueLinkInput')?.select();
      }
    });
  }

  async function renderNotificationsTool() {
    if (!hubRoot) return;
    window._activeMenuOwner = null;
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    let list = [];
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) list = await res.json();
    } catch (_) {}
    hubRoot.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Conta • Alertas B3</span>
            <h1>Notificações</h1>
            <p>Avisos de Data Com, proventos, metas de patrimônio e novidades da sua conta RendUP.</p>
          </div>
          <button type="button" id="btnMarkAllRead" class="btn-primary btn-sm">Marcar todas como lidas</button>
        </div>
      </div>
      <div class="card">
        ${list.length ? list.map((n) => `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid var(--border-subtle);">
            <div>
              <div style="font-weight:700;color:var(--text-primary);display:flex;align-items:center;gap:8px;">
                ${n.is_read ? '' : '<span style="width:8px;height:8px;border-radius:50%;background:#f43f8e;display:inline-block;"></span>'}
                <span>${esc(n.title)}</span>
              </div>
              <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-secondary);">${esc(n.body)}</p>
            </div>
            <span style="font-size:0.75rem;color:var(--text-muted);white-space:nowrap;">${esc(n.created_at)}</span>
          </div>
        `).join('') : '<p style="color:var(--text-secondary);margin:0;">Nenhuma notificação registrada no momento.</p>'}
      </div>
    `;
    document.getElementById('btnMarkAllRead')?.addEventListener('click', async () => {
      await fetch('/api/notifications/read', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'all' }),
      });
      await refreshAuthState();
      renderNotificationsTool();
    });
  }

  function renderAccountSubnav(activeKey) {
    const items = [
      ['carteira', 'Minha Carteira'],
      ['favoritos', 'Favoritos'],
      ['conquistas', 'Minhas Conquistas'],
      ['area-pro', 'RendUP PRO'],
      ['configuracoes', 'Configurações'],
      ['suporte', 'Suporte'],
    ];
    return `
      <div class="account-subnav" aria-label="Navegação Minha Conta">
        <span class="account-subnav-title">Minha Conta</span>
        <div class="account-subnav-links">
          ${items.map(([k, lbl]) => `
            <button type="button" class="account-subnav-btn ${k === activeKey ? 'active' : ''}" data-acc-nav="${k}">${lbl}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  function bindAccountSubnav() {
    hubRoot.querySelectorAll('[data-acc-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.accNav;
        if (target === 'carteira') window.switchMainView?.('carteira');
        else if (target === 'configuracoes') renderSettingsTool();
        else if (target === 'suporte') renderSupportTool();
        else {
          window._activeMenuOwner = null;
          window.openHubTool?.(target);
        }
      });
    });
  }

  function formatBrPhone(raw) {
    const d = String(raw || '').replace(/\D/g, '').slice(0, 11);
    if (!d) return '';
    if (d.length <= 2) return `(${d}`;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }

  function formatCpfCnpj(raw) {
    const d = String(raw || '').replace(/\D/g, '').slice(0, 14);
    if (d.length <= 11) {
      return d
        .replace(/^(\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d)/, '.$1-$2');
    }
    return d
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }

  function resizeImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Falha ao ler arquivo de imagem.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Arquivo não é uma imagem válida.'));
        img.onload = () => {
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderSettingsTool() {
    if (!hubRoot) return;
    window._activeMenuOwner = null;
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const u = state.user || {};
    state.pendingAvatar = null;
    const currentAvatar = u.avatar_url || '';
    const years = [];
    for (let y = 2026; y >= 1935; y--) years.push(String(y));

    const investedFormatted = Number(u.invested_total || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    hubRoot.innerHTML = `
      ${renderAccountSubnav('configuracoes')}
      <div class="card cfg-shell-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--border-subtle);padding-bottom:14px;margin-bottom:18px;">
          <h1 class="cfg-page-title" style="border:none;padding:0;margin:0;">Configurações</h1>
          ${state.authenticated ? '' : '<button type="button" id="btnCfgOpenLogin" class="btn-primary btn-sm">Entrar / Cadastrar para Salvar</button>'}
        </div>

        <form id="formPersonalCfg">
          <div class="cfg-section-box">
            <h2 class="cfg-section-heading">Informações Pessoais</h2>
            <div class="cfg-personal-grid">
              <div class="cfg-photo-card">
                <div id="cfgPhotoFrame" class="cfg-photo-frame" title="Clique para enviar ou alterar sua foto">
                  <img id="cfgPhotoPreview" src="${esc(currentAvatar)}" alt="Foto do perfil" class="${currentAvatar ? '' : 'hidden'}" />
                  <svg id="cfgPhotoPlaceholder" class="${currentAvatar ? 'hidden' : ''}" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <input id="cfgPhotoFile" type="file" accept="image/*" class="hidden" />
                <div class="cfg-photo-actions">
                  <button type="button" id="btnCfgChoosePhoto" class="cfg-btn-photo">${currentAvatar ? 'Alterar Foto' : 'Escolher Foto'}</button>
                  <button type="button" id="btnCfgRemovePhoto" class="cfg-btn-photo-remove ${currentAvatar ? '' : 'hidden'}">Remover Foto</button>
                </div>
              </div>

              <div class="cfg-fields-col">
                <div class="cfg-field">
                  <label for="cfgUserName">Nome</label>
                  <input id="cfgUserName" type="text" value="${esc(u.name || '')}" placeholder="Seu nome completo" />
                </div>
                <div class="cfg-field">
                  <label for="cfgUserEmail">E-mail</label>
                  <input id="cfgUserEmail" type="email" value="${esc(u.email || '')}" placeholder="seu@email.com" />
                </div>
                <div class="cfg-field">
                  <label for="cfgUserPhone">Telefone</label>
                  <input id="cfgUserPhone" type="tel" value="${esc(u.phone || '')}" placeholder="(00) 00000-0000" />
                </div>
                <div class="cfg-field">
                  <label for="cfgBirthYear">Ano de Nascimento</label>
                  <select id="cfgBirthYear">
                    <option value="">Selecione...</option>
                    ${years.map((y) => `<option value="${y}" ${(u.birth_year || '2026') === y && u.birth_year ? 'selected' : ''}>${y}</option>`).join('')}
                  </select>
                </div>
                <div class="cfg-field">
                  <label for="cfgBroker">Principal Corretora</label>
                  <select id="cfgBroker">
                    <option value="">Selecione...</option>
                    ${BROKERS.map((b) => `<option value="${esc(b)}" ${u.broker === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
                  </select>
                </div>
                <div class="cfg-field">
                  <label for="cfgInvestedTotal">Valor Total Investido</label>
                  <input id="cfgInvestedTotal" type="text" value="${esc(investedFormatted)}" placeholder="0,00" />
                </div>
                <div class="cfg-field">
                  <label for="cfgStateUf">Estado</label>
                  <select id="cfgStateUf">
                    <option value="">Selecione...</option>
                    ${BR_STATES.map(([uf, label]) => `<option value="${uf}" ${u.state_uf === uf ? 'selected' : ''}>${label} (${uf})</option>`).join('')}
                  </select>
                </div>
                <div class="cfg-field">
                  <label for="cfgCity">Cidade</label>
                  <select id="cfgCity">
                    <option value="">Selecione a cidade</option>
                  </select>
                </div>
                <div class="cfg-field">
                  <label for="cfgCpfCnpj">CPF/CNPJ</label>
                  <input id="cfgCpfCnpj" type="text" value="${esc(u.cpf_cnpj || '')}" placeholder="000.000.000-00" />
                </div>
                <div class="cfg-field">
                  <label for="cfgLanguage">Idioma</label>
                  <select id="cfgLanguage">
                    <option value="Português" ${(u.language || 'Português') === 'Português' ? 'selected' : ''}>Português</option>
                    <option value="English" ${u.language === 'English' ? 'selected' : ''}>English</option>
                    <option value="Español" ${u.language === 'Español' ? 'selected' : ''}>Español</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="cfg-actions-center">
            <button type="submit" id="btnSavePersonalCfg" class="btn-primary cfg-btn-pill-save">Salvar</button>
            <span id="cfgPersonalMsg" class="cfg-msg-status" role="status"></span>
          </div>
        </form>

        <form id="formAuthCfg">
          <div class="cfg-section-box">
            <h2 class="cfg-section-heading">Autenticação</h2>
            <div class="cfg-fields-col">
              <div class="cfg-field">
                <label for="cfgNewPass">Nova Senha <span title="Mínimo de 6 caracteres" style="cursor:help;opacity:0.75;">(mín. 6 caracteres)</span></label>
                <input id="cfgNewPass" type="password" placeholder="Digite a nova senha" minlength="6" autocomplete="new-password" />
              </div>
              <div>
                <div style="font-size:0.8rem;font-weight:700;color:var(--text-secondary);">Autenticação em duas etapas:</div>
                <div class="cfg-switch-row">
                  <label class="cfg-toggle" aria-label="Autenticação em duas etapas por e-mail">
                    <input id="cfgTwoFactor" type="checkbox" ${u.two_factor_enabled ? 'checked' : ''} />
                    <span class="cfg-toggle-slider"></span>
                  </label>
                  <span>Por e-mail. Defina uma senha para habilitar a autenticação em duas etapas.</span>
                </div>
              </div>
              <div class="cfg-field">
                <label for="cfgGoogleCid">Google OAuth Client ID (opcional)</label>
                <input id="cfgGoogleCid" type="text" value="${esc(state.googleClientId)}" placeholder="123456789-xxxx.apps.googleusercontent.com" />
              </div>
            </div>
          </div>

          <div class="cfg-actions-center" style="margin-bottom:4px;">
            <button type="submit" id="btnSaveAuthCfg" class="btn-primary cfg-btn-pill-save">Salvar Senha</button>
            <span id="cfgAuthMsg" class="cfg-msg-status" role="status"></span>
          </div>
        </form>

        <div class="cfg-section-title" style="margin-top:22px;">Backup e Sincronização da Carteira</div>
        <div class="cfg-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="font-size:0.84rem;color:var(--text-secondary);max-width:440px;">
            Exporte sua carteira completa (.json) para restaurar em outro celular ou computador sem perder lançamentos, metas e proventos.
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <button type="button" id="btnExportWalletBackup" class="btn-secondary btn-sm">Exportar Backup (.json)</button>
            <label for="inpImportWalletBackup" class="btn-primary btn-sm" style="cursor:pointer;margin:0;">Restaurar Backup</label>
            <input id="inpImportWalletBackup" type="file" accept=".json,application/json" class="hidden" />
          </div>
          <span id="cfgBackupMsg" class="cfg-msg-status" role="status" style="width:100%;"></span>
        </div>
      </div>
    `;

    bindAccountSubnav();
    document.getElementById('btnExportWalletBackup')?.addEventListener('click', () => {
      const msgEl = document.getElementById('cfgBackupMsg');
      try {
        const raw = localStorage.getItem('rendup_static_db_v1') || '{}';
        const blob = new Blob([raw], { type: 'application/json;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `rendup-carteira-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        if (msgEl) { msgEl.className = 'cfg-msg-status ok'; msgEl.textContent = 'Backup exportado com sucesso!'; }
      } catch (_) {
        if (msgEl) { msgEl.className = 'cfg-msg-status err'; msgEl.textContent = 'Erro ao exportar backup.'; }
      }
    });
    document.getElementById('inpImportWalletBackup')?.addEventListener('change', (ev) => {
      const file = ev.target.files && ev.target.files[0];
      const msgEl = document.getElementById('cfgBackupMsg');
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          if (!parsed || !Array.isArray(parsed.lancamentos)) throw new Error('invalid');
          localStorage.setItem('rendup_static_db_v1', JSON.stringify(parsed));
          if (msgEl) { msgEl.className = 'cfg-msg-status ok'; msgEl.textContent = 'Backup restaurado! Atualizando carteira...'; }
          setTimeout(() => window.location.reload(), 600);
        } catch (_) {
          if (msgEl) { msgEl.className = 'cfg-msg-status err'; msgEl.textContent = 'Arquivo JSON inválido.'; }
        }
      };
      reader.readAsText(file, 'UTF-8');
    });
    document.getElementById('btnCfgOpenLogin')?.addEventListener('click', () => openAuthModal('login'));

    const selState = document.getElementById('cfgStateUf');
    const selCity = document.getElementById('cfgCity');
    const syncCities = (selectedCity = '') => {
      if (!selCity) return;
      const uf = selState?.value || '';
      const found = BR_STATES.find(([code]) => code === uf);
      const cities = found ? [...found[2]] : [];
      if (selectedCity && !cities.includes(selectedCity)) cities.unshift(selectedCity);
      selCity.innerHTML = `<option value="">Selecione a cidade</option>` +
        cities.map((c) => `<option value="${esc(c)}" ${selectedCity === c ? 'selected' : ''}>${esc(c)}</option>`).join('');
    };
    syncCities(u.city || '');
    selState?.addEventListener('change', () => syncCities(''));

    const phoneEl = document.getElementById('cfgUserPhone');
    phoneEl?.addEventListener('input', () => {
      phoneEl.value = formatBrPhone(phoneEl.value);
    });
    const cpfEl = document.getElementById('cfgCpfCnpj');
    cpfEl?.addEventListener('input', () => {
      cpfEl.value = formatCpfCnpj(cpfEl.value);
    });

    const photoInput = document.getElementById('cfgPhotoFile');
    const photoPreview = document.getElementById('cfgPhotoPreview');
    const photoPlaceholder = document.getElementById('cfgPhotoPlaceholder');
    const btnChoose = document.getElementById('btnCfgChoosePhoto');
    const btnRemove = document.getElementById('btnCfgRemovePhoto');

    const applyPhotoPreview = (src) => {
      if (photoPreview && photoPlaceholder && btnChoose && btnRemove) {
        if (src) {
          photoPreview.src = src;
          photoPreview.classList.remove('hidden');
          photoPlaceholder.classList.add('hidden');
          btnChoose.textContent = 'Alterar Foto';
          btnRemove.classList.remove('hidden');
        } else {
          photoPreview.removeAttribute('src');
          photoPreview.classList.add('hidden');
          photoPlaceholder.classList.remove('hidden');
          btnChoose.textContent = 'Escolher Foto';
          btnRemove.classList.add('hidden');
        }
      }
    };

    document.getElementById('cfgPhotoFrame')?.addEventListener('click', () => photoInput?.click());
    btnChoose?.addEventListener('click', () => photoInput?.click());

    photoInput?.addEventListener('change', async () => {
      const file = photoInput.files?.[0];
      if (!file) return;
      const msgEl = document.getElementById('cfgPersonalMsg');
      try {
        const dataUrl = await resizeImageToDataUrl(file);
        state.pendingAvatar = dataUrl;
        applyPhotoPreview(dataUrl);
        if (state.authenticated) {
          const res = await fetch('/api/auth/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ avatar_url: dataUrl }),
          });
          if (res.ok) {
            await refreshAuthState();
            if (msgEl) {
              msgEl.className = 'cfg-msg-status ok';
              msgEl.textContent = 'Foto atualizada na barra superior e salva com sucesso.';
            }
          }
        }
      } catch (err) {
        if (msgEl) {
          msgEl.className = 'cfg-msg-status err';
          msgEl.textContent = err.message || 'Erro ao processar foto.';
        }
      }
    });

    btnRemove?.addEventListener('click', async () => {
      const msgEl = document.getElementById('cfgPersonalMsg');
      state.pendingAvatar = '';
      applyPhotoPreview('');
      if (photoInput) photoInput.value = '';
      if (state.authenticated) {
        const res = await fetch('/api/auth/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ avatar_url: '' }),
        });
        if (res.ok) {
          await refreshAuthState();
          if (msgEl) {
            msgEl.className = 'cfg-msg-status ok';
            msgEl.textContent = 'Foto removida com sucesso.';
          }
        }
      }
    });

    document.getElementById('formPersonalCfg')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msgEl = document.getElementById('cfgPersonalMsg');
      if (!state.authenticated) {
        if (msgEl) {
          msgEl.className = 'cfg-msg-status err';
          msgEl.textContent = 'Entre na sua conta para salvar suas informações pessoais.';
        }
        openAuthModal('login');
        return;
      }
      const rawInv = (document.getElementById('cfgInvestedTotal')?.value || '0').replace(/\./g, '').replace(',', '.');
      const payload = {
        name: document.getElementById('cfgUserName')?.value || '',
        email: document.getElementById('cfgUserEmail')?.value || '',
        phone: document.getElementById('cfgUserPhone')?.value || '',
        birth_year: document.getElementById('cfgBirthYear')?.value || '',
        broker: document.getElementById('cfgBroker')?.value || '',
        invested_total: parseFloat(rawInv) || 0,
        state_uf: document.getElementById('cfgStateUf')?.value || '',
        city: document.getElementById('cfgCity')?.value || '',
        cpf_cnpj: document.getElementById('cfgCpfCnpj')?.value || '',
        language: document.getElementById('cfgLanguage')?.value || 'Português',
      };
      if (state.pendingAvatar !== null) payload.avatar_url = state.pendingAvatar;
      const res = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        state.pendingAvatar = null;
        await refreshAuthState();
        if (msgEl) {
          msgEl.className = 'cfg-msg-status ok';
          msgEl.textContent = 'Informações pessoais salvas com sucesso.';
        }
      } else if (msgEl) {
        msgEl.className = 'cfg-msg-status err';
        msgEl.textContent = data.error || 'Erro ao salvar informações.';
      }
    });

    document.getElementById('formAuthCfg')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const msgEl = document.getElementById('cfgAuthMsg');
      const newPassword = document.getElementById('cfgNewPass')?.value || '';
      const twoFactor = Boolean(document.getElementById('cfgTwoFactor')?.checked);
      const googleCid = document.getElementById('cfgGoogleCid')?.value || '';

      const payload = { google_client_id: googleCid };
      if (state.authenticated) {
        payload.two_factor_enabled = twoFactor;
        if (newPassword) payload.new_password = newPassword;
      } else if (newPassword) {
        if (msgEl) {
          msgEl.className = 'cfg-msg-status err';
          msgEl.textContent = 'Entre na sua conta para definir uma senha.';
        }
        openAuthModal('login');
        return;
      }

      const res = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        const passInput = document.getElementById('cfgNewPass');
        if (passInput) passInput.value = '';
        await refreshAuthState();
        if (msgEl) {
          msgEl.className = 'cfg-msg-status ok';
          msgEl.textContent = newPassword ? 'Senha e autenticação atualizadas com sucesso.' : 'Configurações de autenticação salvas.';
        }
      } else if (msgEl) {
        msgEl.className = 'cfg-msg-status err';
        msgEl.textContent = data.error || 'Erro ao atualizar autenticação.';
      }
    });
  }

  function renderSupportTool() {
    if (!hubRoot) return;
    window._activeMenuOwner = null;
    if (typeof window.switchMainView === 'function') window.switchMainView('hub-tool');
    const faqs = [
      ['Como funciona a atualização das cotações da B3?', 'As cotações dos FIIs, ações, ETFs, BDRs e indicadores macro (Selic, CDI, IPCA) são consultados ao vivo via API B3/Yahoo e Banco Central no servidor local.'],
      ['Onde minha carteira e meus lançamentos ficam salvos?', 'Todas as carteiras, compras, vendas, proventos, metas, favoritos e contas ficam armazenados com segurança na sua conta RendUP.'],
      ['Como habilitar o login oficial com conta Google?', 'Acesse Configurações > Google OAuth Client ID e informe o Client ID gerado no Google Cloud Console para habilitar o botão oficial Google Identity Services.'],
      ['Como simular dividendos no Efeito Bola de Neve?', 'Clique em qualquer FII nos Rankings, Explorar ou Simulador para simular cotas inteiras, caixa acumulado e meta mensal automaticamente.'],
    ];
    hubRoot.innerHTML = `
      ${renderAccountSubnav('suporte')}
      <div class="card" style="margin-bottom:16px;">
        <div class="hub-head" style="margin-bottom:0;">
          <div>
            <span class="lp-badge">Conta • Ajuda</span>
            <h1>Central de Suporte RendUP</h1>
            <p>Dúvidas frequentes sobre conta, carteira, cotações ao vivo e ferramentas da plataforma.</p>
          </div>
        </div>
      </div>
      <div>
        ${faqs.map(([q, a]) => `
          <div class="card hub-acc-card">
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:6px;">${esc(q)}</div>
            <div style="font-size:0.88rem;color:var(--text-secondary);line-height:1.55;">${esc(a)}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ==================== EVENT LISTENERS ====================
  btnHamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleUserDrawer();
  });

  if (btnAuthOpen) {
    btnAuthOpen.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.authenticated) {
        toggleUserDrawer();
      } else {
        openAuthModal('login');
      }
    });
  }

  if (udmUserInfo) {
    udmUserInfo.addEventListener('click', () => {
      if (!state.authenticated) openAuthModal('login');
      else {
        closeUserDrawer();
        renderSettingsTool();
      }
    });
  }

  userDrawer.addEventListener('click', async (e) => {
    const item = e.target.closest('[data-user-act]');
    if (!item) return;
    const act = item.dataset.userAct || '';
    closeUserDrawer();

    if (act === 'view:carteira') {
      window.switchMainView?.('carteira');
    } else if (act.startsWith('tool:')) {
      window._activeMenuOwner = null;
      window.openHubTool?.(act.slice(5));
    } else if (act === 'user-tool:indique') {
      renderIndiqueTool();
    } else if (act === 'user-tool:notificacoes') {
      renderNotificationsTool();
    } else if (act === 'user-tool:configuracoes') {
      renderSettingsTool();
    } else if (act === 'user-tool:suporte') {
      renderSupportTool();
    } else if (act === 'open-login') {
      openAuthModal('login');
    } else if (act === 'logout') {
      await fetch('/api/auth/logout', { method: 'POST' });
      await refreshAuthState();
    }
  });

  document.addEventListener('click', (e) => {
    if (!userDrawer.classList.contains('hidden') && !userDrawer.contains(e.target) && !btnHamburger.contains(e.target) && (!btnAuthOpen || !btnAuthOpen.contains(e.target))) {
      closeUserDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeUserDrawer();
      if (!modalAuth.classList.contains('hidden')) closeAuthModal();
    }
  });

  if (btnCloseAuthModal) btnCloseAuthModal.addEventListener('click', closeAuthModal);
  modalAuth.addEventListener('click', (e) => {
    if (e.target === modalAuth) closeAuthModal();
  });

  authModeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setAuthMode(tab.dataset.authTab));
  });

  modalAuth.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.togglePass);
      if (!target) return;
      target.type = target.type === 'password' ? 'text' : 'password';
    });
  });

  if (btnGoogleLogin) {
    btnGoogleLogin.addEventListener('click', () => {
      clearFeedback();
      if (state.googleClientId && window.google?.accounts?.id) {
        window.google.accounts.id.prompt();
        return;
      }
      if (googleSetupGuide) googleSetupGuide.classList.toggle('hidden');
    });
  }

  if (btnSaveGoogleClientId) {
    btnSaveGoogleClientId.addEventListener('click', async () => {
      const cid = (inputGoogleClientId?.value || '').trim();
      if (!cid || !cid.includes('.apps.googleusercontent.com')) {
        showFeedback('Informe um Client ID válido terminado em .apps.googleusercontent.com.');
        return;
      }
      const res = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ google_client_id: cid }),
      });
      if (res.ok) {
        if (googleSetupGuide) googleSetupGuide.classList.add('hidden');
        showFeedback('Client ID do Google salvo! Clique no botão do Google para entrar.', true);
        await refreshAuthState();
      }
    });
  }

  if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFeedback();
      const email = document.getElementById('authLoginEmail')?.value || '';
      const password = document.getElementById('authLoginPass')?.value || '';
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Erro ao fazer login.');
        await refreshAuthState();
        closeAuthModal();
      } catch (err) {
        showFeedback(err.message);
      }
    });
  }

  if (formRegister) {
    formRegister.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFeedback();
      const name = document.getElementById('authRegName')?.value || '';
      const email = document.getElementById('authRegEmail')?.value || '';
      const password = document.getElementById('authRegPass')?.value || '';
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Erro ao criar conta.');
        await refreshAuthState();
        closeAuthModal();
      } catch (err) {
        showFeedback(err.message);
      }
    });
  }

  refreshAuthState();
})();
