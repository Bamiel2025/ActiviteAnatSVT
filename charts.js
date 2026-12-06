/**
 * Graphiques et schémas scientifiques vectoriels (SVG) — SVT Cycle 4 (5e, 4e, 3e)
 * Toutes les données chiffrées proviennent exclusivement des sources primaires vérifiées
 * (DNB Sept. 2018 Métropole, perennes.svt / Éduscol, Helander & Fändriks 2014,
 *  Spallanzani 1783, Inserm, INRAE, Institut Pasteur, Santé publique France 2024–2025,
 *  Behring & Kitasato 1890, Unisciel).
 */
(function (global) {
  'use strict';

  // ==========================================================================
  // 5e — DOC 1 : ÉCHANGES MUSCULAIRES (REPOS vs EFFORT) + DÉBIT SANGUIN
  // ==========================================================================
  function svg5eEchangesMuscle() {
    return `
<svg viewBox="0 0 680 325" class="svt-svg-chart" role="img" aria-label="Graphique des échanges sanguins dans un muscle au repos et à l'effort">
  <defs>
    <linearGradient id="g5o2r" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/></linearGradient>
    <linearGradient id="g5o2e" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#b91c1c"/></linearGradient>
    <linearGradient id="g5glr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#d97706"/></linearGradient>
    <linearGradient id="g5gle" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="100%" stop-color="#c2410c"/></linearGradient>
  </defs>
  <rect x="0" y="0" width="680" height="325" rx="12" fill="#f8fafc"/>
  <text x="20" y="26" font-size="13.5" font-weight="800" fill="#0f172a">Échanges pour 100 mL de sang traversant un muscle (Repos vs Effort)</text>
  <text x="20" y="43" font-size="11" fill="#475569">Bilan net prélevé (O₂, glucose) ou rejeté (CO₂) et débit sanguin musculaire total</text>

  <!-- Panel 1: O2 et CO2 (mL / 100 mL) -->
  <g transform="translate(20,62)">
    <rect x="0" y="0" width="215" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="107" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Gaz échangés (mL / 100 mL)</text>
    <line x1="36" y1="162" x2="200" y2="162" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="36" y1="114" x2="200" y2="114" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <line x1="36" y1="66" x2="200" y2="66" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <text x="30" y="165" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="30" y="117" text-anchor="end" font-size="9.5" fill="#64748b">5</text>
    <text x="30" y="69" text-anchor="end" font-size="9.5" fill="#64748b">10</text>

    <!-- O2 prélevé: Repos 5 mL, Effort 9 mL (scale 9.6 px/mL) -->
    <rect x="48" y="114" width="26" height="48" rx="4" fill="url(#g5o2r)"/>
    <text x="61" y="109" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">5 mL</text>
    <rect x="78" y="75.6" width="26" height="86.4" rx="4" fill="url(#g5o2e)"/>
    <text x="91" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">9 mL</text>
    <text x="76" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">O₂ prélevé</text>
    <text x="76" y="192" text-anchor="middle" font-size="9" fill="#64748b">(20→15 / 20→11)</text>

    <!-- CO2 rejeté: Repos 4 mL, Effort 9 mL -->
    <rect x="130" y="123.6" width="26" height="38.4" rx="4" fill="#94a3b8"/>
    <text x="143" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">4 mL</text>
    <rect x="160" y="75.6" width="26" height="86.4" rx="4" fill="#475569"/>
    <text x="173" y="70" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">9 mL</text>
    <text x="158" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">CO₂ rejeté</text>
    <text x="158" y="192" text-anchor="middle" font-size="9" fill="#64748b">(49→53 / 49→58)</text>
  </g>

  <!-- Panel 2: Glucose prélevé (mg / 100 mL) -->
  <g transform="translate(247,62)">
    <rect x="0" y="0" width="185" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="92" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Glucose prélevé (mg)</text>
    <line x1="36" y1="162" x2="170" y2="162" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="36" y1="112" x2="170" y2="112" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <line x1="36" y1="62" x2="170" y2="62" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <text x="30" y="165" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="30" y="115" text-anchor="end" font-size="9.5" fill="#64748b">25</text>
    <text x="30" y="65" text-anchor="end" font-size="9.5" fill="#64748b">50</text>

    <!-- Repos 10 mg (20px), Effort 45 mg (90px) -->
    <rect x="54" y="142" width="38" height="20" rx="4" fill="url(#g5glr)"/>
    <text x="73" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">10 mg</text>
    <text x="73" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Repos</text>
    <text x="73" y="191" text-anchor="middle" font-size="8.8" fill="#64748b">90 → 80</text>

    <rect x="110" y="72" width="38" height="90" rx="4" fill="url(#g5gle)"/>
    <text x="129" y="65" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">45 mg</text>
    <text x="129" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">Effort (×4,5)</text>
    <text x="129" y="191" text-anchor="middle" font-size="8.8" fill="#64748b">85 → 40</text>
  </g>

  <!-- Panel 3: Débit sanguin musculaire total (L/min) & capillaires -->
  <g transform="translate(444,62)">
    <rect x="0" y="0" width="216" height="205" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="108" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Débit sanguin des muscles</text>
    <line x1="38" y1="162" x2="200" y2="162" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="32" y="165" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="32" y="112" text-anchor="end" font-size="9.5" fill="#64748b">10</text>
    <text x="32" y="62" text-anchor="end" font-size="9.5" fill="#64748b">20 L</text>

    <!-- Repos 0.8 L/min (4.5px), Effort 16.5 L/min (82.5px) -->
    <rect x="56" y="156" width="44" height="6" rx="2" fill="#64748b"/>
    <text x="78" y="149" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">0,8 L/min</text>
    <text x="78" y="177" text-anchor="middle" font-size="9.8" font-weight="700" fill="#334155">Repos</text>
    <text x="78" y="191" text-anchor="middle" font-size="8.6" fill="#64748b">5–10 % capil.</text>

    <rect x="126" y="79.5" width="44" height="82.5" rx="4" fill="#dc2626"/>
    <text x="148" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">16,5 L/min</text>
    <text x="148" y="177" text-anchor="middle" font-size="9.8" font-weight="700" fill="#b91c1c">Effort (×20,6)</text>
    <text x="148" y="191" text-anchor="middle" font-size="8.6" fill="#64748b">~100 % capil.</text>
  </g>

  <!-- Légende -->
  <g transform="translate(20,282)">
    <rect x="0" y="0" width="12" height="12" rx="3" fill="#0284c7"/>
    <text x="17" y="10" font-size="10.5" fill="#334155">Repos (bleu / gris clair)</text>
    <rect x="155" y="0" width="12" height="12" rx="3" fill="#dc2626"/>
    <text x="172" y="10" font-size="10.5" fill="#334155">Effort intense (rouge / orange)</text>
    <text x="640" y="10" text-anchor="end" font-size="9.5" fill="#64748b">Sources : fiches SVT Cycle 4 (Éduscol / P. Balducci 2020)</text>
  </g>
</svg>`;
  }

  // ==========================================================================
  // 5e — DOC 2 : ADAPTATIONS CARDIO-RESPIRATOIRES & ENTRAÎNEMENT (DNB 2018)
  // ==========================================================================
  function svg5eCardioRespi() {
    return `
<svg viewBox="0 0 680 315" class="svt-svg-chart" role="img" aria-label="Adaptations cardiaques et respiratoires à l'effort et effet de l'entraînement (DNB 2018)">
  <rect x="0" y="0" width="680" height="315" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Adaptations cardio-respiratoires à l'effort et effet de l'entraînement</text>
  <text x="20" y="42" font-size="11" fill="#475569">À gauche : ventilation &amp; O₂ consommé (repos → effort) · À droite : course à 16 km/h (DNB Sept. 2018)</text>

  <!-- Gauche: Fréquence respiratoire & O2 prélevé -->
  <g transform="translate(20,58)">
    <rect x="0" y="0" width="312" height="222" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="156" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Ventilation pulmonaire (Repos → Effort intense)</text>

    <!-- Lignes de comparaison horizontales -->
    <text x="14" y="54" font-size="10.5" font-weight="700" fill="#334155">Fréquence respiratoire (cycles/min)</text>
    <rect x="14" y="61" width="76" height="16" rx="4" fill="#93c5fd"/>
    <text x="96" y="73" font-size="10" font-weight="700" fill="#1d4ed8">14–15 (repos)</text>
    <rect x="14" y="81" width="205" height="16" rx="4" fill="#2563eb"/>
    <text x="225" y="93" font-size="10" font-weight="800" fill="#1e40af">38–40 (effort)</text>

    <text x="14" y="121" font-size="10.5" font-weight="700" fill="#334155">Débit d'air ventilé (L/min)</text>
    <rect x="14" y="128" width="18" height="16" rx="4" fill="#6ee7b7"/>
    <text x="38" y="140" font-size="10" font-weight="700" fill="#047857">6,3 L/min (repos)</text>
    <rect x="14" y="148" width="218" height="16" rx="4" fill="#059669"/>
    <text x="237" y="160" font-size="10" font-weight="800" fill="#065f46">83,6 L/min (×13)</text>

    <text x="14" y="188" font-size="10.5" font-weight="700" fill="#334155">O₂ réellement prélevé (L/min)</text>
    <rect x="14" y="195" width="22" height="14" rx="4" fill="#fca5a5"/>
    <text x="42" y="206" font-size="10" font-weight="700" fill="#b91c1c">0,315 L/min</text>
    <rect x="128" y="195" width="102" height="14" rx="4" fill="#dc2626"/>
    <text x="235" y="206" font-size="10" font-weight="800" fill="#991b1b">3,34 L/min (×10,6)</text>
  </g>

  <!-- Droite: Comparaison DNB 2018 Non entraîné vs Entraîné à 16 km/h -->
  <g transform="translate(346,58)">
    <rect x="0" y="0" width="314" height="222" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="157" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Course intense à 16 km/h (DNB Sept. 2018)</text>

    <!-- Débit cardiaque (L/min) -->
    <line x1="40" y1="172" x2="294" y2="172" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="40" y1="122" x2="294" y2="122" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <line x1="40" y1="72" x2="294" y2="72" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <text x="34" y="175" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="34" y="125" text-anchor="end" font-size="9.5" fill="#64748b">15</text>
    <text x="34" y="75" text-anchor="end" font-size="9.5" fill="#64748b">30 L/m</text>

    <!-- Repos 5.8 L/min (scale 3.33 px per L/min) -->
    <rect x="54" y="152.7" width="52" height="19.3" rx="4" fill="#94a3b8"/>
    <text x="80" y="147" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">5,8 L/min</text>
    <text x="80" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">Repos</text>
    <text x="80" y="200" text-anchor="middle" font-size="8.6" fill="#64748b">70–72 bpm</text>

    <!-- Non entraîné 16 km/h: 19.8 L/min (180 bpm × 110 mL) -->
    <rect x="132" y="106" width="56" height="66" rx="4" fill="#f97316"/>
    <text x="160" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">19,8 L/min</text>
    <text x="160" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c2410c">Non entraîné</text>
    <text x="160" y="200" text-anchor="middle" font-size="8.4" fill="#64748b">180 bpm × 110 mL</text>

    <!-- Entraîné 16 km/h: 27.2 L/min (170 bpm × 160 mL) -->
    <rect x="214" y="81.3" width="56" height="90.7" rx="4" fill="#0d9488"/>
    <text x="242" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="#0f766e">27,2 L/min</text>
    <text x="242" y="187" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">Entraîné (+37 %)</text>
    <text x="242" y="200" text-anchor="middle" font-size="8.4" fill="#64748b">170 bpm × 160 mL</text>

    <rect x="44" y="206" width="252" height="12" rx="4" fill="#f0fdfa"/>
    <text x="170" y="215" text-anchor="middle" font-size="8.7" font-weight="600" fill="#0f766e">Débit cardiaque = Fréquence cardiaque × Volume d'éjection</text>
  </g>

  <text x="660" y="302" text-anchor="end" font-size="9.5" fill="#64748b">Sources : Sujet officiel DNB SVT Métropole (Sept. 2018) ; Lepape-Info (2020) ; Éduscol Cycle 4</text>
</svg>`;
  }

  // ==========================================================================
  // 4e — DOC 1 : EXPÉRIENCE ENZYMATIQUE IN VITRO (AMIDON + AMYLASE À 37 °C)
  // ==========================================================================
  function svg4eEnzymes() {
    return `
<svg viewBox="0 0 680 305" class="svt-svg-chart" role="img" aria-label="Évolution de la concentration en amidon et glucose en présence d'amylase salivaire à 37 °C">
  <rect x="0" y="0" width="680" height="305" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Digestion chimique in vitro : empois d'amidon (1 g/L) à 37 °C</text>
  <text x="20" y="42" font-size="11" fill="#475569">Comparaison Tube A témoin (amidon + eau) vs Tube B test (amidon + amylase salivaire)</text>

  <!-- Courbe cinétique -->
  <g transform="translate(20,56)">
    <rect x="0" y="0" width="380" height="220" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <!-- Grille -->
    <line x1="52" y1="176" x2="356" y2="176" stroke="#94a3b8" stroke-width="1.3"/>
    <line x1="52" y1="32" x2="52" y2="176" stroke="#94a3b8" stroke-width="1.3"/>
    <line x1="52" y1="104" x2="356" y2="104" stroke="#f1f5f9" stroke-dasharray="4 3"/>
    <line x1="52" y1="42" x2="356" y2="42" stroke="#f1f5f9" stroke-dasharray="4 3"/>

    <text x="45" y="179" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="45" y="107" text-anchor="end" font-size="9.5" fill="#64748b">0,5</text>
    <text x="45" y="45" text-anchor="end" font-size="9.5" fill="#64748b">1,0 g/L</text>

    <text x="52" y="192" text-anchor="middle" font-size="9.5" fill="#64748b">0 min</text>
    <text x="153" y="192" text-anchor="middle" font-size="9.5" fill="#64748b">5 min</text>
    <text x="254" y="192" text-anchor="middle" font-size="9.5" fill="#64748b">10 min</text>
    <text x="348" y="192" text-anchor="middle" font-size="9.5" fill="#64748b">15 min</text>

    <!-- Tube A témoin : amidon constant à 1,0 g/L -->
    <path d="M 52 42 L 348 42" fill="none" stroke="#64748b" stroke-width="2.6" stroke-dasharray="6 4"/>
    <text x="150" y="34" font-size="9.6" font-weight="700" fill="#475569">Tube A témoin (sans enzyme) : 1 g/L</text>

    <!-- Tube B amidon : chute de 1 g/L à 0 g/L -->
    <path d="M 52 42 C 110 46, 170 112, 240 162 C 280 174, 315 176, 348 176" fill="none" stroke="#1d4ed8" stroke-width="3.2"/>
    <circle cx="52" cy="42" r="4" fill="#1d4ed8"/>
    <circle cx="153" cy="106" r="4" fill="#1d4ed8"/>
    <circle cx="254" cy="166" r="4" fill="#1d4ed8"/>
    <circle cx="348" cy="176" r="4" fill="#1d4ed8"/>
    <text x="165" y="96" font-size="9.8" font-weight="800" fill="#1d4ed8">Amidon (Tube B)</text>

    <!-- Tube B sucres réducteurs : monte de 0 à ~1 g/L -->
    <path d="M 52 176 C 110 172, 170 106, 240 58 C 280 46, 315 44, 348 44" fill="none" stroke="#ea580c" stroke-width="3.2"/>
    <circle cx="52" cy="176" r="4" fill="#ea580c"/>
    <circle cx="153" cy="112" r="4" fill="#ea580c"/>
    <circle cx="254" cy="54" r="4" fill="#ea580c"/>
    <circle cx="348" cy="44" r="4" fill="#ea580c"/>
    <text x="200" y="68" font-size="9.8" font-weight="800" fill="#c2410c">Sucres simples (Tube B)</text>

    <text x="204" y="210" text-anchor="middle" font-size="9.5" fill="#475569">Température maintenue au bain-marie à 37 °C</text>
  </g>

  <!-- Tests chimiques Lugol / Fehling -->
  <g transform="translate(414,56)">
    <rect x="0" y="0" width="246" height="220" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="123" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Tests chimiques à t = 15 min</text>

    <!-- Tube A -->
    <rect x="14" y="34" width="218" height="78" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="24" y="52" font-size="10.8" font-weight="800" fill="#334155">Tube A (Témoin : Amidon + Eau)</text>
    <circle cx="32" cy="72" r="8" fill="#1e1b4b"/>
    <text x="46" y="75" font-size="10" fill="#1e293b"><tspan font-weight="700">Eau iodée :</tspan> bleu-noir (amidon présent)</text>
    <circle cx="32" cy="96" r="8" fill="#38bdf8"/>
    <text x="46" y="99" font-size="10" fill="#1e293b"><tspan font-weight="700">Fehling :</tspan> reste bleu (pas de sucre simple)</text>

    <!-- Tube B -->
    <rect x="14" y="122" width="218" height="86" rx="8" fill="#fff7ed" stroke="#fdba74"/>
    <text x="24" y="140" font-size="10.8" font-weight="800" fill="#9a3412">Tube B (Amidon + Amylase à 37 °C)</text>
    <circle cx="32" cy="160" r="8" fill="#f59e0b"/>
    <text x="46" y="163" font-size="10" fill="#1e293b"><tspan font-weight="700">Eau iodée :</tspan> jaune-orangé (plus d'amidon)</text>
    <circle cx="32" cy="184" r="8" fill="#dc2626"/>
    <text x="46" y="187" font-size="10" fill="#1e293b"><tspan font-weight="700">Fehling :</tspan> précipité rouge brique (sucres !)</text>
  </g>

  <text x="660" y="294" text-anchor="end" font-size="9.5" fill="#64748b">Sources : Expérience historique de L. Spallanzani (1783) ; TP enzymatique SVT Cycle 4 (BO 2020 / Éduscol)</text>
</svg>`;
  }

  // ==========================================================================
  // 4e — DOC 2 : ABSORPTION INTESTINALE (HELANDER & FÄNDRIKS 2014 + VEINE PORTE)
  // ==========================================================================
  function svg4eAbsorption() {
    return `
<svg viewBox="0 0 680 305" class="svt-svg-chart" role="img" aria-label="Surface d'absorption intestinale (Helander et Fändriks 2014) et enrichissement du sang en glucose dans la veine porte">
  <rect x="0" y="0" width="680" height="305" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Surface d'absorption de l'intestin grêle et passage du glucose dans le sang</text>
  <text x="20" y="42" font-size="11" fill="#475569">Données anatomiques actualisées (Helander &amp; Fändriks, 2014) et dosage sanguin après un repas</text>

  <!-- Gauche: Amplification géométrique -->
  <g transform="translate(20,56)">
    <rect x="0" y="0" width="335" height="222" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="167" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">3 niveaux de replis = ~30 m² (intestin grêle)</text>

    <!-- Étape 1 : Cylindre lisse -->
    <rect x="16" y="36" width="303" height="44" rx="8" fill="#f1f5f9"/>
    <text x="28" y="54" font-size="10.8" font-weight="800" fill="#334155">1. Tube lisse + plis circulaires (valvules)</text>
    <text x="28" y="70" font-size="9.8" fill="#475569">Multiplication de la surface par ~1,6×</text>
    <rect x="242" y="46" width="66" height="24" rx="6" fill="#cbd5e1"/>
    <text x="275" y="62" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">× 1,6</text>

    <!-- Étape 2 : Villosités + Microvillosités -->
    <rect x="16" y="90" width="303" height="54" rx="8" fill="#ecfdf5" stroke="#a7f3d0"/>
    <text x="28" y="109" font-size="10.8" font-weight="800" fill="#065f46">2. Villosités intestinales + microvillosités</text>
    <text x="28" y="125" font-size="9.8" fill="#047857">Replis microscopiques tapissés de capillaires sanguins</text>
    <text x="28" y="138" font-size="9.2" fill="#047857">Paroi ultra-fine facilitant le passage des nutriments</text>
    <rect x="234" y="100" width="74" height="26" rx="6" fill="#059669"/>
    <text x="271" y="117" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">× 60 à 120</text>

    <!-- Total vérifié -->
    <rect x="16" y="154" width="303" height="56" rx="8" fill="#0f766e"/>
    <text x="28" y="175" font-size="11.5" font-weight="800" fill="#ffffff">Surface totale mesurée : ~30 m² (grêle)</text>
    <text x="28" y="192" font-size="9.8" fill="#ccfbf1">(~32 m² tube digestif total ≈ un demi-studio / demi-court</text>
    <text x="28" y="204" font-size="9.8" fill="#ccfbf1">de badminton — révision scientifique de 2014)</text>
  </g>

  <!-- Droite: Glucose sang entrant vs veine porte hépatique -->
  <g transform="translate(370,56)">
    <rect x="0" y="0" width="290" height="222" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="145" y="21" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Taux de glucose sanguin après un repas</text>

    <line x1="48" y1="168" x2="270" y2="168" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="48" y1="118" x2="270" y2="118" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <line x1="48" y1="68" x2="270" y2="68" stroke="#f1f5f9" stroke-dasharray="3 3"/>
    <text x="42" y="171" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="42" y="121" text-anchor="end" font-size="9.5" fill="#64748b">1,0</text>
    <text x="42" y="71" text-anchor="end" font-size="9.5" fill="#64748b">2,0 g/L</text>

    <!-- Sang entrant (artère mésentérique) : 0.95 g/L (47.5 px) -->
    <rect x="74" y="120.5" width="56" height="47.5" rx="4" fill="#3b82f6"/>
    <text x="102" y="113" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">0,9–1,0 g/L</text>
    <text x="102" y="183" text-anchor="middle" font-size="9.6" font-weight="700" fill="#1e293b">Sang entrant</text>
    <text x="102" y="196" text-anchor="middle" font-size="8.7" fill="#64748b">(artère mésentérique)</text>

    <!-- Sang sortant (veine porte hépatique) : 1.3 à 2.0 g/L (barre 1.8 g/L = 90px + fourchette) -->
    <rect x="172" y="78" width="56" height="90" rx="4" fill="#ea580c"/>
    <line x1="200" y1="68" x2="200" y2="103" stroke="#7c2d12" stroke-width="2"/>
    <line x1="192" y1="68" x2="208" y2="68" stroke="#7c2d12" stroke-width="2"/>
    <line x1="192" y1="103" x2="208" y2="103" stroke="#7c2d12" stroke-width="2"/>
    <text x="200" y="59" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">1,3–2,0 g/L</text>
    <text x="200" y="183" text-anchor="middle" font-size="9.6" font-weight="700" fill="#c2410c">Sang sortant</text>
    <text x="200" y="196" text-anchor="middle" font-size="8.7" fill="#64748b">(veine porte → foie)</text>

    <text x="155" y="213" text-anchor="middle" font-size="9.2" font-weight="600" fill="#0f766e">→ Enrichissement direct par absorption intestinale</text>
  </g>

  <text x="660" y="294" text-anchor="end" font-size="9.5" fill="#64748b">Source : Helander &amp; Fändriks (2014), Scand. J. Gastroenterol. ; dosages physiologiques SVT Cycle 4</text>
</svg>`;
  }

  // ==========================================================================
  // 3e — DOC 1 : CINÉTIQUE RÉPONSE PRIMAIRE vs SECONDAIRE (MÉMOIRE VACCINALE)
  // ==========================================================================
  function svg3eMemoireVaccinale() {
    return `
<svg viewBox="0 0 680 320" class="svt-svg-chart" role="img" aria-label="Courbe cinétique de la quantité d'anticorps lors d'une réponse primaire puis secondaire">
  <defs>
    <linearGradient id="g3area1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.32"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0.02"/></linearGradient>
    <linearGradient id="g3area2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d9488" stop-opacity="0.36"/><stop offset="100%" stop-color="#0d9488" stop-opacity="0.02"/></linearGradient>
  </defs>
  <rect x="0" y="0" width="680" height="320" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Évolution de la quantité d'anticorps spécifiques dans le sang (en unités arbitraires)</text>
  <text x="20" y="42" font-size="11" fill="#475569">Comparaison entre un 1er contact avec l'antigène (J0) et un 2e contact / rappel vaccinal (J28)</text>

  <g transform="translate(20,54)">
    <rect x="0" y="0" width="640" height="232" rx="10" fill="#ffffff" stroke="#e2e8f0"/>

    <!-- Axes (échelle logarithmique / visuelle u.a. : 0, 1, 10, 100 u.a.) -->
    <line x1="68" y1="190" x2="616" y2="190" stroke="#64748b" stroke-width="1.4"/>
    <line x1="68" y1="22" x2="68" y2="190" stroke="#64748b" stroke-width="1.4"/>
    <!-- Lignes horizontales -->
    <line x1="68" y1="142" x2="616" y2="142" stroke="#f1f5f9" stroke-dasharray="4 3"/>
    <line x1="68" y1="90" x2="616" y2="90" stroke="#f1f5f9" stroke-dasharray="4 3"/>
    <line x1="68" y1="38" x2="616" y2="38" stroke="#f1f5f9" stroke-dasharray="4 3"/>

    <!-- Seuil de protection -->
    <line x1="68" y1="126" x2="616" y2="126" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="610" y="121" text-anchor="end" font-size="9.5" font-weight="700" fill="#b45309">Seuil de protection efficace</text>

    <!-- Ticks Y -->
    <text x="60" y="193" text-anchor="end" font-size="9.5" fill="#64748b">0</text>
    <text x="60" y="145" text-anchor="end" font-size="9.5" fill="#64748b">10</text>
    <text x="60" y="93" text-anchor="end" font-size="9.5" fill="#64748b">100</text>
    <text x="60" y="41" text-anchor="end" font-size="9.5" fill="#64748b">1 000 u.a.</text>
    <text x="20" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 20 106)">Anticorps (u.a.)</text>

    <!-- Ticks X : J0=86, J7=150, J14=214, J21=278, J28=342, J35=406, J42=470, J49=534, J56=598 -->
    <text x="86" y="206" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">J0</text>
    <text x="150" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J7</text>
    <text x="214" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J14</text>
    <text x="278" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J21</text>
    <text x="342" y="206" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">J28</text>
    <text x="406" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J35</text>
    <text x="470" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J42</text>
    <text x="534" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J49</text>
    <text x="598" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">J56 (jours)</text>

    <!-- Flèches d'injection J0 et J28 -->
    <line x1="86" y1="22" x2="86" y2="190" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="3 3"/>
    <rect x="74" y="8" width="132" height="18" rx="5" fill="#dbeafe"/>
    <text x="140" y="20" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1d4ed8">1er contact (Antigène X)</text>

    <line x1="342" y1="22" x2="342" y2="190" stroke="#5eead4" stroke-width="1.3" stroke-dasharray="3 3"/>
    <rect x="292" y="8" width="166" height="18" rx="5" fill="#ccfbf1"/>
    <text x="375" y="20" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">2e contact / Rappel (Antigène X)</text>

    <!-- Aire & Courbe Réponse Primaire : latence 5-7 j (86->140), pic modéré ~20 u.a. (y=130) vers J14 (214), décroissance vers J28 (y=168) -->
    <path d="M 86 190 L 136 189 C 160 182, 185 130, 214 130 C 245 130, 290 164, 342 168 L 342 190 Z" fill="url(#g3area1)"/>
    <path d="M 86 190 L 136 189 C 160 182, 185 130, 214 130 C 245 130, 290 164, 342 168" fill="none" stroke="#2563eb" stroke-width="3.2"/>

    <!-- Aire & Courbe Réponse Secondaire : démarrage 1-2 j (342->356), montée fulgurante vers pic ~1000 u.a. (y=36) à J36 (415), maintien élevé -->
    <path d="M 342 168 C 354 164, 368 62, 412 36 C 460 36, 520 56, 606 68 L 606 190 L 342 190 Z" fill="url(#g3area2)"/>
    <path d="M 342 168 C 354 164, 368 62, 412 36 C 460 36, 520 56, 606 68" fill="none" stroke="#0d9488" stroke-width="3.5"/>

    <!-- Annotations didactiques -->
    <rect x="92" y="150" width="96" height="28" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
    <text x="140" y="162" text-anchor="middle" font-size="9" font-weight="700" fill="#1e40af">Latence 5–7 jours</text>
    <text x="140" y="173" text-anchor="middle" font-size="8.5" fill="#3b82f6">Réponse primaire lente</text>

    <rect x="424" y="42" width="182" height="44" rx="7" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="515" y="56" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f766e">Réponse secondaire (mémoire)</text>
    <text x="515" y="69" text-anchor="middle" font-size="8.8" fill="#115e59">• Démarrage en 1–2 jours</text>
    <text x="515" y="80" text-anchor="middle" font-size="8.8" fill="#115e59">• 10× à 100× plus intense &amp; durable</text>

    <text x="342" y="223" text-anchor="middle" font-size="9.2" fill="#475569">Échelle verticale logarithmique en unités arbitraires (u.a.) · Mécanisme assuré par les lymphocytes B et T mémoires</text>
  </g>

  <text x="660" y="306" text-anchor="end" font-size="9.5" fill="#64748b">Sources : Inserm ; Institut Pasteur ; Unisciel ; Annales DNB SVT Cycle 4</text>
</svg>`;
  }

  // ==========================================================================
  // 3e — DOC 2 : EXPÉRIENCE DE VON BEHRING & KITASATO (1890) — SPÉCIFICITÉ
  // ==========================================================================
  function svg3eBehring() {
    return `
<svg viewBox="0 0 680 280" class="svt-svg-chart" role="img" aria-label="Expérience historique de von Behring et Kitasato (1890) démontrant la spécificité des anticorps">
  <rect x="0" y="0" width="680" height="280" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Expérience historique de von Behring &amp; Kitasato (1890) — Spécificité des anticorps</text>
  <text x="20" y="42" font-size="11" fill="#475569">Prélèvement du sérum (liquide sanguin sans cellules, riche en anticorps) d'un animal immunisé contre la diphtérie</text>

  <!-- Source sérum -->
  <g transform="translate(20,62)">
    <rect x="0" y="34" width="166" height="114" rx="10" fill="#ecfeff" stroke="#67e8f9" stroke-width="1.5"/>
    <text x="83" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#0e7490">Animal immunisé</text>
    <text x="83" y="72" text-anchor="middle" font-size="10" fill="#155e75">contre la DIPHTÉRIE</text>
    <rect x="16" y="84" width="134" height="50" rx="7" fill="#ffffff" stroke="#a5f3fc"/>
    <text x="83" y="102" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">Sérum prélevé</text>
    <text x="83" y="117" text-anchor="middle" font-size="9" fill="#475569">Contient des anticorps</text>
    <text x="83" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#0f766e">anti-diphtériques (Y)</text>
  </g>

  <!-- Flèches de séparation -->
  <path d="M 188 118 L 222 118 L 222 92 L 244 92" fill="none" stroke="#0891b2" stroke-width="2.2"/>
  <polygon points="244,87 254,92 244,97" fill="#0891b2"/>
  <path d="M 188 118 L 222 118 L 222 188 L 244 188" fill="none" stroke="#0891b2" stroke-width="2.2"/>
  <polygon points="244,183 254,188 244,193" fill="#0891b2"/>

  <!-- Lot A : Survie -->
  <g transform="translate(258,56)">
    <rect x="0" y="0" width="402" height="84" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
    <text x="14" y="21" font-size="11.2" font-weight="800" fill="#166534">Lot A — Souris non immunisée</text>
    <text x="14" y="40" font-size="10.2" fill="#1e293b">1. Injection du <tspan font-weight="700">sérum anti-diphtérique</tspan></text>
    <text x="14" y="57" font-size="10.2" fill="#1e293b">2. Injection de <tspan font-weight="700" fill="#15803d">toxine diphtérique</tspan></text>
    <text x="14" y="74" font-size="9.4" fill="#15803d">→ Les anticorps reconnaissent et neutralisent exactement cette toxine.</text>
    <rect x="302" y="18" width="88" height="46" rx="8" fill="#16a34a"/>
    <text x="346" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">SURVIE</text>
    <text x="346" y="55" text-anchor="middle" font-size="9" fill="#dcfce7">Protégée</text>
  </g>

  <!-- Lot B : Mort -->
  <g transform="translate(258,152)">
    <rect x="0" y="0" width="402" height="84" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="14" y="21" font-size="11.2" font-weight="800" fill="#991b1b">Lot B — Souris non immunisée</text>
    <text x="14" y="40" font-size="10.2" fill="#1e293b">1. Injection du <tspan font-weight="700">même sérum anti-diphtérique</tspan></text>
    <text x="14" y="57" font-size="10.2" fill="#1e293b">2. Injection de <tspan font-weight="700" fill="#b91c1c">toxine tétanique</tspan> (autre antigène)</text>
    <text x="14" y="74" font-size="9.4" fill="#991b1b">→ Les anticorps anti-diphtériques ne se fixent pas sur la toxine tétanique.</text>
    <rect x="302" y="18" width="88" height="46" rx="8" fill="#dc2626"/>
    <text x="346" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">MORT</text>
    <text x="346" y="55" text-anchor="middle" font-size="9" fill="#fee2e2">Non protégée</text>
  </g>

  <text x="20" y="264" font-size="9.8" font-weight="700" fill="#0f172a">À retenir : sérothérapie = anticorps extérieurs (action immédiate, brève) ≠ vaccination = mémoire active durable.</text>
  <text x="660" y="264" text-anchor="end" font-size="9.2" fill="#64748b">Sources : NobelPrize.org (1901) ; Institut Pasteur</text>
</svg>`;
  }

  // ==========================================================================
  // CYCLE 4 (URO-GÉNITAL) — DOC 1 : FILTRATION RÉNALE (PLASMA → FILTRAT → URINE)
  // ==========================================================================
  function svgUroFiltration() {
    return `
<svg viewBox="0 0 680 315" class="svt-svg-chart" role="img" aria-label="Comparaison du plasma sanguin, du filtrat primaire (180 L/j) et de l'urine définitive (1,5 L/j)">
  <rect x="0" y="0" width="680" height="315" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Travail des ~1 million de néphrons par rein : filtration sélective &amp; réabsorption</text>
  <text x="20" y="42" font-size="11" fill="#475569">Passage de ~180 L/jour de filtrat primaire (glomérule) à ~1,5 L/jour d'urine définitive (tubules rénaux)</text>

  <!-- 3 étapes horizontales -->
  <g transform="translate(20,58)">
    <!-- 1. Plasma entrant -->
    <rect x="0" y="0" width="192" height="218" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="1.4"/>
    <text x="96" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">1. Sang entrant (Artère)</text>
    <text x="96" y="37" text-anchor="middle" font-size="9.5" fill="#be123c">~1 440 L de sang/j (~600 mL plasma/min)</text>
    <rect x="12" y="50" width="168" height="34" rx="7" fill="#ffffff" stroke="#fecdd3"/>
    <text x="20" y="65" font-size="10" font-weight="700" fill="#0f172a">Protéines : <tspan fill="#9f1239">65 à 80 g/L</tspan></text>
    <text x="20" y="78" font-size="8.7" fill="#64748b">Grosses molécules vitales</text>
    <rect x="12" y="91" width="168" height="34" rx="7" fill="#ffffff" stroke="#fecdd3"/>
    <text x="20" y="106" font-size="10" font-weight="700" fill="#0f172a">Glucose : <tspan fill="#d97706">~0,9 g/L</tspan></text>
    <text x="20" y="119" font-size="8.7" fill="#64748b">Nutriment utile à conserver</text>
    <rect x="12" y="132" width="168" height="34" rx="7" fill="#ffffff" stroke="#fecdd3"/>
    <text x="20" y="147" font-size="10" font-weight="700" fill="#0f172a">Urée : <tspan fill="#475569">~0,30 g/L</tspan></text>
    <text x="20" y="160" font-size="8.7" fill="#64748b">Déchet azoté à éliminer</text>
    <rect x="12" y="173" width="168" height="34" rx="7" fill="#ffe4e6"/>
    <text x="96" y="188" text-anchor="middle" font-size="9.3" font-weight="700" fill="#881337">Veine rénale (sang sortant) :</text>
    <text x="96" y="200" text-anchor="middle" font-size="8.6" fill="#9f1239">urée ~0,27 g/L (−10 % par passage)</text>
  </g>

  <!-- Flèche 1 -->
  <path d="M 215 162 L 240 162" stroke="#0f766e" stroke-width="3"/>
  <polygon points="239,156 249,162 239,168" fill="#0f766e"/>
  <text x="232" y="146" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0f766e">Glomérule</text>

  <!-- 2. Filtrat primaire -->
  <g transform="translate(252,58)">
    <rect x="0" y="0" width="184" height="218" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/>
    <text x="92" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">2. Filtrat primaire</text>
    <text x="92" y="37" text-anchor="middle" font-size="9.8" font-weight="800" fill="#2563eb">~180 L / jour</text>
    <rect x="12" y="50" width="160" height="34" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="20" y="65" font-size="10" font-weight="700" fill="#0f172a">Protéines : <tspan fill="#16a34a">0 g/L</tspan></text>
    <text x="20" y="78" font-size="8.7" fill="#15803d">Bloquées dans le sang ✓</text>
    <rect x="12" y="91" width="160" height="34" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="20" y="106" font-size="10" font-weight="700" fill="#0f172a">Glucose : <tspan fill="#d97706">~0,9 g/L</tspan></text>
    <text x="20" y="119" font-size="8.7" fill="#64748b">Filtré (petite molécule)</text>
    <rect x="12" y="132" width="160" height="34" rx="7" fill="#ffffff" stroke="#bfdbfe"/>
    <text x="20" y="147" font-size="10" font-weight="700" fill="#0f172a">Urée : <tspan fill="#475569">~0,30 g/L</tspan></text>
    <text x="20" y="160" font-size="8.7" fill="#64748b">Filtrée librement</text>
    <rect x="12" y="173" width="160" height="34" rx="7" fill="#dbeafe"/>
    <text x="92" y="188" text-anchor="middle" font-size="9.2" font-weight="800" fill="#1e3a8a">Réabsorption tubulaire :</text>
    <text x="92" y="200" text-anchor="middle" font-size="8.7" fill="#1d4ed8">&gt; 99 % eau + 100 % glucose</text>
  </g>

  <!-- Flèche 2 -->
  <path d="M 439 162 L 464 162" stroke="#d97706" stroke-width="3"/>
  <polygon points="463,156 473,162 463,168" fill="#d97706"/>
  <text x="456" y="146" text-anchor="middle" font-size="8.6" font-weight="800" fill="#b45309">Tubules</text>

  <!-- 3. Urine définitive -->
  <g transform="translate(476,58)">
    <rect x="0" y="0" width="184" height="218" rx="10" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.4"/>
    <text x="92" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">3. Urine définitive</text>
    <text x="92" y="37" text-anchor="middle" font-size="9.8" font-weight="800" fill="#b45309">1 à 2 L / jour (~1,5 L)</text>
    <rect x="12" y="50" width="160" height="34" rx="7" fill="#ffffff" stroke="#fde68a"/>
    <text x="20" y="65" font-size="10" font-weight="700" fill="#0f172a">Protéines : <tspan fill="#16a34a">0 g/L</tspan></text>
    <text x="20" y="78" font-size="8.7" fill="#15803d">Absentes (sujet sain)</text>
    <rect x="12" y="91" width="160" height="34" rx="7" fill="#ffffff" stroke="#fde68a"/>
    <text x="20" y="106" font-size="10" font-weight="700" fill="#0f172a">Glucose : <tspan fill="#16a34a">0 g/L</tspan></text>
    <text x="20" y="119" font-size="8.7" fill="#15803d">Réabsorbé à 100 % ✓</text>
    <rect x="12" y="132" width="160" height="34" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="20" y="147" font-size="10" font-weight="800" fill="#92400e">Urée : <tspan fill="#b45309">15 à 25 g/L</tspan></text>
    <text x="20" y="160" font-size="8.7" font-weight="700" fill="#b45309">Concentrée ×50 à ×80 !</text>
    <rect x="12" y="173" width="160" height="34" rx="7" fill="#fef9c3"/>
    <text x="92" y="188" text-anchor="middle" font-size="9.2" font-weight="700" fill="#854d0e">Uretères → Vessie (300–400 mL)</text>
    <text x="92" y="200" text-anchor="middle" font-size="8.6" fill="#92400e">→ Urètre (évacuation)</text>
  </g>

  <text x="660" y="300" text-anchor="end" font-size="9.3" fill="#64748b">Sources : CUEN Néphrologie (12e éd., oct. 2025) ; Inserm (2025) ; France Rein</text>
</svg>`;
  }

  // ==========================================================================
  // CYCLE 4 (URO-GÉNITAL) — DOC 2 : COMMANDE HORMONALE & CYCLE FÉMININ / CONTINU MASCULIN
  // ==========================================================================
  function svgUroHormones() {
    return `
<svg viewBox="0 0 680 318" class="svt-svg-chart" role="img" aria-label="Commande hormonale à la puberté : fonctionnement continu masculin et cycle féminin de 28 jours">
  <rect x="0" y="0" width="680" height="318" rx="12" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13.5" font-weight="800" fill="#0f172a">Puberté et commande hormonale des appareils reproducteurs</text>
  <text x="20" y="42" font-size="11" fill="#475569">L'hypophyse (base du cerveau) libère des hormones cérébrales dans le sang qui activent testicules et ovaires</text>

  <!-- Gauche : Homme (continu) -->
  <g transform="translate(20,56)">
    <rect x="0" y="0" width="248" height="232" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="124" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">Chez l'homme : rythme CONTINU</text>

    <rect x="26" y="34" width="196" height="36" rx="8" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="124" y="50" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e3a8a">Cerveau (Hypophyse)</text>
    <text x="124" y="63" text-anchor="middle" font-size="9" fill="#1d4ed8">Hormones cérébrales (FSH, LH) → sang</text>

    <line x1="124" y1="70" x2="124" y2="92" stroke="#2563eb" stroke-width="2.2"/>
    <polygon points="119,90 124,99 129,90" fill="#2563eb"/>

    <rect x="26" y="100" width="196" height="44" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="124" y="117" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">Testicules (dès ~12 ans)</text>
    <text x="124" y="131" text-anchor="middle" font-size="9.2" fill="#334155">Sécrétion continue de <tspan font-weight="800">testostérone</tspan></text>

    <line x1="124" y1="144" x2="124" y2="164" stroke="#0f766e" stroke-width="2.2"/>
    <polygon points="119,162 124,171 129,162" fill="#0f766e"/>

    <rect x="16" y="172" width="216" height="48" rx="8" fill="#f0fdfa" stroke="#5eead4"/>
    <text x="124" y="189" text-anchor="middle" font-size="10" font-weight="800" fill="#0f766e">Production continue de spermatozoïdes</text>
    <text x="124" y="203" text-anchor="middle" font-size="8.8" fill="#115e59">Centaines de millions/jour (maturation ~74 j)</text>
    <text x="124" y="214" text-anchor="middle" font-size="8.8" fill="#115e59">Survie dans les voies féminines : 3 à 5 jours</text>
  </g>

  <!-- Droite : Femme (cyclique ~28 jours) -->
  <g transform="translate(282,56)">
    <rect x="0" y="0" width="378" height="232" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="189" y="21" text-anchor="middle" font-size="10.1" font-weight="800" fill="#9d174d">Chez la femme : cycle ~28 jours (puberté → ménopause ~51 ans)</text>

    <!-- Bandeau hormones ovariennes -->
    <line x1="42" y1="128" x2="360" y2="128" stroke="#cbd5e1" stroke-width="1.2"/>
    <line x1="201" y1="36" x2="201" y2="206" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4 3"/>
    <rect x="155" y="30" width="92" height="17" rx="5" fill="#ffe4e6"/>
    <text x="201" y="42" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">Ovulation (~J14)</text>

    <!-- Courbe Œstrogènes -->
    <path d="M 42 120 C 95 118, 150 96, 188 64 C 204 54, 214 96, 248 92 C 292 88, 326 100, 358 122" fill="none" stroke="#ec4899" stroke-width="2.6"/>
    <text x="112" y="82" font-size="9.2" font-weight="800" fill="#db2777">Œstrogènes</text>

    <!-- Courbe Progestérone -->
    <path d="M 42 126 L 195 126 C 218 122, 246 66, 286 64 C 322 64, 342 104, 358 125" fill="none" stroke="#7c3aed" stroke-width="2.6"/>
    <text x="286" y="57" text-anchor="middle" font-size="9.2" font-weight="800" fill="#6d28d9">Progestérone</text>

    <!-- Muqueuse utérine (endomètre) 0.5 mm -> 3 mm -> 5 mm -->
    <text x="42" y="146" font-size="9.4" font-weight="700" fill="#334155">Épaisseur de la muqueuse utérine (endomètre) :</text>
    <!-- Règles J1-J5 -->
    <rect x="42" y="154" width="52" height="44" rx="4" fill="#fee2e2"/>
    <text x="68" y="172" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">Règles</text>
    <text x="68" y="185" text-anchor="middle" font-size="8.2" fill="#991b1b">(3–6 j)</text>
    <!-- Épaississement J5->J28 -->
    <path d="M 94 198 L 94 190 C 145 186, 180 176, 201 172 C 250 162, 310 156, 358 156 L 358 198 Z" fill="#fda4af" opacity="0.78"/>
    <text x="148" y="191" font-size="8.6" font-weight="700" fill="#881337">0,5 → 3 mm</text>
    <text x="280" y="181" text-anchor="middle" font-size="9" font-weight="800" fill="#881337">5 mm (prête pour nidation)</text>

    <!-- Axe jours -->
    <text x="42" y="214" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b91c1c">J1</text>
    <text x="115" y="214" text-anchor="middle" font-size="9.2" fill="#64748b">J7</text>
    <text x="201" y="214" text-anchor="middle" font-size="9.2" font-weight="800" fill="#be123c">J14</text>
    <text x="280" y="214" text-anchor="middle" font-size="9.2" fill="#64748b">J21</text>
    <text x="356" y="214" text-anchor="middle" font-size="9.2" fill="#64748b">J28</text>
    <text x="189" y="226" text-anchor="middle" font-size="8.7" fill="#475569">Sans fécondation : chute hormonale → détachement de la muqueuse = règles</text>
  </g>

  <text x="660" y="306" text-anchor="end" font-size="9.2" fill="#64748b">Sources : Ameli (2026) ; Inserm (2023) ; CNGOF (Le cycle menstruel)</text>
</svg>`;
  }

  global.SVT_CHARTS = {
    svg5eEchangesMuscle,
    svg5eCardioRespi,
    svg4eEnzymes,
    svg4eAbsorption,
    svg3eMemoireVaccinale,
    svg3eBehring,
    svgUroFiltration,
    svgUroHormones
  };
})(window);
