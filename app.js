(function(){
  "use strict";

  const DATA = window.RIFTBOUND_DATA;

  const DOMAIN_NAMES = {
    fury:"Fury", calm:"Calm", mind:"Mind", body:"Body", chaos:"Chaos", order:"Order"
  };

  const SEAL_SHAPES = {
    fury:   `<circle cx="50" cy="50" r="18" fill="currentColor"/><path d="M50 8 L58 38 L88 50 L58 62 L50 92 L42 62 L12 50 L42 38 Z" fill="currentColor" opacity="0.45"/>`,
    calm:   `<path d="M50 6 C72 22 72 78 50 94 C28 78 28 22 50 6 Z" fill="currentColor"/>`,
    mind:   `<circle cx="38" cy="50" r="26" fill="currentColor" opacity="0.55"/><path d="M76 18 C60 18 48 34 48 50 C48 66 60 82 76 82 C64 70 58 60 58 50 C58 40 64 30 76 18 Z" fill="currentColor"/>`,
    body:   `<rect x="26" y="26" width="48" height="48" rx="6" fill="currentColor" transform="rotate(45 50 50)"/>`,
    chaos:  `<polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="currentColor"/>`,
    order:  `<path d="M50 4 L84 22 L72 90 L28 90 L16 22 Z" fill="currentColor"/>`
  };

  function sealSVG(domain, extraStyle){
    return `<svg viewBox="0 0 100 100" style="color:var(--${domain})">${SEAL_SHAPES[domain]}</svg>`;
  }

  // ---------------------------------------------------------
  // Build navigation
  // ---------------------------------------------------------
  const navScroll = document.getElementById('navScroll');
  const content = document.getElementById('content');

  function buildNav(){
    let html = `
      <button class="nav-item" data-page="overview" id="navOverview">
        <span class="nav-dot" style="--dot:var(--order); --dot-dim:var(--order-dim);"></span>
        <span>Colpo d'Occhio</span>
      </button>
      <div class="nav-group-label">Sezioni del Regolamento</div>
    `;
    DATA.forEach(section => {
      html += `
        <button class="nav-item" data-page="${section.id}">
          <span class="nav-dot" style="--dot:var(--${section.domain}); --dot-dim:var(--${section.domain}-dim);"></span>
          <span>${section.title}</span>
          <span class="nav-item-num">${section.num}</span>
        </button>
      `;
    });
    navScroll.innerHTML = html;
  }

  // ---------------------------------------------------------
  // Render a single section page
  // ---------------------------------------------------------
  function renderSectionPage(section){
    let blocksHtml = section.blocks.map((b, i) => {
      const openClass = b.open ? 'open' : '';
      const anchorAttr = b.anchor ? `id="rule-${section.id}-${b.anchor}"` : '';
      return `
        <div class="rule-block ${openClass}" data-block-index="${i}" ${anchorAttr}>
          <button class="rule-trigger" data-toggle>
            <span class="rule-num" style="color:var(--${section.domain}); background:var(--${section.domain}-dim);">${b.num}</span>
            <span class="rule-trigger-title">${b.title}</span>
            <svg class="rule-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="rule-body">
            <div class="rule-body-inner">${b.html}</div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="page-header">
        <div class="page-eyebrow" style="color:var(--${section.domain});">
          <svg class="seal-mini" viewBox="0 0 100 100" style="color:var(--${section.domain})">${SEAL_SHAPES[section.domain]}</svg>
          Regole ${section.range} · Dominio ${DOMAIN_NAMES[section.domain]}
        </div>
        <h2>${section.title}</h2>
        <p class="page-desc">${section.desc}</p>
      </div>
      <div class="rule-list">${blocksHtml}</div>
      <div class="content-footer">Riftbound Core Rules — Ultimo aggiornamento testo originale: 02/06/2025</div>
    `;
  }

  // ---------------------------------------------------------
  // Render overview ("colpo d'occhio")
  // ---------------------------------------------------------
  function renderOverview(){
    const domainCardsHtml = Object.keys(DOMAIN_NAMES).map(d => `
      <div class="domain-card" style="background:var(--${d}-dim); border-color:var(--${d});">
        <svg class="dc-icon" viewBox="0 0 100 100" style="color:var(--${d})">${SEAL_SHAPES[d]}</svg>
        <div class="dc-name" style="color:var(--${d});">${DOMAIN_NAMES[d]}</div>
        <div class="dc-meta">Dominio di gioco</div>
      </div>
    `).join('');

    const phases = ["Awaken","Beginning","Channel","Draw","Action","End of Turn"];
    const phaseFlowHtml = phases.map((p,i) => `
      <div class="phase-step"><span class="ps-num">${i+1}</span>${p}</div>
      ${i < phases.length-1 ? `<div class="phase-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg></div>` : ''}
    `).join('');

    const jumpCardsHtml = DATA.map(s => `
      <button class="jump-card" data-page="${s.id}">
        <svg class="jc-seal" viewBox="0 0 100 100" style="color:var(--${s.domain})">${SEAL_SHAPES[s.domain]}</svg>
        <div>
          <div class="jc-title">${s.title}</div>
          <div class="jc-range">Regole ${s.range}</div>
        </div>
      </button>
    `).join('');

    return `
      <div class="page-header">
        <div class="page-eyebrow" style="color:var(--order);">
          <svg class="seal-mini" viewBox="0 0 100 100" style="color:var(--order)">${SEAL_SHAPES.order}</svg>
          Panoramica Generale
        </div>
        <h2>Colpo d'Occhio su Riftbound</h2>
        <p class="page-desc">I valori chiave della partita, prima di entrare nel dettaglio di ogni sezione. Usa la barra di ricerca in alto per trovare qualsiasi regola, keyword o termine.</p>
      </div>

      <div class="overview-grid">
        <div class="stat-card">
          <div class="sc-label">Main Deck</div>
          <div class="sc-value">40+ carte</div>
          <div class="sc-sub">Units, Gear, Spells + 1 Chosen Champion</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Rune Deck</div>
          <div class="sc-value">12 Rune</div>
          <div class="sc-sub">Stessa Domain Identity del Chosen Champion</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Copie massime</div>
          <div class="sc-value">3 per nome</div>
          <div class="sc-sub">+ max 3 carte Signature totali</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Pesca iniziale</div>
          <div class="sc-value">4 carte</div>
          <div class="sc-sub">Poi Mulligan: scarta fino a 2, pesca, Recycle</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Channel per turno</div>
          <div class="sc-value">2 Rune</div>
          <div class="sc-sub">Dalla cima del Rune Deck</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Pesca per turno</div>
          <div class="sc-value">1 carta</div>
          <div class="sc-sub">Nella Draw Phase</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Victory Score 1v1</div>
          <div class="sc-value">8 punti</div>
          <div class="sc-sub">11 punti in modalità 2v2</div>
        </div>
        <div class="stat-card">
          <div class="sc-label">Mighty</div>
          <div class="sc-value">Might ≥ 5</div>
          <div class="sc-sub">Soglia per essere considerata "Mighty"</div>
        </div>
      </div>

      <h3 style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:12px; color:var(--text-primary);">I Sei Domini</h3>
      <div class="domain-grid">${domainCardsHtml}</div>

      <h3 style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:12px; color:var(--text-primary);">Fasi del Turno in Sequenza</h3>
      <div class="phase-flow">${phaseFlowHtml}</div>

      <h3 style="font-family:var(--font-display); font-size:1.15rem; margin-bottom:12px; color:var(--text-primary);">Vai a una Sezione</h3>
      <div class="section-jump-grid">${jumpCardsHtml}</div>

      <div class="content-footer">Riftbound Core Rules — Traduzione italiana non ufficiale · Ultimo aggiornamento testo originale: 02/06/2025</div>
    `;
  }

  // ---------------------------------------------------------
  // Page navigation
  // ---------------------------------------------------------
  let currentPage = 'overview';

  function goToPage(pageId, ruleAnchor){
    currentPage = pageId;
    if(pageId === 'overview'){
      content.innerHTML = renderOverview();
    } else {
      const section = DATA.find(s => s.id === pageId);
      if(!section) return;
      content.innerHTML = renderSectionPage(section);
    }
    attachContentListeners();
    updateActiveNav();
    window.scrollTo({top:0, behavior:'instant' in window ? 'instant' : 'auto'});
    content.scrollTop = 0;

    if(ruleAnchor){
      setTimeout(() => {
        const el = document.getElementById(`rule-${pageId}-${ruleAnchor}`);
        if(el){
          const block = el.closest('.rule-block');
          if(block && !block.classList.contains('open')){
            block.classList.add('open');
          }
          el.scrollIntoView({behavior:'smooth', block:'start'});
          el.style.transition = 'box-shadow 0.3s ease';
          el.style.boxShadow = '0 0 0 2px var(--order)';
          setTimeout(() => { el.style.boxShadow = 'none'; }, 1500);
        }
      }, 60);
    }

    closeMobileSidebar();
  }

  function updateActiveNav(){
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === currentPage);
      const dot = item.querySelector('.nav-dot');
      if(item.dataset.page === currentPage && dot){
        item.style.setProperty('--dot', dot.style.getPropertyValue('--dot'));
      }
    });
  }

  function attachContentListeners(){
    // accordion toggles
    document.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const block = btn.closest('.rule-block');
        block.classList.toggle('open');
      });
    });
    // jump cards (overview -> section)
    document.querySelectorAll('.jump-card').forEach(card => {
      card.addEventListener('click', () => goToPage(card.dataset.page));
    });
    // see-also buttons embedded in rule text
    document.querySelectorAll('.see-also-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        goToPage(btn.dataset.jump, btn.dataset.rule);
      });
    });
  }

  // nav clicks (delegated, since nav is built once)
  navScroll.addEventListener('click', (e) => {
    const item = e.target.closest('.nav-item');
    if(item) goToPage(item.dataset.page);
  });
  // Nota: il click su "Colpo d'Occhio" è già gestito dalla delega su navScroll sopra.

  // ---------------------------------------------------------
  // Mobile sidebar
  // ---------------------------------------------------------
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const menuToggle = document.getElementById('menuToggle');

  function openMobileSidebar(){
    sidebar.classList.add('open');
    sidebarBackdrop.classList.add('show');
  }
  function closeMobileSidebar(){
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('show');
  }
  menuToggle.addEventListener('click', openMobileSidebar);
  sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  // ---------------------------------------------------------
  // Full-text search
  // ---------------------------------------------------------
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchClear = document.getElementById('searchClear');

  // Build a flat searchable index: one entry per rule block
  const SEARCH_INDEX = [];
  DATA.forEach(section => {
    section.blocks.forEach(block => {
      const plainText = (block.title + ' ' + block.html)
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      SEARCH_INDEX.push({
        sectionId: section.id,
        sectionTitle: section.title,
        domain: section.domain,
        blockNum: block.num,
        blockTitle: block.title,
        anchor: block.anchor || null,
        text: plainText,
        textLower: plainText.toLowerCase()
      });
    });
  });

  function escapeRegex(str){
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightSnippet(text, query){
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if(idx === -1) return text.slice(0, 140) + (text.length > 140 ? '…' : '');
    const start = Math.max(0, idx - 50);
    const end = Math.min(text.length, idx + query.length + 90);
    let snippet = text.slice(start, end);
    if(start > 0) snippet = '…' + snippet;
    if(end < text.length) snippet = snippet + '…';
    const re = new RegExp(escapeRegex(query), 'ig');
    snippet = snippet.replace(re, m => `<mark>${m}</mark>`);
    return snippet;
  }

  function runSearch(query){
    const q = query.trim().toLowerCase();
    if(q.length < 2){
      searchResults.classList.remove('show');
      searchResults.innerHTML = '';
      return;
    }
    const matches = SEARCH_INDEX.filter(entry => entry.textLower.includes(q));

    if(matches.length === 0){
      searchResults.innerHTML = `<div class="search-empty">Nessun risultato per &ldquo;${query}&rdquo;</div>`;
      searchResults.classList.add('show');
      return;
    }

    const html = matches.slice(0, 25).map(m => `
      <button class="search-result-item" data-section="${m.sectionId}" data-anchor="${m.anchor || ''}">
        <div class="srt-section" style="--dot:var(--${m.domain});"><span class="sd"></span>${m.sectionTitle} · ${m.blockNum}</div>
        <div class="srt-title">${m.blockTitle}</div>
        <div>${highlightSnippet(m.text, query)}</div>
      </button>
    `).join('');
    searchResults.innerHTML = html;
    searchResults.classList.add('show');
  }

  searchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    searchClear.classList.toggle('show', val.length > 0);
    runSearch(val);
  });

  searchInput.addEventListener('focus', () => {
    if(searchInput.value.trim().length >= 2) runSearch(searchInput.value);
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchClear.classList.remove('show');
    searchResults.classList.remove('show');
    searchInput.focus();
  });

  searchResults.addEventListener('click', (e) => {
    const item = e.target.closest('.search-result-item');
    if(!item) return;
    const sectionId = item.dataset.section;
    const anchor = item.dataset.anchor;
    goToPage(sectionId, anchor || null);
    searchResults.classList.remove('show');
    searchInput.blur();
  });

  document.addEventListener('click', (e) => {
    if(!e.target.closest('.search-wrap')){
      searchResults.classList.remove('show');
    }
  });

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
      searchResults.classList.remove('show');
      searchInput.blur();
    }
    if((e.key === '/' ) && document.activeElement !== searchInput){
      e.preventDefault();
      searchInput.focus();
    }
  });

  // ---------------------------------------------------------
  // Init
  // ---------------------------------------------------------
  buildNav();
  goToPage('overview');

  // ---------------------------------------------------------
  // Service worker registration (offline support)
  // ---------------------------------------------------------
  if('serviceWorker' in navigator){
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
