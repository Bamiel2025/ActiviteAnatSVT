/**
 * MOTEUR D'ÉVALUATION CRITÉRIÉE (/5 PTS) — ACTIVITÉS SVT CYCLE 4 (5e, 4e, 3e)
 * ---------------------------------------------------------------------------
 * - 4 critères scientifiques par activité (C1, C2, C3, C4 sur /1 pt => /4 pts)
 * - 1 point de Maîtrise de la langue D1.3 (Score_Langue /1 pt) :
 *     * L1 (0,5 pt) : Connecteurs logiques (0,25 pt si 1 ; 0,5 pt si >= 2)
 *     * L2 (0,5 pt) : >= 2 phrases complètes ponctuées (0,25 pt) + >= 25 mots (0,25 pt)
 * - Détection d'idées reçues / confusions fréquentes et relances ciblées (Tentative 1 → Tentative 2)
 *   sans jamais dévoiler le corrigé rédigé avant le code enseignant.
 */
(function (global) {
  'use strict';

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’`]/g, ' ')
      .replace(/[-‐‑–—/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeActivityId(raw) {
    const s = String(raw || '').trim().toUpperCase();
    if (s === '5E' || s === 'A5E' || s === 'CARDIO' || s === 'EFFORT') return 'A5E';
    if (s === '4E' || s === 'A4E' || s === 'DIGESTION' || s === 'MICROBIOTE') return 'A4E';
    if (s === '3E' || s === 'A3E' || s === 'IMMUNITE' || s === 'VACCIN') return 'A3E';
    if (s === 'AURO' || s === 'URO' || s === 'UROGENITAL' || s === 'REPRODUCTION') return 'AURO';
    return 'A5E';
  }

  const CONNECTEURS_CATEGORIES = {
    opposition: ['tandis que', 'alors que', 'en revanche', 'au contraire', 'cependant', 'pourtant', 'par contre', 'mais', 'a l inverse'],
    cause: ['parce que', 'car', 'puisque', 'etant donne que', 'grace a', 'a cause de', 'en raison de', 'du fait que'],
    consequence: ['c est pourquoi', 'par consequent', 'donc', 'ainsi', 'de ce fait', 'ce qui provoque', 'ce qui entraine', 'ce qui explique', 'si bien que', 'pour cette raison'],
    organisation: ['d une part', 'd autre part', 'tout d abord', 'ensuite', 'enfin', 'de plus', 'par ailleurs', 'en effet', 'notamment']
  };

  function matchExpression(normText, rawText, expr) {
    if (expr instanceof RegExp) return expr.test(normText) || expr.test(rawText);
    const nExpr = normalizeText(expr);
    if (!nExpr) return false;
    const escaped = escapeRegex(nExpr).replace(/\\ /g, '[\\s\\-\']+');
    const rx = new RegExp('(?:^|[^a-z0-9])' + escaped + 's?(?=$|[^a-z0-9])', 'i');
    return rx.test(normText);
  }

  function countMatches(normText, rawText, exprList) {
    const matched = [];
    for (const item of exprList) {
      const label = typeof item === 'object' && !(item instanceof RegExp) ? item.label : String(item);
      const patterns = typeof item === 'object' && !(item instanceof RegExp) ? item.patterns : [item];
      if (patterns.some((p) => matchExpression(normText, rawText, p))) {
        if (!matched.includes(label)) matched.push(label);
      }
    }
    return matched;
  }

  function countWords(text) {
    const cleaned = String(text || '')
      .replace(/['’]/g, ' ')
      .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
      .trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).filter(Boolean).length;
  }

  function analyzeSentences(text) {
    const raw = String(text || '').trim();
    if (!raw) return { sentenceCount: 0, completeSentences: 0, hasTwoDistinctSentences: false };
    const segments = raw.split(/(?:[.!?]+(?:\s+|$)|\n+)/).map(s => s.trim()).filter(s => countWords(s) >= 3);
    const endedMatches = raw.match(/[^.!?]+[.!?]+/g) || [];
    const completeSegments = endedMatches
      .map(s => s.replace(/[.!?]+$/, '').trim())
      .filter(s => countWords(s) >= 4 && /^[A-ZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ0-9]/.test(s));
    return {
      sentenceCount: segments.length,
      completeSentences: completeSegments.length,
      hasTwoDistinctSentences: completeSegments.length >= 2
    };
  }

  function evaluateLanguage(text) {
    const raw = String(text || '').trim();
    const norm = normalizeText(raw);
    const words = countWords(raw);
    const sent = analyzeSentences(raw);

    const connectorsFound = [];
    for (const list of Object.values(CONNECTEURS_CATEGORIES)) {
      for (const conn of list) {
        if (matchExpression(norm, raw, conn) && !connectorsFound.includes(conn)) {
          connectorsFound.push(conn);
        }
      }
    }

    const l1Score = connectorsFound.length >= 2 ? 0.5 : (connectorsFound.length === 1 ? 0.25 : 0);
    let l2Score = 0;
    if (sent.hasTwoDistinctSentences) l2Score += 0.25;
    if (words >= 25) l2Score += 0.25;

    const score = Math.round((l1Score + l2Score) * 100) / 100;
    const erreursLangue = [];
    const conseilsLangue = [];

    if (words < 25) {
      erreursLangue.push(`Réponse encore courte (${words} mots).`);
      conseilsLangue.push('Développe ton raisonnement scientifique en rédigeant au moins 25 mots et 2 phrases complètes.');
    }
    if (!sent.hasTwoDistinctSentences) {
      erreursLangue.push('Phrases incomplètes ou ponctuation insuffisante (majuscules / points).');
      conseilsLangue.push('Rédige des phrases complètes (Sujet + Verbe + Complément) commençant par une majuscule et terminées par un point.');
    }
    if (connectorsFound.length === 0) {
      erreursLangue.push('Aucun connecteur logique détecté.');
      conseilsLangue.push('Relie tes arguments avec des connecteurs logiques : « car », « parce que », « alors que », « donc », « c\'est pourquoi ».');
    } else if (connectorsFound.length === 1) {
      conseilsLangue.push(`Un connecteur repéré (« ${connectorsFound[0]} ») : ajoute un second connecteur (ex. « alors que » ou « donc ») pour obtenir 0,5/0,5.`);
    }

    return { score, max: 1, l1Score, l2Score, wordCount: words, completeSentences: sent.completeSentences, connectorsFound, erreursLangue, conseilsLangue };
  }

  function scoreTwoParts(partA, partB, mA, mB) {
    let score = 0;
    if (partA && partB) score = 1;
    else if (partA || partB) score = 0.5;
    return { score, matched: Array.from(new Set([...mA, ...mB])) };
  }

  const ACTIVITIES_META = {
    A5E:  { id: 'A5E',  niveau: '5e',    titre: '5e — Effort physique : poumons, cœur, vaisseaux et muscles' },
    A4E:  { id: 'A4E',  niveau: '4e',    titre: '4e — Digestion des aliments, absorption intestinale et microbiote' },
    A3E:  { id: 'A3E',  niveau: '3e',    titre: '3e — Défenses immunitaires, ganglions et mémoire vaccinale' },
    AURO: { id: 'AURO', niveau: '4e–3e', titre: 'Cycle 4 — Appareil uro-génital : filtration rénale, reproduction et santé' }
  };

  // ==========================================================================
  // GRILLES SCIENTIFIQUES (C1..C4 SUR /1 PT CHACUN)
  // ==========================================================================
  const RUBRICS = {
    A5E: {
      criteria: [
        {
          id: 'C1',
          nom: 'Besoins du muscle & échanges (Doc 1)',
          attendu: 'Montrer qu\'à l\'effort le muscle prélève plus d\'O₂ (5→9 mL) et de glucose (10→45 mg) et rejette plus de CO₂ (4→9 mL), avec un débit sanguin qui explose (0,8→16,5 L/min).',
          eval(norm, raw) {
            const mSub = countMatches(norm, raw, [
              { label: 'dioxygène (O₂)', patterns: ['dioxygene', /\bo2\b/i, 'oxygene'] },
              { label: 'glucose', patterns: ['glucose', 'nutriment', 'sucre'] },
              { label: 'CO₂ rejeté', patterns: [/\bco2\b/i, 'dioxyde de carbone', 'dechet'] }
            ]);
            const mChiffres = countMatches(norm, raw, [
              { label: 'chiffres Doc 1', patterns: [/\b(9\s*ml|11\s*ml|45\s*mg|40\s*mg|16[.,]5|58\s*ml|20\s*ml|100\s*%|capillaire)/i] },
              { label: 'hausse effort', patterns: ['augmente', 'davantage', 'plus de', 'multiplie', 'consomme plus', 'preleve plus', 'debit sanguin', 'recrutement'] }
            ]);
            return scoreTwoParts(mSub.length >= 2, mChiffres.length >= 1, mSub, mChiffres);
          },
          conseil: 'Doc 1 : cite à la fois les substances échangées (O₂, glucose prélevés ; CO₂ rejeté) ET au moins une donnée chiffrée comparant repos et effort (ex. O₂ : 5 → 9 mL, glucose : 10 → 45 mg ou débit : 0,8 → 16,5 L/min).'
        },
        {
          id: 'C2',
          nom: 'Adaptations cardio-respiratoires & entraînement (Doc 2)',
          attendu: 'Expliquer l\'augmentation des fréquences cardiaque et respiratoire, du débit cardiaque et l\'avantage de l\'entraînement (27,2 vs 19,8 L/min à 16 km/h).',
          eval(norm, raw) {
            const mFreq = countMatches(norm, raw, [
              { label: 'rythme cardiaque / débit', patterns: ['frequence cardiaque', 'rythme cardiaque', 'battement', 'debit cardiaque', 'volume d ejection', 'bpm'] },
              { label: 'rythme respiratoire', patterns: ['frequence respiratoire', 'rythme respiratoire', 'ventilation', 'debit ventilatoire', 'cycle', 'respiration'] }
            ]);
            const mEntr = countMatches(norm, raw, [
              { label: 'entraînement / DNB 2018', patterns: ['entraine', 'entrainement', 'sportif', '27,2', '27.2', '19,8', '19.8', '160', '170', '180', '83,6', '83.6', '3,34', '3.34'] }
            ]);
            return scoreTwoParts(mFreq.length >= 1, mEntr.length >= 1 || mFreq.length >= 2, mFreq, mEntr);
          },
          conseil: 'Doc 2 : relie l\'accélération des rythmes respiratoire et cardiaque à l\'augmentation du débit cardiaque, et compare le coureur entraîné (27,2 L/min, 160 mL/battement) au non entraîné (19,8 L/min).'
        },
        {
          id: 'C3',
          nom: 'Surface alvéolaire & double circulation 3D (Doc 3)',
          attendu: 'Expliquer le passage de l\'O₂ dans le sang via les alvéoles pulmonaires (80–100 m², paroi < 1 µm) puis le trajet fermé cœur gauche → artères → muscle → veines → cœur droit → poumons.',
          eval(norm, raw) {
            const mAlv = countMatches(norm, raw, [
              { label: 'alvéoles pulmonaires', patterns: ['alveole', '80', '100 m2', '100 m²', 'paroi fine', 'capillaire', 'surface d echange', 'poumon'] }
            ]);
            const mCirc = countMatches(norm, raw, [
              { label: 'cœur cloisonné', patterns: ['coeur gauche', 'coeur droit', 'cloison', 'ventricule', 'oreillette', 'pompe'] },
              { label: 'artères & veines', patterns: ['artere', 'aorte', 'veine', 'double circulation', 'circuit ferme', 'vaisseau'] }
            ]);
            return scoreTwoParts(mAlv.length >= 1, mCirc.length >= 1, mAlv, mCirc);
          },
          conseil: 'Doc 3 + Modèle 3D : explique comment l\'O₂ passe de l\'air au sang au niveau des alvéoles pulmonaires (grande surface, paroi très fine), puis précise le rôle du cœur gauche/droit, des artères et des veines.'
        },
        {
          id: 'C4',
          nom: 'Synthèse causale & santé cardiovasculaire',
          attendu: 'Relier l\'approvisionnement en O₂ et glucose à l\'énergie musculaire et conclure sur l\'intérêt de l\'activité physique régulière (60 min/jour OMS).',
          eval(norm, raw) {
            const mEnergie = countMatches(norm, raw, [
              { label: 'énergie musculaire', patterns: ['energie', 'contraction', 'effort', 'endurance', 'performance', 'musculaire'] }
            ]);
            const mSante = countMatches(norm, raw, [
              { label: 'santé / activité physique', patterns: ['activite physique', '60 min', 'sedentarite', 'endurance', 'sante', 'coeur plus efficace', 'entrainer', '1971', '600 m'] }
            ]);
            return scoreTwoParts(mEnergie.length >= 1, mSante.length >= 1, mEnergie, mSante);
          },
          conseil: 'Conclus en reliant l\'apport d\'O₂ et de glucose à l\'énergie nécessaire au muscle, et explique pourquoi une activité physique régulière (recommandation OMS : 60 min/jour) renforce les capacités cardio-respiratoires.'
        }
      ],
      misconceptions: [
        {
          test: (n) => /air.*(va|arrive|circule|passe).*(muscle|coeur|sang)/.test(n) && !/alveole|dioxygene|\bo2\b/.test(n),
          msg: 'Attention à une confusion classique : l\'air ne circule pas dans les vaisseaux jusqu\'au cœur ni aux muscles ! Seul le dioxygène (O₂) traverse la paroi des alvéoles pulmonaires pour entrer dans le sang.'
        },
        {
          test: (n) => /coeur.*fabrique.*(oxygene|o2|dioxygene)/.test(n),
          msg: 'Attention : le cœur ne fabrique pas de dioxygène ! Il propulse le sang qui s\'est chargé en O₂ dans les poumons.'
        }
      ]
    },

    A4E: {
      criteria: [
        {
          id: 'C1',
          nom: 'Digestion mécanique & enzymatique (Doc 1)',
          attendu: 'Distinguer action mécanique et transformation chimique par les enzymes digestives (amylase, suc gastrique à 37 °C) qui découpent les aliments (amidon) en nutriments solubles (glucose).',
          eval(norm, raw) {
            const mEnz = countMatches(norm, raw, [
              { label: 'enzymes / sucs digestifs', patterns: ['enzyme', 'amylase', 'suc gastrique', 'suc digestif', 'salive', 'pancreas', 'chimique'] },
              { label: 'transformation en nutriments', patterns: ['nutriment', 'amidon', 'glucose', 'sucre simple', 'soluble', 'petite molecule', 'spallanzani', '37'] }
            ]);
            const mExp = countMatches(norm, raw, [
              { label: 'résultats expérimentaux', patterns: ['temoin', 'eau iodee', 'fehling', 'rouge brique', 'disparait', '0 g', 'mecanique', 'mastication', 'brassage'] }
            ]);
            return scoreTwoParts(mEnz.length >= 2, mExp.length >= 1, mEnz, mExp);
          },
          conseil: 'Doc 1 : nomme le rôle des enzymes (comme l\'amylase à 37 °C) qui transforment chimiquement les grosses molécules (amidon) en nutriments solubles (sucres simples), en t\'appuyant sur la comparaison témoin / test.'
        },
        {
          id: 'C2',
          nom: 'Absorption intestinale & surface d\'échange (Doc 2)',
          attendu: 'Expliquer le passage des nutriments de l\'intestin grêle vers le sang (veine porte : 0,9–1,0 → 1,3–2,0 g/L) grâce à une immense surface (~30 m² : plis, villosités, microvillosités) et une paroi fine riche en capillaires.',
          eval(norm, raw) {
            const mStruct = countMatches(norm, raw, [
              { label: 'intestin grêle & villosités', patterns: ['intestin grele', 'villosite', 'microvillosite', 'plis', '30 m2', '30 m²', '32 m2', '32 m²', 'grande surface', 'paroi fine'] }
            ]);
            const mSang = countMatches(norm, raw, [
              { label: 'passage dans le sang / veine porte', patterns: ['absorption', 'sang', 'capillaire', 'veine porte', 'foie', '1,3', '1.3', '2,0', '2.0', '0,9', '0.9', 'enrichi'] }
            ]);
            return scoreTwoParts(mStruct.length >= 1, mSang.length >= 1, mStruct, mSang);
          },
          conseil: 'Doc 2 + Modèle 3D : cite les caractéristiques de l\'intestin grêle (villosités, microvillosités, ~30 m², capillaires) ET montre l\'enrichissement du sang en glucose dans la veine porte (de 0,9–1,0 g/L à 1,3–2,0 g/L).'
        },
        {
          id: 'C3',
          nom: 'Rôles du microbiote intestinal (Doc 3)',
          attendu: 'Expliquer que le microbiote (~10¹³ micro-organismes dans le côlon) digère/fermente les fibres (AGCC), synthétise des vitamines (K, B) et exerce un effet barrière protecteur contre les pathogènes.',
          eval(norm, raw) {
            const mMicro = countMatches(norm, raw, [
              { label: 'microbiote & localisation', patterns: ['microbiote', 'bacterie', 'micro organisme', 'colon', 'gros intestin', '10 13', 'milliards', 'symbiose'] }
            ]);
            const mRoles = countMatches(norm, raw, [
              { label: 'fermentation fibres / AGCC', patterns: ['fibre', 'ferment', 'agcc', 'acide gras'] },
              { label: 'vitamines / effet barrière', patterns: ['vitamine', 'barriere', 'pathogene', 'defen', 'immunite', 'protege', 'axenique'] }
            ]);
            return scoreTwoParts(mMicro.length >= 1, mRoles.length >= 1, mMicro, mRoles);
          },
          conseil: 'Doc 3 : explique que le microbiote du côlon (environ 10¹³ micro-organismes) est bénéfique : il fermente les fibres végétales (en AGCC), produit des vitamines (K, B) et protège contre les microbes pathogènes.'
        },
        {
          id: 'C4',
          nom: 'Lien alimentation, santé & modèles 3D',
          attendu: 'Relier l\'organisation du tube digestif + glandes annexes (foie, pancréas, salivaires) à une alimentation riche en fibres (vs ultra-transformés) pour préserver le microbiote et l\'approvisionnement des organes.',
          eval(norm, raw) {
            const mAnat = countMatches(norm, raw, [
              { label: 'trajet / glandes annexes', patterns: ['bouche', 'oesophage', 'estomac', 'foie', 'pancreas', 'vesicule', 'bile', 'glande'] }
            ]);
            const mAlim = countMatches(norm, raw, [
              { label: 'alimentation équilibrée / fibres', patterns: ['fibre', 'legume', 'fruit', 'ultra transforme', 'equilibree', 'diversifie', 'sante', 'nutriment'] }
            ]);
            return scoreTwoParts(mAnat.length >= 1, mAlim.length >= 1, mAnat, mAlim);
          },
          conseil: 'Relie le trajet des aliments et les glandes annexes (observés en 3D : foie, pancréas) à l\'intérêt d\'une alimentation variée riche en fibres (et pauvre en produits ultra-transformés) pour nourrir le microbiote.'
        }
      ],
      misconceptions: [
        {
          test: (n) => /(bacterie|microbe|microbiote).*(toujours|tous|uniquement).*(dangereux|mauvais|maladie|nocif)/.test(n),
          msg: 'Attention : la grande majorité des micro-organismes de notre microbiote intestinal sont inoffensifs et indispensables à notre santé (symbiose), et non des microbes dangereux !'
        },
        {
          test: (n) => /estomac.*(absorbe|absorption).*sang/.test(n) && !/intestin grele/.test(n),
          msg: 'Attention : l\'estomac digère les aliments (action mécanique + suc gastrique), mais l\'absorption des nutriments dans le sang se fait principalement dans l\'intestin grêle.'
        }
      ]
    },

    A3E: {
      criteria: [
        {
          id: 'C1',
          nom: 'Réponse primaire vs secondaire & mémoire (Doc 1)',
          attendu: 'Comparer J0 (réponse primaire lente : latence 5–7 j, pic modéré) et J28 (réponse secondaire rapide : 1–2 j, 10× à 100× plus intense et durable) grâce aux lymphocytes mémoires.',
          eval(norm, raw) {
            const mComp = countMatches(norm, raw, [
              { label: 'comparaison délai/intensité', patterns: ['plus rapide', 'plus intense', 'plus forte', 'plus elevee', 'plus durable', 'latence', '5 a 7', '5-7', '1 a 2', '1-2', '10', '100 fois'] },
              { label: 'primaire vs secondaire', patterns: ['primaire', 'secondaire', 'premier contact', 'deuxieme contact', 'rappel', 'anticorps'] }
            ]);
            const mMem = countMatches(norm, raw, [
              { label: 'mémoire immunitaire', patterns: ['memoire', 'lymphocyte memoire', 'cellule memoire', 'lymphocyte b', 'lymphocyte'] }
            ]);
            return scoreTwoParts(mComp.length >= 2, mMem.length >= 1, mComp, mMem);
          },
          conseil: 'Doc 1 : compare précisément la réponse primaire (lente : 5–7 jours, pic modéré) et la réponse secondaire après rappel (1–2 jours, 10× à 100× plus intense et durable), en nommant les lymphocytes mémoires.'
        },
        {
          id: 'C2',
          nom: 'Spécificité des anticorps (Doc 2 — Behring 1890)',
          attendu: 'Expliquer à partir de Behring & Kitasato (1890) qu\'un anticorps ne neutralise qu\'un antigène précis (sérum anti-diphtérique protège contre la diphtérie mais pas contre le tétanos) et distinguer sérothérapie et vaccination.',
          eval(norm, raw) {
            const mSpec = countMatches(norm, raw, [
              { label: 'spécificité antigène-anticorps', patterns: ['specifique', 'specificite', 'un seul', 'reconna', 'neutralis', 'antigene', 'toxine'] }
            ]);
            const mExp = countMatches(norm, raw, [
              { label: 'expérience Behring 1890', patterns: ['diphterie', 'diphterique', 'tetanos', 'tetanique', 'serum', 'survit', 'survie', 'meurt', 'mort', 'behring', 'serotherapie'] }
            ]);
            return scoreTwoParts(mSpec.length >= 1, mExp.length >= 1, mSpec, mExp);
          },
          conseil: 'Doc 2 : exploite les 2 lots de von Behring & Kitasato (survie avec toxine diphtérique, mort avec toxine tétanique) pour prouver qu\'un anticorps est spécifique d\'un seul antigène.'
        },
        {
          id: 'C3',
          nom: 'Rôle des organes lymphoïdes & ganglions (Doc 3 + 3D)',
          attendu: 'Relier moelle osseuse (production + maturation LB), thymus (maturation LT), rate et ganglions lymphatiques (~800) où les lymphocytes se multiplient lors d\'une angine ou d\'un vaccin (expliquant le gonflement).',
          eval(norm, raw) {
            const mOrg = countMatches(norm, raw, [
              { label: 'organes primaires', patterns: ['moelle osseuse', 'thymus', 'leucocyte', 'phagocytose'] },
              { label: 'ganglions / rate / amygdales', patterns: ['ganglion', 'rate', 'amygdale', 'lymphe', '800'] }
            ]);
            const mGonfle = countMatches(norm, raw, [
              { label: 'multiplication → gonflement', patterns: ['multipli', 'prolifer', 'gonfle', 'volume', 'angine', 'cervical', 'axillaire', 'activation'] }
            ]);
            return scoreTwoParts(mOrg.length >= 1, mGonfle.length >= 1, mOrg, mGonfle);
          },
          conseil: 'Doc 3 + Modèle 3D : cite les organes lymphoïdes (moelle osseuse, thymus, ganglions, rate) et explique que le gonflement d\'un ganglion (cou ou aisselle) est dû à la multiplication rapide des lymphocytes.'
        },
        {
          id: 'C4',
          nom: 'Principe de la vaccination & santé publique',
          attendu: 'Expliquer que le vaccin introduit un antigène inoffensif pour entraîner le système immunitaire en prévention (et l\'intérêt des rappels / couverture ≥ 95 % pour la rougeole ou campagnes HPV).',
          eval(norm, raw) {
            const mVacc = countMatches(norm, raw, [
              { label: 'principe du vaccin', patterns: ['antigene inoffensif', 'inoffensif', 'attenue', 'inactive', 'fragment', 'entraine', 'prevenir', 'prevention', 'proteger avant'] }
            ]);
            const mPub = countMatches(norm, raw, [
              { label: 'rappels / santé publique', patterns: ['rappel', '2 doses', '95 %', '95%', 'immunite collective', 'rougeole', 'hpv', 'dtp', 'antibiotique'] }
            ]);
            return scoreTwoParts(mVacc.length >= 1, mPub.length >= 1, mVacc, mPub);
          },
          conseil: 'Conclus en expliquant que le vaccin injecte un antigène inoffensif pour créer des cellules mémoires en prévention, et justifie l\'intérêt des rappels ou d\'une couverture élevée (ex. 95 % à 2 doses contre la rougeole).'
        }
      ],
      misconceptions: [
        {
          test: (n) => /vaccin.*(medicament|tue directement|detruit directement|soigne quand on est malade)/.test(n),
          msg: 'Attention : un vaccin n\'est pas un médicament qui tue directement les microbes ! Il présente un antigène inoffensif pour entraîner nos propres cellules immunitaires à réagir vite plus tard.'
        },
        {
          test: (n) => /antibiotique.*(virus|virale|grippe|rougeole)/.test(n) && !/(ne.*pas|inefficace|uniquement.*bacterie)/.test(n),
          msg: 'Attention : les antibiotiques ne détruisent que les bactéries, jamais les virus !'
        }
      ]
    },

    AURO: {
      criteria: [
        {
          id: 'C1',
          nom: 'Filtration rénale sélective & urée (Doc 1)',
          attendu: 'Expliquer que les reins (~1 million de néphrons/rein) filtrent le sang (~180 L de filtrat/j → ~1,5 L d\'urine/j), retiennent les protéines (0 g/L), réabsorbent 100 % du glucose et > 99 % de l\'eau, et concentrent l\'urée (0,30 → 15–25 g/L).',
          eval(norm, raw) {
            const mRein = countMatches(norm, raw, [
              { label: 'rein / néphron / filtration', patterns: ['rein', 'nephron', 'filtr', 'reabsor', 'sang', 'urine'] },
              { label: 'urée / protéines / glucose', patterns: ['uree', 'proteine', 'glucose', 'dechet'] }
            ]);
            const mChiffres = countMatches(norm, raw, [
              { label: 'valeurs Doc 1', patterns: [/\b(180|1[.,]5|15\s*a\s*25|25\s*g|0[.,]30|0[.,]3|0\s*g|99\s*%|100\s*%|1\s*million)/i] }
            ]);
            return scoreTwoParts(mRein.length >= 2, mChiffres.length >= 1, mRein, mChiffres);
          },
          conseil: 'Doc 1 : explique le rôle des reins (filtration du sang + réabsorption de l\'eau et du glucose, rétention des protéines, concentration de l\'urée) en citant au moins une valeur chiffrée (ex. 180 L/j → 1,5 L/j, glucose 0 g/L, urée 0,30 → 15–25 g/L).'
        },
        {
          id: 'C2',
          nom: 'Puberté & commande hormonale (Doc 2)',
          attendu: 'Expliquer le rôle des hormones cérébrales (hypophyse) activant les testicules (production continue de spermatozoïdes + testostérone) et les ovaires (cycle ~28 j, ovulation ~J14, œstrogènes + progestérone contrôlant la muqueuse utérine et les règles).',
          eval(norm, raw) {
            const mHorm = countMatches(norm, raw, [
              { label: 'hypophyse / hormones', patterns: ['hypophyse', 'cerveau', 'hormone', 'testosterone', 'oestrogene', 'estrogene', 'progesterone', 'fsh', 'lh'] }
            ]);
            const mGam = countMatches(norm, raw, [
              { label: 'continu vs cyclique / gamètes / règles', patterns: ['continu', 'cyclique', '28 jours', 'ovulation', 'spermatozoide', 'ovocyte', 'ovule', 'muqueuse uterine', 'endometre', 'regles', 'menstruation'] }
            ]);
            return scoreTwoParts(mHorm.length >= 1, mGam.length >= 1, mHorm, mGam);
          },
          conseil: 'Doc 2 : relie la commande hormonale du cerveau (hypophyse) au fonctionnement continu des testicules (spermatozoïdes, testostérone) et cyclique (~28 j) des ovaires (ovulation, œstrogènes/progestérone, muqueuse utérine et règles).'
        },
        {
          id: 'C3',
          nom: 'Séparation anatomique urinaire / génital (Doc 3 + 3D)',
          attendu: 'Distinguer uretères (reins→vessie) et urètre (vessie→extérieur) et montrer la séparation complète des voies urinaires et génitales chez la femme (méat urinaire ≠ vagin) vs carrefour unique de l\'urètre (jamais simultanément) chez l\'homme.',
          eval(norm, raw) {
            const mAnat = countMatches(norm, raw, [
              { label: 'organes urinaires', patterns: ['uretere', 'vessie', 'uretre', 'reservoir'] },
              { label: 'organes génitaux', patterns: ['testicule', 'canal deferent', 'canaux deferents', 'prostate', 'ovaire', 'trompe', 'uterus', 'vagin', 'vulve', 'clitoris'] }
            ]);
            const mSep = countMatches(norm, raw, [
              { label: 'séparation / carrefour urètre', patterns: ['separe', 'distinct', 'independant', 'orifice', 'meat urinaire', 'carrefour', 'pas en meme temps', 'jamais simultanement', 'deux systemes'] }
            ]);
            return scoreTwoParts(mAnat.length >= 2, mSep.length >= 1, mAnat, mSep);
          },
          conseil: 'Doc 3 + Modèle 3D : cite les organes clés (vessie = réservoir, uretères, urètre, canaux déférents/prostate ou utérus/vagin) et précise que les voies urinaires et génitales sont totalement séparées chez la femme et ne partagent que l\'urètre chez l\'homme.'
        },
        {
          id: 'C4',
          nom: 'Comportements responsables & santé (hydratation, contraception, IST)',
          attendu: 'Relier l\'hydratation (1,5–2 L/j) à la santé rénale/urinaire, distinguer contraception (pilule, implant, DIU) et protection contre les IST (seuls les préservatifs protègent des IST, gratuits < 26 ans, + dépistage Mon test IST).',
          eval(norm, raw) {
            const mPrev = countMatches(norm, raw, [
              { label: 'préservatif / IST', patterns: ['preservatif', /\bist\b/i, 'chlamydia', 'gonocoque', 'vih', 'depistage', 'mon test ist', 'infection sexuellement'] },
              { label: 'contraception / hydratation', patterns: ['contracept', 'pilule', 'implant', 'sterilet', /\bdiu\b/i, 'hydrat', 'boire', 'cystite', '1,5 l', '1.5 l', '26 ans'] }
            ]);
            return scoreTwoParts(mPrev.length >= 1, mPrev.length >= 2, mPrev, mPrev);
          },
          conseil: 'Conclus sur les comportements responsables : boire suffisamment d\'eau (1,5–2 L/j) pour les reins/vessie, et rappeler que seuls les préservatifs protègent des IST (gratuits < 26 ans) contrairement à la pilule, l\'implant ou le DIU.'
        }
      ],
      misconceptions: [
        {
          test: (n) => /vessie.*(fabrique|filtre|produit).*urine/.test(n) && !/rein.*(fabrique|filtre|produit)/.test(n),
          msg: 'Attention : la vessie ne fabrique pas l\'urine ! Ce sont les reins qui filtrent le sang en continu ; la vessie est uniquement un réservoir musculaire.'
        },
        {
          test: (n) => /(regles|menstruation).*(vessie|urine|meme orifice|sang sale)/.test(n) && !/(ne.*pas|distinct|separe|muqueuse)/.test(n),
          msg: 'Attention : les règles ne viennent pas de la vessie et ne sont pas du « sang sale » ! Elles proviennent du détachement cyclique de la muqueuse utérine et sortent par le vagin, totalement séparé de l\'urètre.'
        },
        {
          test: (n) => /(pilule|implant|sterilet|diu).*protege.*(ist|mst|vih|chlamydia)/.test(n) && !/(ne.*pas|aucune|non)/.test(n),
          msg: 'Attention : la pilule, l\'implant et le DIU empêchent une grossesse mais ne protègent PAS contre les IST ! Seuls les préservatifs (masculin et féminin) protègent contre les IST.'
        }
      ]
    }
  };

  function evaluateAnswer(activityId, rawText) {
    const id = normalizeActivityId(activityId);
    const rubric = RUBRICS[id];
    const text = String(rawText || '').trim();
    const norm = normalizeText(text);

    const lang = evaluateLanguage(text);
    const criteriaResults = [];
    const erreurs = [];
    const conseils = [];
    const motsDetectes = [];

    for (const c of rubric.criteria) {
      const res = c.eval(norm, text);
      criteriaResults.push({
        id: c.id,
        nom: c.nom,
        score: res.score,
        max: 1,
        matched: res.matched,
        conseil: c.conseil
      });
      for (const m of res.matched) {
        if (!motsDetectes.includes(m)) motsDetectes.push(m);
      }
      if (res.score < 1) {
        conseils.push(`${c.id} (${c.nom}) : ${c.conseil}`);
      }
    }

    for (const mc of rubric.misconceptions || []) {
      if (mc.test(norm)) {
        erreurs.push(mc.msg);
      }
    }
    for (const el of lang.erreursLangue) erreurs.push(el);
    for (const cl of lang.conseilsLangue) conseils.push(`Langue : ${cl}`);

    const c1 = criteriaResults[0].score;
    const c2 = criteriaResults[1].score;
    const c3 = criteriaResults[2].score;
    const c4 = criteriaResults[3].score;
    const scoreLangue = lang.score;
    const noteFinale5 = Math.round((c1 + c2 + c3 + c4 + scoreLangue) * 100) / 100;

    let niveauMaitrise = 'Maîtrise insuffisante';
    let niveauBadge = 'insuffisante';
    if (noteFinale5 >= 4.25) { niveauMaitrise = 'Très bonne maîtrise'; niveauBadge = 'tbm'; }
    else if (noteFinale5 >= 3.25) { niveauMaitrise = 'Maîtrise satisfaisante'; niveauBadge = 'ms'; }
    else if (noteFinale5 >= 2.0) { niveauMaitrise = 'Maîtrise fragile'; niveauBadge = 'mf'; }

    const relanceTexte = [
      ...erreurs.map(e => '⚠️ ' + e),
      ...conseils.slice(0, 3).map(c => '→ ' + c)
    ].join(' | ') || 'Très bonne réponse argumentée et bien structurée !';

    const bilanTexte = `${niveauMaitrise} (${noteFinale5.toFixed(2)}/5) — C1:${c1} C2:${c2} C3:${c3} C4:${c4} Langue:${scoreLangue}`;

    return {
      activityId: id,
      meta: ACTIVITIES_META[id],
      c1, c2, c3, c4,
      scoreLangue,
      noteFinale5,
      criteriaResults,
      lang,
      erreurs,
      conseils,
      motsDetectes: [...motsDetectes, ...lang.connectorsFound.map(x => `[conn:${x}]`)],
      niveauMaitrise,
      niveauBadge,
      relanceTexte,
      bilanTexte
    };
  }

  global.SVT_SCORING = {
    ACTIVITIES_META,
    normalizeActivityId,
    normalizeText,
    escapeHTML,
    countWords,
    evaluateLanguage,
    evaluateAnswer
  };
})(window);
