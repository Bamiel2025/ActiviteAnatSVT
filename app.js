/**
 * CONTRÔLEUR UNIFIÉ DES ACTIVITÉS SVT CYCLE 4 (5e, 4e, 3e)
 * 4 onglets : 1. Problématique · 2. Activité & Documents · 3. Modèle 3D ciblé · 🔒 4. Correction
 * Double parcours (Guidé Q1→Q3 / Tâche complexe), évaluation critériée /5 (Tentative 1 → Relance → Tentative 2),
 * sauvegarde locale, envoi sécurisé vers Google Sheet dédié (sans exposer d'URL ni de bouton de réglage aux élèves).
 */
(function (global) {
  'use strict';

  const PENDING_KEY = 'svt_cycle4_pending_v1';

  // URL Apps Script dédiée aux activités SVT Cycle 4 (fournie via gs_endpoint.js,
  // en écriture seule et jamais affichée dans l'interface élève).
  const EMBEDDED_GS_URL = '';

  function getGsUrl() {
    const cfg = global.SVT_ACT_CONFIG || {};
    return String(cfg.gsUrl || EMBEDDED_GS_URL || '').trim();
  }

  function makeIdEnvoi() {
    return 'svt_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function formatNow() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  }

  function getClassOptions(niveau) {
    const groups = [
      { label: '5e', items: ['5eme1', '5eme2', '5eme3', '5eme4', '5eme5', '5eme6', '5eme7'] },
      { label: '4e', items: ['4eme1', '4eme2', '4eme3', '4eme4', '4eme5', '4eme6', '4eme7'] },
      { label: '3e', items: ['3eme1', '3eme2', '3eme3', '3eme4', '3eme5', '3eme6', '3eme7'] }
    ];
    // Mettre le niveau de l'activité en premier
    groups.sort((a, b) => (a.label === niveau ? -1 : b.label === niveau ? 1 : 0));
    return groups.map(g =>
      `<optgroup label="Classes de ${g.label}">${g.items.map(c => `<option value="${c}">${c.replace('eme', 'e ')}</option>`).join('')}</optgroup>`
    ).join('');
  }

  async function postToGoogleSheet(payload) {
    const url = getGsUrl();
    if (!url) {
      return { ok: false, localOnly: true, msg: 'Copie évaluée et enregistrée sur cet appareil (Google Sheet non encore relié).' };
    }

    const body = JSON.stringify(payload);
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body
        });
        if (res.ok) {
          let data = {};
          try { data = await res.json(); } catch {}
          if (data.ok !== false) {
            return { ok: true, msg: '✅ Copie évaluée et transmise automatiquement au professeur !' };
          }
        }
      } catch {
        // Fallback no-cors à la dernière tentative (Apps Script redirige parfois en 302 sans CORS en mode strict)
        if (attempt === 3) {
          try {
            await fetch(url, {
              method: 'POST',
              mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body
            });
            return { ok: true, opaque: true, msg: '✅ Copie évaluée et envoyée vers le tableau du professeur.' };
          } catch {}
        }
      }
      await new Promise(r => setTimeout(r, 450 * attempt));
    }

    // Mettre en file d'attente hors ligne
    try {
      const q = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
      q.push(payload);
      localStorage.setItem(PENDING_KEY, JSON.stringify(q.slice(-30)));
    } catch {}
    return { ok: false, queued: true, msg: '📦 Connexion indisponible : copie sauvegardée localement (renvoi automatique dès reconnexion).' };
  }

  async function flushPendingQueue() {
    const url = getGsUrl();
    if (!url) return;
    let q = [];
    try { q = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]'); } catch { return; }
    if (!q.length) return;
    const remaining = [];
    for (const item of q) {
      const r = await postToGoogleSheet(item);
      if (!r.ok) remaining.push(item);
    }
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(remaining)); } catch {}
  }

  function mountActivity(activityId) {
    const id = global.SVT_SCORING.normalizeActivityId(activityId);
    const act = global.SVT_DATA.ACTIVITIES[id];
    if (!act) return;

    const STORAGE_KEY = `svt_act_state_${id}_v1`;
    const lvlDigit = (String(act.niveau || '').match(/[543]/) || ['4'])[0];
    let state = {
      eleve: localStorage.getItem('svt_last_eleve') || '',
      classe: localStorage.getItem('svt_last_classe') || (lvlDigit + 'eme1'),
      modalite: 'VOIE_GUIDEE',
      q1: '', q2: '', q3: '', complexe: '',
      tentative1: null,
      relance1: null,
      tentative2: null,
      lastEval: null,
      unlocked: false
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') Object.assign(state, saved);
    } catch {}

    let viewer3dInstance = null;
    let pendingPresetIdx = null;

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        if (state.eleve) localStorage.setItem('svt_last_eleve', state.eleve);
        if (state.classe) localStorage.setItem('svt_last_classe', state.classe);
      } catch {}
    }

    const root = document.getElementById('app-root');
    document.title = `${act.niveau} SVT — ${act.titreCourt}`;

    root.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <div class="tb-left">
            <a class="tb-back" href="./index.html">← Activités Cycle 4</a>
            <span class="tb-lvl ${act.niveauClass}">SVT ${act.niveau}</span>
            <h1 class="tb-title">${act.titreCourt}</h1>
          </div>
          <div class="tb-actions">
            <a class="tb-btn" href="https://bamiel2025.github.io/AnatSVT/" target="_blank" rel="noopener">🧬 Atlas complet Easy Anat</a>
            <button type="button" class="tb-btn" id="btn-print">🖨️ Fiche élève</button>
            <button type="button" class="tb-btn" id="btn-theme" title="Basculer thème clair / sombre">🌓 Thème</button>
          </div>
        </div>
        <nav class="tabs-bar" aria-label="Navigation de l'activité">
          <div class="tabs-inner">
            <button type="button" class="tab-btn active" data-tab="prob">1. Problématique</button>
            <button type="button" class="tab-btn" data-tab="act">2. Activité &amp; Documents</button>
            <button type="button" class="tab-btn" data-tab="3d">3. Modèle 3D ciblé</button>
            <button type="button" class="tab-btn" data-tab="corr">🔒 4. Correction</button>
          </div>
        </nav>
      </header>

      <main class="page-wrap">
        <!-- TAB 1 : PROBLÉMATIQUE -->
        <section class="tab-panel active" id="tab-prob">
          <div class="card">
            <div class="hero-grid">
              <figure class="hero-media" style="margin:0">
                <img src="${act.image}" alt="${act.titreCourt}">
                <figcaption class="hero-caption">${act.imageCaption}</figcaption>
              </figure>
              <div class="hero-body">
                <div>
                  <span class="bo-pill">${act.boTag}</span>
                  <h2 style="margin:4px 0 10px;font-size:21px;line-height:1.3">${act.titre}</h2>
                  <div class="hook-box">
                    <div>${act.hook}</div>
                    <div class="hook-src">${act.hookSource}</div>
                  </div>
                </div>
                <div class="prob-callout">
                  <small>Problématique scientifique</small>
                  <p>${act.problematique}</p>
                </div>
              </div>
            </div>

            <div class="rupture-grid">
              <div class="rupture-card myth">
                <h3>❌ Idée reçue fréquente à dépasser</h3>
                <p>${act.misconception}</p>
              </div>
              <div class="rupture-card fact">
                <h3>✅ Ce que montrent les sciences (SVT)</h3>
                <p>${act.rupture}</p>
              </div>
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 4px;font-size:16px">📚 5 mots de vocabulaire scientifique à maîtriser</h3>
            <p style="margin:0;font-size:13px;color:var(--fg-3)">Utilise ces notions précises dans ta rédaction pour valider les critères scientifiques.</p>
            <div class="vocab-grid">
              ${act.vocabulaire.map(v => `<div class="vocab-item"><strong>${v.mot}</strong><span>${v.def}</span></div>`).join('')}
            </div>
            <div class="next-cta-row">
              <button type="button" class="btn-secondary" data-jump-tab="3d">🧬 Explorer d'abord le modèle 3D</button>
              <button type="button" class="btn-primary" data-jump-tab="act">Passer aux documents &amp; questions →</button>
            </div>
          </div>
        </section>

        <!-- TAB 2 : ACTIVITÉ & DOCUMENTS -->
        <section class="tab-panel" id="tab-act">
          <div class="activity-layout">
            <div class="docs-col" id="docs-container">
              ${act.docs.map((d, idx) => {
                const svgHtml = d.chartKey && global.SVT_CHARTS && global.SVT_CHARTS[d.chartKey] ? global.SVT_CHARTS[d.chartKey]() : '';
                return `
                <article class="doc-card" data-doc-idx="${idx}">
                  <div class="doc-head">
                    <div>
                      <span class="doc-badge">${d.badge}</span>
                      <h3 class="doc-title">${d.titre}</h3>
                    </div>
                    <button type="button" class="doc-zoom-btn" data-zoom-doc="${idx}">🔍 Agrandir</button>
                  </div>
                  <p class="doc-lead">${d.lead}</p>
                  ${svgHtml}
                  ${d.tableHtml || ''}
                  ${d.callout3d ? `
                    <div class="doc-3d-callout">
                      <span>🧬 ${d.callout3d.text}</span>
                      <button type="button" class="btn-3d-jump" data-jump-3d="${d.callout3d.presetIndex}">${d.callout3d.btn} →</button>
                    </div>` : ''}
                  <div class="doc-source">${d.source}</div>
                </article>`;
              }).join('')}
            </div>

            <aside class="work-col">
              <div class="card">
                <h3 style="margin:0 0 10px;font-size:16px">✍️ Ta copie d'élève (évaluation critériée /5)</h3>

                <div class="student-bar">
                  <div class="field">
                    <label for="inp-eleve">Nom et prénom</label>
                    <input id="inp-eleve" type="text" placeholder="Ex. Martin Léa" autocomplete="name" value="${global.SVT_SCORING.escapeHTML(state.eleve)}">
                  </div>
                  <div class="field">
                    <label for="inp-classe">Classe</label>
                    <select id="inp-classe">${getClassOptions(act.niveau)}</select>
                  </div>
                </div>

                <div class="mode-switch" role="tablist">
                  <button type="button" class="mode-btn ${state.modalite === 'VOIE_GUIDEE' ? 'active' : ''}" data-mode="VOIE_GUIDEE">
                    🧭 Parcours guidé
                    <small>3 questions progressives (Q1 → Q3)</small>
                  </button>
                  <button type="button" class="mode-btn ${state.modalite === 'TACHE_COMPLEXE' ? 'active' : ''}" data-mode="TACHE_COMPLEXE">
                    🚀 Tâche complexe
                    <small>Synthèse autonome argumentée</small>
                  </button>
                </div>

                <div id="zone-guidee" style="${state.modalite === 'VOIE_GUIDEE' ? '' : 'display:none'}">
                  ${act.questionsGuidees.map(q => `
                    <div class="q-block field">
                      <div class="q-head"><span class="q-verb">${q.verb}</span></div>
                      <p class="q-label">${q.label}</p>
                      <textarea id="inp-${q.id}" placeholder="Rédige une réponse complète et chiffrée…">${global.SVT_SCORING.escapeHTML(state[q.id] || '')}</textarea>
                    </div>
                  `).join('')}
                </div>

                <div id="zone-complexe" style="${state.modalite === 'TACHE_COMPLEXE' ? '' : 'display:none'}">
                  <div class="q-block complex-block field">
                    <div class="q-head"><span class="q-verb">Synthèse scientifique argumentée (Docs 1 à 3 + 3D)</span></div>
                    <p class="q-label">${act.tacheComplexe}</p>
                    <textarea id="inp-complexe" placeholder="Rédige un paragraphe structuré reliant faits chiffrés, mécanismes et vocabulaire SVT…">${global.SVT_SCORING.escapeHTML(state.complexe || '')}</textarea>
                  </div>
                </div>

                <div class="live-metrics" id="live-metrics"></div>

                <div class="helps-row">
                  <button type="button" class="help-btn" data-help="0">💡 Coup de pouce N1</button>
                  <button type="button" class="help-btn" data-help="1">💡 Coup de pouce N2</button>
                  <button type="button" class="help-btn" data-help="2">💡 Coup de pouce N3</button>
                </div>
                <div class="help-box" id="help-box" hidden></div>

                <div class="checklist">
                  <div class="checklist-title">Auto-vérification avant envoi</div>
                  ${act.checklist.map((c, i) => `
                    <label class="chk-item"><input type="checkbox" id="chk-${i}"><span>${c}</span></label>
                  `).join('')}
                </div>

                <div class="submit-row">
                  <button type="button" class="btn-primary" id="btn-submit">
                    ${state.tentative1 ? '🔁 Envoyer ma Tentative 2 (améliorée)' : '📤 Évaluer et envoyer ma copie (Tentative 1)'}
                  </button>
                </div>

                <div id="feedback-zone"></div>
              </div>
            </aside>
          </div>
        </section>

        <!-- TAB 3 : MODÈLE 3D CIBLÉ -->
        <section class="tab-panel" id="tab-3d">
          <div class="card" style="padding:14px 16px">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
              <div>
                <h2 style="margin:0;font-size:17px">🧬 Modèle 3D anatomique ciblé — ${act.titreCourt}</h2>
                <p style="margin:2px 0 0;font-size:12.8px;color:var(--fg-3)">Extrait d'Easy Anat (seuls les organes essentiels à l'activité sont conservés pour une lecture claire).</p>
              </div>
              <button type="button" class="btn-secondary" data-jump-tab="act">← Retour aux questions</button>
            </div>
            <div id="viewer3d-mount"></div>
          </div>
        </section>

        <!-- TAB 4 : CORRECTION VERROUILLÉE -->
        <section class="tab-panel" id="tab-corr">
          <div id="corr-mount"></div>
        </section>
      </main>

      <!-- MODAL ZOOM DOCUMENT -->
      <div class="modal-backdrop" id="zoom-modal" hidden>
        <div class="modal-dialog">
          <button type="button" class="modal-close" id="zoom-close">✕ Fermer</button>
          <div id="zoom-body"></div>
        </div>
      </div>
    `;

    // Restaurer la classe sélectionnée
    const selClasse = document.getElementById('inp-classe');
    if (state.classe) selClasse.value = state.classe;

    // Thème
    if (localStorage.getItem('svt_theme') === 'dark') document.body.classList.add('theme-dark');
    document.getElementById('btn-theme').addEventListener('click', () => {
      document.body.classList.toggle('theme-dark');
      localStorage.setItem('svt_theme', document.body.classList.contains('theme-dark') ? 'dark' : 'light');
    });
    document.getElementById('btn-print').addEventListener('click', () => window.print());

    // Onglets
    function switchTab(tabId) {
      root.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
      root.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
      if (tabId === '3d') {
        ensureViewer3D();
        if (viewer3dInstance) viewer3dInstance.setActive(true);
      } else if (viewer3dInstance) {
        viewer3dInstance.setActive(false);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function ensureViewer3D() {
      if (!viewer3dInstance) {
        const mount = document.getElementById('viewer3d-mount');
        if (global.SVT3DViewer) {
          viewer3dInstance = new global.SVT3DViewer(mount, act.viewer3d);
        } else {
          // Attendre chargement module ES viewer3d.js
          setTimeout(ensureViewer3D, 120);
          return;
        }
      }
      setTimeout(() => {
        viewer3dInstance.resize();
        if (pendingPresetIdx !== null && act.viewer3d.presets[pendingPresetIdx]) {
          const btns = document.querySelectorAll('.v3d-preset-btn');
          btns.forEach((b, i) => b.classList.toggle('active', i === pendingPresetIdx));
          viewer3dInstance.applyPreset(act.viewer3d.presets[pendingPresetIdx]);
          pendingPresetIdx = null;
        }
      }, 60);
    }

    root.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
    root.querySelectorAll('[data-jump-tab]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.jumpTab)));
    root.querySelectorAll('[data-jump-3d]').forEach(b => b.addEventListener('click', () => {
      pendingPresetIdx = Number(b.dataset.jump3d);
      switchTab('3d');
    }));

    // Zoom modal
    const modal = document.getElementById('zoom-modal');
    const zoomBody = document.getElementById('zoom-body');
    root.querySelectorAll('[data-zoom-doc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = root.querySelector(`.doc-card[data-doc-idx="${btn.dataset.zoomDoc}"]`);
        if (!card) return;
        const clone = card.cloneNode(true);
        clone.querySelector('.doc-zoom-btn')?.remove();
        clone.querySelector('.doc-3d-callout')?.remove();
        clone.style.boxShadow = 'none';
        clone.style.border = 'none';
        zoomBody.innerHTML = '';
        zoomBody.appendChild(clone);
        modal.hidden = false;
      });
    });
    document.getElementById('zoom-close').addEventListener('click', () => { modal.hidden = true; });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

    // Bascule Parcours guidé / Tâche complexe
    root.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.modalite = btn.dataset.mode;
        root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === state.modalite));
        document.getElementById('zone-guidee').style.display = state.modalite === 'VOIE_GUIDEE' ? '' : 'none';
        document.getElementById('zone-complexe').style.display = state.modalite === 'TACHE_COMPLEXE' ? '' : 'none';
        saveState();
        updateLiveMetrics();
      });
    });

    // Coups de pouce
    const helpBox = document.getElementById('help-box');
    let openHelp = -1;
    root.querySelectorAll('[data-help]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.help);
        if (openHelp === idx) {
          openHelp = -1;
          helpBox.hidden = true;
          btn.classList.remove('open');
        } else {
          openHelp = idx;
          root.querySelectorAll('[data-help]').forEach(b => b.classList.toggle('open', Number(b.dataset.help) === idx));
          helpBox.innerHTML = act.coupsDePouce[idx];
          helpBox.hidden = false;
        }
      });
    });

    // Récupérer texte combiné de l'élève
    function getComposedText() {
      if (state.modalite === 'TACHE_COMPLEXE') {
        return (document.getElementById('inp-complexe').value || '').trim();
      }
      const q1 = (document.getElementById('inp-q1').value || '').trim();
      const q2 = (document.getElementById('inp-q2').value || '').trim();
      const q3 = (document.getElementById('inp-q3').value || '').trim();
      return [
        q1 ? `[Q1] ${q1}` : '',
        q2 ? `[Q2] ${q2}` : '',
        q3 ? `[Q3] ${q3}` : ''
      ].filter(Boolean).join('\n');
    }

    function updateLiveMetrics() {
      const txt = getComposedText();
      const lang = global.SVT_SCORING.evaluateLanguage(txt);
      const el = document.getElementById('live-metrics');
      el.innerHTML = `
        <span class="lm-pill ${lang.wordCount >= 25 ? 'ok' : ''}">📝 ${lang.wordCount} mots ${lang.wordCount >= 25 ? '✓' : '(vise ≥ 25)'}</span>
        <span class="lm-pill ${lang.completeSentences >= 2 ? 'ok' : ''}">✍️ ${lang.completeSentences} phrase(s) ponctuée(s)</span>
        <span class="lm-pill ${lang.connectorsFound.length >= 2 ? 'ok' : ''}">🔗 ${lang.connectorsFound.length} connecteur(s) logique(s)</span>
      `;
    }

    // Autosave champs
    ['inp-eleve', 'inp-classe', 'inp-q1', 'inp-q2', 'inp-q3', 'inp-complexe'].forEach(elId => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.addEventListener('input', () => {
        state.eleve = document.getElementById('inp-eleve').value.trim();
        state.classe = document.getElementById('inp-classe').value;
        state.q1 = document.getElementById('inp-q1').value;
        state.q2 = document.getElementById('inp-q2').value;
        state.q3 = document.getElementById('inp-q3').value;
        state.complexe = document.getElementById('inp-complexe').value;
        saveState();
        updateLiveMetrics();
      });
    });
    updateLiveMetrics();

    // Rendu feedback évaluation
    function renderFeedback(ev, syncMsg) {
      const zone = document.getElementById('feedback-zone');
      if (!ev) { zone.innerHTML = ''; return; }
      zone.innerHTML = `
        <div class="feedback-card">
          <div class="fb-head">
            <div>
              <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--fg-3)">
                ${state.tentative2 ? 'Résultat · Tentative 2 (améliorée)' : 'Résultat · Tentative 1'}
              </div>
              <div class="fb-score">${ev.noteFinale5.toFixed(2).replace('.', ',')} / 5</div>
            </div>
            <span class="fb-badge ${ev.niveauBadge}">${ev.niveauMaitrise}</span>
          </div>
          <div class="fb-grid">
            ${ev.criteriaResults.map(c => `
              <div class="fb-crit" title="${global.SVT_SCORING.escapeHTML(c.nom)}">
                <span>${c.id}</span>
                <strong>${c.score}/1</strong>
              </div>`).join('')}
            <div class="fb-crit" title="Maîtrise de la langue (connecteurs + phrases)">
              <span>Langue</span>
              <strong>${ev.scoreLangue}/1</strong>
            </div>
          </div>
          ${ev.erreurs.length ? `<div style="margin-top:8px;font-size:12.5px;color:var(--err);font-weight:700">Points de vigilance :</div><ul class="fb-list">${ev.erreurs.map(e => `<li>${global.SVT_SCORING.escapeHTML(e)}</li>`).join('')}</ul>` : ''}
          ${ev.conseils.length ? `<div style="margin-top:8px;font-size:12.5px;color:var(--accent);font-weight:700">Conseils pour progresser (Tentative 2) :</div><ul class="fb-list">${ev.conseils.map(c => `<li>${global.SVT_SCORING.escapeHTML(c)}</li>`).join('')}</ul>` : `<p style="margin:8px 0 0;font-size:13px;font-weight:700;color:var(--ok)">Bravo ! Tous les critères scientifiques et rédactionnels sont validés.</p>`}
          ${syncMsg ? `<div class="fb-sync">${syncMsg}</div>` : ''}
        </div>
      `;
    }

    if (state.lastEval) {
      renderFeedback(state.lastEval, 'Dernière évaluation enregistrée sur cet appareil.');
    }

    // Soumission & Envoi Google Sheet
    const btnSubmit = document.getElementById('btn-submit');
    btnSubmit.addEventListener('click', async () => {
      const eleve = document.getElementById('inp-eleve').value.trim();
      const classe = document.getElementById('inp-classe').value;
      const texte = getComposedText();

      if (eleve.length < 2) {
        alert('Merci d\'indiquer ton Nom et ton Prénom avant d\'envoyer ta copie.');
        document.getElementById('inp-eleve').focus();
        return;
      }
      if (texte.length < 15) {
        alert('Ta réponse est trop courte : rédige au moins une phrase complète avant d\'évaluer ta copie.');
        return;
      }

      btnSubmit.disabled = true;
      btnSubmit.textContent = '⏳ Évaluation et envoi en cours…';

      const ev = global.SVT_SCORING.evaluateAnswer(act.id, texte);
      const isSecond = Boolean(state.tentative1);

      if (!isSecond) {
        state.tentative1 = texte;
        state.relance1 = ev.relanceTexte;
      } else {
        state.tentative2 = texte;
      }
      state.eleve = eleve;
      state.classe = classe;
      state.lastEval = ev;
      saveState();

      const payload = {
        action: 'append',
        idEnvoi: makeIdEnvoi(),
        Horodateur: formatNow(),
        Modalite: state.modalite,
        Classe: classe,
        Eleve: eleve,
        Sujet: act.id,
        Tentative_1: state.tentative1,
        Relance_Systeme: state.relance1 || ev.relanceTexte,
        Tentative_2: state.tentative2 || '',
        Score_C1: ev.c1,
        Score_C2: ev.c2,
        Score_C3: ev.c3,
        Score_C4: ev.c4,
        Score_Langue: ev.scoreLangue,
        Note_Finale_5: ev.noteFinale5,
        Mots_Detectes: ev.motsDetectes.join(', '),
        Bilan_Texte: ev.bilanTexte
      };

      const sync = await postToGoogleSheet(payload);
      renderFeedback(ev, sync.msg);

      btnSubmit.disabled = false;
      btnSubmit.textContent = '🔁 Envoyer ma Tentative 2 (améliorée)';
    });

    // TAB 4 : Correction verrouillée
    function renderCorrectionTab() {
      const mount = document.getElementById('corr-mount');
      if (!state.unlocked) {
        mount.innerHTML = `
          <div class="card lock-box">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px;font-size:19px">Correction réservée à l'enseignant</h2>
            <p style="margin:0;font-size:13.5px;color:var(--fg-2)">Entre le code enseignant pour déverrouiller les corrigés détaillés (Q1–Q3 et synthèse), la trace écrite, le barème /5 et la grille LSU.</p>
            <form class="lock-form" id="lock-form">
              <div class="field"><input id="inp-code" type="password" inputmode="numeric" maxlength="12" placeholder="Code" autocomplete="off"></div>
              <button type="submit" class="btn-primary">Déverrouiller</button>
            </form>
            <div id="lock-err" style="margin-top:10px;font-size:12.5px;color:var(--err);font-weight:700"></div>
          </div>`;
        document.getElementById('lock-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const code = document.getElementById('inp-code').value.trim();
          const dec = global.SVT_DATA.decodeLockedCorrige(act.lockedCorrigeB64, code);
          if (!dec) {
            document.getElementById('lock-err').textContent = 'Code incorrect. Vérifie le code enseignant.';
            return;
          }
          state.unlocked = code;
          saveState();
          renderCorrectionTab();
        });
        return;
      }

      const corr = global.SVT_DATA.decodeLockedCorrige(act.lockedCorrigeB64, state.unlocked);
      if (!corr) { state.unlocked = false; renderCorrectionTab(); return; }

      mount.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
            <h2 style="margin:0;font-size:19px">🔓 Corrigé complet &amp; Repères enseignant — ${act.niveau}</h2>
            <button type="button" class="btn-secondary" id="btn-relock">🔒 Verrouiller</button>
          </div>
          <div class="trace-ecrite">
            <h3 style="margin:0 0 6px;font-size:15px">📌 Trace écrite / Bilan à retenir (cahier élève)</h3>
            <p style="margin:0;font-size:14px">${corr.traceEcrite}</p>
          </div>
          <div class="corr-grid" style="margin-top:16px">
            <div class="card" style="box-shadow:none;background:var(--surface-2)">
              <h3 style="margin:0 0 10px;font-size:15px">🧭 Corrigé — Parcours guidé (Q1 → Q3)</h3>
              <p style="font-size:13.2px"><strong>Q1 :</strong> ${corr.q1}</p>
              <p style="font-size:13.2px"><strong>Q2 :</strong> ${corr.q2}</p>
              <p style="font-size:13.2px;margin-bottom:0"><strong>Q3 :</strong> ${corr.q3}</p>
            </div>
            <div class="card" style="box-shadow:none;background:var(--surface-2)">
              <h3 style="margin:0 0 10px;font-size:15px">🚀 Corrigé — Tâche complexe (Synthèse)</h3>
              <p style="font-size:13.2px;margin-bottom:0">${corr.synthese}</p>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="corr-grid">
            <div>
              <h3 style="margin:0 0 8px;font-size:15px">📏 Barème critérié (/5 pts)</h3>
              <ul style="margin:0;padding-left:18px;font-size:13.2px">
                ${corr.bareme.map(b => `<li style="margin:5px 0">${b}</li>`).join('')}
              </ul>
              <h3 style="margin:16px 0 8px;font-size:15px">⚠️ Erreurs fréquentes à anticiper</h3>
              <ul style="margin:0;padding-left:18px;font-size:13.2px">
                ${corr.erreursFrequentes.map(e => `<li style="margin:5px 0">${e}</li>`).join('')}
              </ul>
            </div>
            <div>
              <h3 style="margin:0 0 8px;font-size:15px">📊 Grille de positionnement LSU (4 niveaux)</h3>
              <table class="doc-table">
                <thead><tr><th>Niveau</th><th>Descripteur attendu</th></tr></thead>
                <tbody>
                  ${corr.lsu.map(r => `<tr><td><strong>${r.niv}</strong></td><td>${r.desc}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      document.getElementById('btn-relock').addEventListener('click', () => {
        state.unlocked = false;
        saveState();
        renderCorrectionTab();
      });
    }
    renderCorrectionTab();

    // Tenter de vider la file hors ligne au démarrage
    flushPendingQueue();
  }

  global.SVT_APP = { mountActivity };
})(window);
